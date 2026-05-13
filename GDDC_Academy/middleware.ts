import { NextResponse, type NextRequest } from "next/server";

const BW_HOSTS = new Set(["bw-portal.gddc-sh.de"]);

/**
 * Domain-Skin-Override + BW-Token-Setzung.
 *
 * Auf `bw-portal.gddc-sh.de`:
 *   - Setzt Header `x-academy-skin: bw` (für SSR-Components zum Akzentwechsel)
 *   - Setzt Cookie `gddc_segment=bw` (für Supabase-Reads + RLS-Hinweise)
 *   - Erzwingt MFA-Step auf authentifizierten Routen (außer /login*) wenn die
 *     Session noch kein `mfa: verified` Claim trägt (TODO Phase-B: echte
 *     Supabase-MFA-Integration; aktuell informativer Redirect-Hook).
 *
 * Auf `academy.gddc-sh.de` (zivile Variante):
 *   - Setzt Header `x-academy-skin: civilian`
 *   - Löscht ggf. veralteten `gddc_segment=bw`-Cookie (falls Cross-Domain-Migration)
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase();
  const isBw = BW_HOSTS.has(host);
  const res = NextResponse.next();

  res.headers.set("x-academy-skin", isBw ? "bw" : "civilian");

  if (isBw) {
    res.cookies.set("gddc_segment", "bw", {
      httpOnly: false, // SSR-Components lesen den Wert
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8, // 8h
    });

    // TODO Phase-B: echte MFA-Verifikation über Supabase auth.mfa.* prüfen.
    // Aktuell nur informativ: falls geschützte Route + Cookie `gddc_mfa` fehlt,
    // zur /login/mfa Seite umleiten.
    const url = request.nextUrl;
    const isProtected =
      url.pathname.startsWith("/dashboard") ||
      url.pathname.startsWith("/lernen") ||
      url.pathname.startsWith("/tests") ||
      url.pathname.startsWith("/zertifikate") ||
      url.pathname.startsWith("/dozent") ||
      url.pathname.startsWith("/supervisor");
    const mfaCookie = request.cookies.get("gddc_mfa")?.value;
    if (isProtected && !mfaCookie && !url.pathname.startsWith("/login")) {
      const redirect = url.clone();
      redirect.pathname = "/login";
      redirect.searchParams.set("mfa", "required");
      redirect.searchParams.set("next", url.pathname);
      return NextResponse.redirect(redirect);
    }
  } else {
    // Civilian: clean up any leftover BW marker so audits stay clean.
    if (request.cookies.get("gddc_segment")?.value === "bw") {
      res.cookies.set("gddc_segment", "", { path: "/", maxAge: 0 });
    }
  }

  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand|images).*)"],
};
