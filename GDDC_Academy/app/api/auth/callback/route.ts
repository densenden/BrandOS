import { NextRequest, NextResponse } from "next/server";

/**
 * Legacy Supabase-Auth-Callback. Wird seit 2026-05-14 durch
 * /api/auth/magic-verify ersetzt (universeller, allowlist-freier Magic-Link
 * via LINK Edge `auth_magic_send` / `auth_magic_verify`). Diese Route bleibt
 * nur als 410-Gone für alte Mails, die noch im Postfach liegen.
 */
export function GET(req: NextRequest) {
  const url = new URL("/login", req.url);
  url.searchParams.set("error", "legacy_callback");
  url.searchParams.set("msg", "Dieser Link ist veraltet. Bitte fordern Sie einen neuen Magic-Link an.");
  return NextResponse.redirect(url, 303);
}
