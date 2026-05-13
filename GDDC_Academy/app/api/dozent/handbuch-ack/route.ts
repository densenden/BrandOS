import { NextRequest, NextResponse } from "next/server";
import { ackHandbook } from "@/lib/academy";

/**
 * Form-target fallback for no-JS clients. Primary path is the server action
 * inside `app/dozent/handbuch/page.tsx`.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const versionId = String(form.get("handbook_version_id") ?? form.get("version_id") ?? form.get("version") ?? "");
  if (!versionId) {
    return NextResponse.json({ ok: false, error: "missing_version" }, { status: 400 });
  }
  try {
    await ackHandbook({ handbook_version_id: versionId });
    return NextResponse.redirect(new URL("/dozent/handbuch?acked=1", req.url), 303);
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 502 });
  }
}
