import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getServiceSupabase } from "@/lib/supabase";
import { brandedEmailWrapper, sendTransactionalMail } from "@/lib/mail";

const consentVersion = "v1-2026-05-12";

const schema = z.object({
  channel_slug: z.string().min(1).max(120),
  program_code: z.string().min(1).max(40),
  first_name: z.string().min(1).max(120),
  last_name: z.string().min(1).max(120),
  email: z.string().email().max(180),
  date_of_birth: z.string().optional(),
  phone: z.string().max(40).optional(),
  known_licenses: z.union([z.string(), z.array(z.string())]).optional(),
  gdpr_consent: z.string().optional(),
  marketing_consent: z.string().optional(),
});

/**
 * Public signup endpoint. Writes to `academy_participant` (LINK migration 0124).
 *
 * Once the edge function `academy_public_signup` (PRD 81 §4.2) is deployed,
 * this handler can be replaced by a thin proxy to that edge so all business
 * logic lives in LINK. Until then we write directly via service-role.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const raw: Record<string, string | string[]> = {};
  for (const key of new Set(Array.from(form.keys()))) {
    const all = form.getAll(key);
    raw[key] = all.length > 1 ? (all as string[]) : (all[0] as string);
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return respondError(req, "Bitte fülle alle Pflichtfelder korrekt aus.");
  }
  if (!parsed.data.gdpr_consent) {
    return respondError(req, "Bitte stimme der Datenschutzerklärung zu.");
  }

  const licensesArray = Array.isArray(parsed.data.known_licenses)
    ? parsed.data.known_licenses
    : parsed.data.known_licenses
      ? [parsed.data.known_licenses]
      : [];
  const knownLicenses = Object.fromEntries(licensesArray.map((k) => [k, true]));

  let supabase: ReturnType<typeof getServiceSupabase>;
  try {
    supabase = getServiceSupabase();
  } catch {
    // Service-role key not configured (dev). Surface a soft message rather
    // than throwing — we still mail a notification so the admin can follow up.
    console.warn("[academy] anmelden: service role missing, skipping DB write");
    await notifyAdmin(parsed.data, null);
    return respondOk(req, "Anmeldung empfangen — wir bestätigen per E-Mail.");
  }

  const now = new Date().toISOString();
  const { data: existing } = await supabase
    .from("academy_participant")
    .select("id")
    .eq("email", parsed.data.email)
    .maybeSingle();

  let participantId = existing?.id as string | undefined;

  if (!participantId) {
    const { data: created, error } = await supabase
      .from("academy_participant")
      .insert({
        email: parsed.data.email,
        first_name: parsed.data.first_name,
        last_name: parsed.data.last_name,
        phone: parsed.data.phone ?? null,
        date_of_birth: parsed.data.date_of_birth || null,
        known_licenses: knownLicenses,
        gdpr_consent_at: now,
        marketing_consent_at: parsed.data.marketing_consent ? now : null,
        status: "pending",
        source: "web_signup",
        source_meta: { channel_slug: parsed.data.channel_slug, program_code: parsed.data.program_code },
      })
      .select("id")
      .maybeSingle();

    if (error || !created) {
      console.warn("[academy] anmelden: insert failed", error?.message);
      return respondError(req, "Anmeldung konnte nicht gespeichert werden.");
    }
    participantId = created.id as string;
  }

  await supabase.from("academy_participant_consent_log").insert([
    {
      participant_id: participantId,
      kind: "tos",
      granted: true,
      version_hash: consentVersion,
    },
    {
      participant_id: participantId,
      kind: "privacy",
      granted: true,
      version_hash: consentVersion,
    },
    ...(parsed.data.marketing_consent
      ? [{ participant_id: participantId, kind: "marketing", granted: true, version_hash: consentVersion }]
      : []),
  ]);

  // If the channel exists in LINK, create a pending enrollment now. The Admin-UI
  // (PRD 80) flips it to 'active' once the application is approved.
  const { data: channelRow } = await supabase
    .from("academy_channel")
    .select("id, gddc_segment, status")
    .eq("slug", parsed.data.channel_slug)
    .maybeSingle();
  if (channelRow) {
    const ch = channelRow as { id: string; gddc_segment: string; status: string };
    // Block civilian-public signup for BW-only channels — these go through a
    // separate clearance flow in PRD 56.
    if (ch.gddc_segment === "bw") {
      console.warn("[academy] anmelden: BW channel touched via civilian site", parsed.data.channel_slug);
    } else {
      await supabase
        .from("academy_enrollment")
        .upsert(
          {
            channel_id: ch.id,
            participant_id: participantId,
            status: "pending",
            gddc_segment: ch.gddc_segment === "both" ? "civilian" : ch.gddc_segment,
            source: "public_signup",
            started_at: now,
          },
          { onConflict: "channel_id,participant_id" },
        );
    }
  }

  await notifyAdmin(parsed.data, participantId);
  await sendParticipantAck(parsed.data);

  return respondOk(
    req,
    "Anmeldung erhalten. Wir senden dir eine Bestätigung und melden uns mit den nächsten Schritten."
  );
}

async function notifyAdmin(data: z.infer<typeof schema>, participantId: string | null) {
  if (!process.env.RESEND_API_KEY) return;
  const adminTo = process.env.ACADEMY_ADMIN_INBOX ?? "academy-support@gddc-sh.de";
  const html = brandedEmailWrapper({
    title: "Neue Academy-Anmeldung",
    preheader: `${data.first_name} ${data.last_name} — ${data.program_code}`,
    bodyHtml: `<p><strong>${data.first_name} ${data.last_name}</strong> hat sich für
      <strong>${data.program_code}</strong> auf Durchlauf <code>${data.channel_slug}</code> angemeldet.</p>
      <p>E-Mail: <a href="mailto:${data.email}">${data.email}</a></p>
      ${participantId ? `<p>Teilnehmer-ID: <code>${participantId}</code></p>` : "<p><em>Hinweis: kein Service-Role-Key konfiguriert — kein DB-Eintrag.</em></p>"}`,
  });
  await sendTransactionalMail({
    to: adminTo,
    subject: `Academy-Anmeldung: ${data.program_code}`,
    html,
    tags: { event: "enrollment_pending", program: data.program_code },
  }).catch((e) => console.warn("[academy] admin mail failed", e?.message));
}

async function sendParticipantAck(data: z.infer<typeof schema>) {
  if (!process.env.RESEND_API_KEY) return;
  const html = brandedEmailWrapper({
    title: "Anmeldung bei der GDDC Academy",
    preheader: "Wir haben deine Anmeldung erhalten",
    showLbaNotice: data.program_code.toUpperCase().startsWith("A2"),
    bodyHtml: `<p>Hallo ${data.first_name},</p>
      <p>vielen Dank für deine Anmeldung zu <strong>${data.program_code}</strong>.
      Wir prüfen die Anmeldung und melden uns mit den nächsten Schritten — in der Regel
      innerhalb eines Werktags.</p>
      <p>Bei Rückfragen erreichst du uns unter
        <a href="mailto:academy-support@gddc-sh.de">academy-support@gddc-sh.de</a>.</p>`,
  });
  await sendTransactionalMail({
    to: data.email,
    subject: "Deine Anmeldung bei der GDDC Academy",
    html,
    tags: { event: "enrollment_pending_ack", program: data.program_code },
  }).catch((e) => console.warn("[academy] ack mail failed", e?.message));
}

function respondOk(req: NextRequest, message: string) {
  if (req.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json({ ok: true, message });
  }
  const url = new URL("/anmelden/danke", req.url);
  url.searchParams.set("msg", message);
  return NextResponse.redirect(url, 303);
}

function respondError(req: NextRequest, message: string) {
  if (req.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json({ ok: false, message }, { status: 400 });
  }
  const url = new URL(req.headers.get("referer") ?? "/", req.url);
  url.searchParams.set("error", message);
  return NextResponse.redirect(url, 303);
}
