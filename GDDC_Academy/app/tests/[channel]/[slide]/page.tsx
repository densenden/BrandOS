import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSupabase } from "@/lib/supabase";
import { submitTest } from "@/lib/academy";
import { QuizEngine, type Question } from "@/components/participant/QuizEngine";

export const metadata: Metadata = {
  title: "Test",
  description: "Wissens-Test der GDDC Academy.",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ channel: string; slide: string }>;
}

interface SlideRow {
  id: string;
  title: string;
  channel: { id: string; gddc_segment: string; program: { code: string } | null } | null;
}
interface QuestionRow {
  id: string;
  kind: "single" | "multi" | "free" | "cloze";
  prompt_md: string;
  points: number;
  answers: Array<{ id: string; text: string }>;
}

export default async function TestPage({ params }: PageProps) {
  const { channel: channelSlug, slide: slideId } = await params;
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=/tests/${channelSlug}/${slideId}`);

  // Look up the slide via its channel slug to make sure the URL is consistent
  // and we can guard against cross-channel access.
  const { data: channel } = await supabase
    .from("academy_channel")
    .select("id, gddc_segment")
    .eq("slug", channelSlug)
    .maybeSingle<{ id: string; gddc_segment: string }>();

  if (!channel) {
    return notFoundView(channelSlug, slideId);
  }

  const { data: slide } = await supabase
    .from("academy_slide")
    .select(
      `id, title,
       channel:academy_channel(id, gddc_segment, program:academy_program(code))`,
    )
    .eq("id", slideId)
    .maybeSingle<SlideRow>();

  if (!slide || slide.channel?.id !== channel.id) {
    return notFoundView(channelSlug, slideId);
  }

  // Resolve enrollment for the current participant — required by the edge.
  const { data: me } = await supabase
    .from("academy_participant")
    .select("id")
    .eq("auth_user_id", user.id)
    .maybeSingle<{ id: string }>();

  const { data: enrollment } = me
    ? await supabase
        .from("academy_enrollment")
        .select("id")
        .eq("channel_id", channel.id)
        .eq("participant_id", me.id)
        .maybeSingle<{ id: string }>()
    : { data: null };

  const { data: questionRows } = await supabase
    .from("academy_question")
    .select(`id, kind, prompt_md, points, answers:academy_answer(id, text)`)
    .eq("slide_id", slideId)
    .order("sort_order", { ascending: true });

  const questions = ((questionRows ?? []) as unknown as QuestionRow[]).map<Question>((q) => ({
    id: q.id,
    kind: q.kind,
    prompt_md: q.prompt_md,
    points: q.points,
    answers: q.answers ?? [],
  }));

  const programCode = slide.channel?.program?.code?.toUpperCase() ?? "";
  const showLba = programCode.startsWith("A2");

  async function onSubmit(formData: FormData) {
    "use server";
    if (!enrollment) return { ok: false, error: "no_enrollment" };
    const answers: Record<string, string | string[]> = {};
    for (const key of new Set(Array.from(formData.keys()))) {
      if (!key.startsWith("q:")) continue;
      const all = formData.getAll(key).filter((v): v is string => typeof v === "string");
      answers[key.slice(2)] = all.length > 1 ? all : (all[0] ?? "");
    }
    try {
      const r = await submitTest({
        enrollment_id: enrollment.id,
        slide_id: slideId,
        answers,
      });
      return { ok: Boolean(r.ok), passed: r.passed, score: r.gained, error: r.error };
    } catch (e) {
      return { ok: false, error: (e as Error).message };
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <div className="flex items-center gap-3 text-xs">
        <Link href="/dashboard" className="text-mute hover:text-ink">Dashboard</Link>
        <span className="text-mute">/</span>
        <span className="font-mono">{channelSlug}</span>
        <span className="text-mute">/</span>
        <span className="font-mono truncate max-w-[200px] inline-block">{slide.title}</span>
      </div>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{slide.title}</h1>

      {showLba && (
        <div className="mt-4 rounded border-l-4 border-accent bg-accentSoft p-4 text-sm leading-relaxed">
          <strong>Hinweis zur A2-Prüfung.</strong> Diese Lernumgebung bereitet auf die A2-Prüfung
          vor. Die behördliche A2-Prüfung erfolgt ausschließlich beim Luftfahrt-Bundesamt (LBA).
          Diese Plattform ersetzt die LBA-Prüfung nicht.
        </div>
      )}

      {!enrollment && (
        <div className="mt-6 rounded border border-warning/40 bg-warning/5 p-4 text-sm">
          Du bist (noch) nicht für diesen Durchlauf eingeschrieben. Bitte melde dich an oder warte
          auf die Bestätigung durch die Academy-Leitung.
        </div>
      )}

      <div className="mt-8">
        {questions.length === 0 ? (
          <div className="rounded-xl border border-line p-6 bg-surface text-sm text-mute">
            Für diesen Test sind noch keine Fragen hinterlegt.
          </div>
        ) : (
          <QuizEngine
            enrollmentId={enrollment?.id ?? ""}
            slideId={slideId}
            questions={questions}
            onSubmit={onSubmit}
          />
        )}
      </div>
    </section>
  );
}

function notFoundView(channelSlug: string, slideId: string) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Test nicht verfügbar</h1>
      <p className="mt-3 text-mute text-sm">
        Der Test wurde nicht gefunden ({channelSlug} / {slideId}).
      </p>
      <Link href="/dashboard" className="mt-6 inline-block text-sm underline">
        → Dashboard
      </Link>
    </section>
  );
}
