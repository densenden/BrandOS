import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getServerSupabase } from "@/lib/supabase";
import { SlidePlayer, type SlideForPlayer } from "@/components/participant/SlidePlayer";
import { ProgressBar } from "@/components/participant/ProgressBar";

export const metadata: Metadata = {
  title: "Lernen",
  description: "Slide-Player für eingeschriebene Teilnehmer.",
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ channel: string; slide: string }>;
}

interface ChannelWithSlides {
  id: string;
  slug: string;
  title: string;
  slides: SlideForPlayer[];
}

export default async function SlidePlayerPage({ params }: PageProps) {
  const { channel: channelSlug, slide: slideId } = await params;
  const supabase = await getServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=/lernen/${channelSlug}/${slideId}`);

  const { data: channelRow } = await supabase
    .from("academy_channel")
    .select(`
      id, slug, title,
      slides:academy_slide(id, ord, title, slide_type, duration_min, required, body_md, external_url)
    `)
    .eq("slug", channelSlug)
    .order("ord", { foreignTable: "academy_slide", ascending: true })
    .maybeSingle();

  if (!channelRow) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-2xl font-semibold">Kurs nicht verfügbar</h1>
        <p className="mt-3 text-mute text-sm">
          Der Kanal wurde nicht gefunden oder ist nicht für deine Anmeldung freigegeben.
        </p>
        <Link href="/dashboard" className="mt-6 inline-block text-sm underline">
          → Dashboard
        </Link>
      </section>
    );
  }

  const channel = channelRow as ChannelWithSlides;
  const slide = channel.slides.find((s) => s.id === slideId);
  if (!slide) notFound();

  const completed = 0; // TODO Phase-3: academy_progress.state='done' count

  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <div className="flex items-center gap-3 text-xs">
        <Link href="/dashboard" className="text-mute hover:text-ink">Dashboard</Link>
        <span className="text-mute">/</span>
        <span className="text-mute">{channel.title}</span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr_260px]">
        <aside className="h-fit rounded-xl border border-line bg-surface p-4 text-sm">
          <div className="mb-3 text-xs uppercase tracking-widest text-mute">Slides</div>
          <ul className="space-y-1">
            {channel.slides.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/lernen/${channel.slug}/${s.id}` as never}
                  className={`block rounded px-2 py-1 ${
                    s.id === slide.id ? "bg-bg font-medium text-ink" : "text-mute hover:bg-bg"
                  }`}
                >
                  {s.ord + 1}. {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <main>
          <SlidePlayer channelId={channel.id} channelSlug={channel.slug} slide={slide} />
        </main>

        <aside className="h-fit rounded-xl border border-line bg-bg p-4">
          <ProgressBar
            percent={channel.slides.length > 0 ? (completed / channel.slides.length) * 100 : 0}
            label="Fortschritt"
          />
        </aside>
      </div>
    </section>
  );
}
