import { NextRequest, NextResponse } from "next/server";

/**
 * Public-API thin proxy to the LINK edge function `academy_certificate_verify`.
 *
 * Frontend pages (`/verify/[code]`) call the edge function directly for SSR.
 * This handler exists so external systems can hit `/api/verify/<code>` with
 * stable cache semantics on the same origin.
 */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) {
    return NextResponse.json({ ok: false, error: "edge_not_configured" }, { status: 503 });
  }
  try {
    const res = await fetch(
      `${base}/functions/v1/academy_certificate_verify?code=${encodeURIComponent(code)}`,
      { headers: { "Content-Type": "application/json" }, next: { revalidate: 60 } },
    );
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: "verify_failed" }, { status: res.status });
    }
    const body = await res.json();
    return NextResponse.json(body, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "edge_unreachable" }, { status: 502 });
  }
}
