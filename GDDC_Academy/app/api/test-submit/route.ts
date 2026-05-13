import { NextRequest, NextResponse } from "next/server";
import { submitTest } from "@/lib/academy";
import { getServerSupabase } from "@/lib/supabase";

/**
 * Form-target fallback for clients without JS. The primary path is the
 * server-action inside `app/tests/[channel]/[slide]/page.tsx` which calls
 * `submitTest` directly. This handler exists for graceful no-JS submission.
 */
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL("/login", req.url), 303);
  }

  const channelSlug = String(form.get("channel") ?? "");
  const slideId = String(form.get("slide") ?? "");
  if (!channelSlug || !slideId) {
    return NextResponse.json({ ok: false, error: "missing_ids" }, { status: 400 });
  }

  const { data: channel } = await supabase
    .from("academy_channel")
    .select("id")
    .eq("slug", channelSlug)
    .maybeSingle<{ id: string }>();
  const { data: me } = await supabase
    .from("academy_participant")
    .select("id")
    .eq("auth_user_id", user.id)
    .maybeSingle<{ id: string }>();
  if (!channel || !me) {
    return NextResponse.json({ ok: false, error: "not_enrolled" }, { status: 403 });
  }
  const { data: enrollment } = await supabase
    .from("academy_enrollment")
    .select("id")
    .eq("channel_id", channel.id)
    .eq("participant_id", me.id)
    .maybeSingle<{ id: string }>();
  if (!enrollment) {
    return NextResponse.json({ ok: false, error: "not_enrolled" }, { status: 403 });
  }

  const answers: Record<string, string | string[]> = {};
  for (const key of new Set(Array.from(form.keys()))) {
    if (!key.startsWith("q:")) continue;
    const all = form.getAll(key).filter((v): v is string => typeof v === "string");
    answers[key.slice(2)] = all.length > 1 ? all : (all[0] ?? "");
  }

  try {
    const result = await submitTest({
      enrollment_id: enrollment.id,
      slide_id: slideId,
      answers,
    });
    const url = new URL(`/tests/${channelSlug}/${slideId}`, req.url);
    url.searchParams.set("submitted", result.passed ? "passed" : "failed");
    return NextResponse.redirect(url, 303);
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 502 });
  }
}
