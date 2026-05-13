import { NextResponse } from "next/server";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "gddc-academy-public",
    region: process.env.VERCEL_REGION ?? "local",
    ts: new Date().toISOString(),
  });
}
