import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email().max(180),
  next:  z.string().optional(),
});

/**
 * Magic-Link request handler.
 * Delegates to the universal LINK edge `auth_magic_send`, which generates the
 * one-time code, sends a Resend-branded mail with an academy.gddc-sh.de link,
 * and stores the audit trail. Allowlist-frei: kein Supabase-Verify-Redirect.
 */
export async function POST(req: NextRequest) {
  const isJson = req.headers.get("content-type")?.includes("application/json");
  const raw = isJson ? await req.json() : Object.fromEntries(await req.formData());
  const parsed = schema.safeParse({
    email: typeof raw.email === "string" ? raw.email.trim() : "",
    next:  typeof raw.next  === "string" ? raw.next : undefined,
  });
  if (!parsed.success) {
    return respond(req, false, "Bitte geben Sie eine gültige E-Mail-Adresse ein.");
  }

  const next = parsed.data.next?.startsWith("/") ? parsed.data.next : "/dashboard";
  const fnUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/auth_magic_send`;

  try {
    const r = await fetch(fnUrl, {
      method: "POST",
      headers: {
        "content-type":  "application/json",
        // Public edge — anon-key as Bearer is required by Supabase function gateway
        // even with verify_jwt=false (gateway-level auth).
        authorization:   `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({
        email:         parsed.data.email,
        app_key:       "academy",
        redirect_path: next,
      }),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.warn("[academy] auth_magic_send failed", r.status, detail);
      return respond(req, false, "Versand fehlgeschlagen. Bitte versuchen Sie es später erneut.");
    }
  } catch (err) {
    console.warn("[academy] auth_magic_send threw", err);
    return respond(req, false, "Versand fehlgeschlagen. Bitte versuchen Sie es später erneut.");
  }

  return respond(req, true, "Magic-Link versendet. Bitte prüfen Sie Ihr E-Mail-Postfach.");
}

function respond(req: NextRequest, ok: boolean, message: string) {
  if (req.headers.get("accept")?.includes("application/json")) {
    return NextResponse.json({ ok, message }, { status: ok ? 200 : 400 });
  }
  const url = new URL("/login", req.url);
  url.searchParams.set(ok ? "sent" : "error", "1");
  url.searchParams.set("msg", message);
  return NextResponse.redirect(url, 303);
}
