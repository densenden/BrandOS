import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import { z } from "zod";

const schema = z.object({
  email: z.string().email().max(180),
  next: z.string().optional(),
});

/**
 * Triggers a Supabase magic-link email. Supabase handles the actual sending
 * via its Auth → Email Templates pipeline (configured to use Resend with the
 * GDDC-branded template).
 */
export async function POST(req: NextRequest) {
  const isJson = req.headers.get("content-type")?.includes("application/json");
  const raw = isJson ? await req.json() : Object.fromEntries(await req.formData());
  const parsed = schema.safeParse({
    email: typeof raw.email === "string" ? raw.email.trim() : "",
    next: typeof raw.next === "string" ? raw.next : undefined,
  });
  if (!parsed.success) {
    return respond(req, false, "Bitte gib eine gültige E-Mail-Adresse ein.");
  }

  const supabase = await getServerSupabase();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const next = parsed.data.next && parsed.data.next.startsWith("/") ? parsed.data.next : "/dashboard";

  const { error } = await supabase.auth.signInWithOtp({
    email: parsed.data.email,
    options: {
      emailRedirectTo: `${origin}/api/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error) {
    console.warn("[academy] magic-link request failed", error.message);
    return respond(req, false, "Versand fehlgeschlagen. Bitte versuche es später erneut.");
  }
  return respond(req, true, "Magic-Link versendet. Bitte prüfe dein E-Mail-Postfach.");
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
