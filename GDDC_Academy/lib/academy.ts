// PRD 81 — High-level wrapper around the academy_* Supabase tables + LINK edge
// functions. Pages should prefer this over reaching into supabase-js directly.
//
// All write paths go through Edge Functions in LINK (functions/120_academy/*)
// so RLS + service-role concerns stay in one place. Reads use the SSR client.
import { getServerSupabase } from "./supabase";

const FN_BASE = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/$/, "") + "/functions/v1";

async function fnCall<T>(path: string, body: unknown, jwt?: string): Promise<T> {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (jwt) headers.authorization = `Bearer ${jwt}`;
  const res = await fetch(`${FN_BASE}/${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Edge ${path} failed: ${res.status} ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

export async function getMyEnrollments() {
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];
  const { data, error } = await supabase
    .from("academy_enrollment")
    .select(`
      id, status, completion_percent, score, gddc_segment, started_at,
      channel:academy_channel(
        id, slug, title, status, starts_on, ends_on, location,
        program:academy_program(code, slug, name, title)
      )
    `)
    .order("started_at", { ascending: false });
  if (error) {
    console.warn("[academy] getMyEnrollments failed", error.message);
    return [];
  }
  return data ?? [];
}

export async function getChannelWithSlides(channelId: string) {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("academy_channel")
    .select(`
      id, slug, title, status, starts_on, ends_on, location, gddc_segment,
      slides:academy_slide(id, ord, title, slide_type, duration_min, required, body_md, external_url)
    `)
    .eq("id", channelId)
    .order("ord", { foreignTable: "academy_slide", ascending: true })
    .maybeSingle();
  if (error) {
    console.warn("[academy] getChannelWithSlides failed", error.message);
    return null;
  }
  return data;
}

export async function getMyCertificates() {
  const supabase = await getServerSupabase();
  const { data, error } = await supabase
    .from("academy_certificate")
    .select(`
      id, code, issued_at, valid_until, revoked_at, watermark_kind,
      enrollment:academy_enrollment(
        channel:academy_channel(title, program:academy_program(code, name, title))
      )
    `)
    .order("issued_at", { ascending: false });
  if (error) {
    console.warn("[academy] getMyCertificates failed", error.message);
    return [];
  }
  return data ?? [];
}

// ---------------------------------------------------------------------------
// Writes via Edge Functions
// ---------------------------------------------------------------------------

export async function signupParticipant(payload: {
  email: string;
  first_name: string;
  last_name: string;
  locale?: string;
  consent_versions?: { tos?: string; privacy?: string; marketing?: string };
}) {
  return fnCall<{ ok: boolean; participant_id?: string; error?: string }>(
    "public_signup",
    payload,
  );
}

export async function submitTest(payload: {
  enrollment_id: string;
  slide_id: string;
  answers: Record<string, string[] | string>;
}) {
  const supabase = await getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("not authenticated");
  return fnCall<{ ok: boolean; attempt_id?: string; passed?: boolean; total?: number; gained?: number; error?: string }>(
    "public_test_submit",
    payload,
    session.access_token,
  );
}

export async function getResourceUrl(payload: {
  slide_id?: string;
  resource_id?: string;
}) {
  const supabase = await getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("not authenticated");
  return fnCall<{ url: string; signed: boolean; ttl_sec?: number; error?: string }>(
    "public_resource_url",
    payload,
    session.access_token,
  );
}

export async function ackHandbook(payload: {
  handbook_version_id: string;
  signature_kind?: "clicksign" | "esign" | "wet" | "waived";
}) {
  const supabase = await getServerSupabase();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("not authenticated");
  return fnCall<{ ok: boolean; error?: string }>(
    "public_handbook_ack",
    payload,
    session.access_token,
  );
}

// ---------------------------------------------------------------------------
// Verify (server-side proxy is in app/api/verify/[code]/route.ts — this is a
// raw call for SSR pages that don't need to round-trip through our own API)
// ---------------------------------------------------------------------------

export async function verifyCertificate(code: string) {
  const res = await fetch(`${FN_BASE}/certificate_verify?code=${encodeURIComponent(code)}`, {
    cache: "no-store",
  });
  if (res.status === 404) return { error: "not found" } as const;
  if (!res.ok) return { error: "lookup failed" } as const;
  return res.json();
}
