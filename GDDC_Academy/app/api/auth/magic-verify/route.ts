import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";

/**
 * Magic-Link verify handler. Called when the user clicks the link from their
 * mail. Code is exchanged via LINK edge `auth_magic_verify`, the returned
 * Supabase session is set as SSR cookies, then user is redirected to the
 * stored `redirect_path` (default /dashboard).
 */
export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) {
    return NextResponse.redirect(new URL("/login?error=missing_code", req.url));
  }

  const fnUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/auth_magic_verify`;
  let payload: {
    ok?: boolean;
    session?: { access_token: string; refresh_token: string };
    redirect_path?: string;
    app_domain?: string | null;
    error?: string;
  };
  try {
    const r = await fetch(fnUrl, {
      method: "POST",
      headers: {
        "content-type":  "application/json",
        authorization:   `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ code }),
    });
    payload = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = payload?.error ?? "verify_failed";
      return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(msg)}`, req.url));
    }
  } catch (err) {
    console.warn("[academy] auth_magic_verify threw", err);
    return NextResponse.redirect(new URL("/login?error=verify_unreachable", req.url));
  }

  if (!payload.session?.access_token || !payload.session?.refresh_token) {
    return NextResponse.redirect(new URL("/login?error=session_missing", req.url));
  }

  const supabase = await getServerSupabase();
  const { error: setErr } = await supabase.auth.setSession({
    access_token:  payload.session.access_token,
    refresh_token: payload.session.refresh_token,
  });
  if (setErr) {
    console.warn("[academy] setSession failed", setErr.message);
    return NextResponse.redirect(new URL("/login?error=session_set_failed", req.url));
  }

  const next = typeof payload.redirect_path === "string" && payload.redirect_path.startsWith("/")
    ? payload.redirect_path
    : "/dashboard";
  return NextResponse.redirect(new URL(next, req.url));
}
