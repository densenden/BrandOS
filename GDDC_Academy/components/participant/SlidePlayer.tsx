// PRD 81 §5 — SlidePlayer orchestriert Slide-Typen video/reading/exercise/test_link/external.
// Server-Component-Wrapper, einzelne Pane-Renderer können client-side sein.
import Link from "next/link";

type SlideType = "video" | "reading" | "exercise" | "test_link" | "external";

export interface SlideForPlayer {
  id: string;
  ord: number;
  title: string;
  slide_type: SlideType;
  duration_min: number | null;
  required: boolean;
  body_md: string | null;
  external_url: string | null;
}

interface Props {
  channelId: string;
  channelSlug: string;
  slide: SlideForPlayer;
}

export function SlidePlayer({ channelSlug, slide }: Props) {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-widest text-mute">{slide.slide_type}</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{slide.title}</h1>
        {slide.duration_min && (
          <p className="text-xs text-mute mt-1">≈ {slide.duration_min} Min Lesezeit</p>
        )}
      </header>

      {slide.slide_type === "video" && (
        <VideoPane slideId={slide.id} />
      )}
      {slide.slide_type === "reading" && slide.body_md && (
        <ReadingPane body={slide.body_md} />
      )}
      {slide.slide_type === "exercise" && (
        <div className="rounded-xl border border-line p-6 bg-surface text-sm">
          <p className="font-medium">Übung</p>
          <p className="mt-2 text-mute">{slide.body_md ?? "Aufgabenstellung folgt."}</p>
        </div>
      )}
      {slide.slide_type === "test_link" && (
        <Link
          href={`/tests/${channelSlug}/${slide.id}` as never}
          className="inline-block rounded bg-ink px-5 py-3 font-semibold text-bg hover:bg-accent hover:text-ink"
        >
          Test starten →
        </Link>
      )}
      {slide.slide_type === "external" && slide.external_url && (
        <a
          href={slide.external_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded border border-line px-5 py-3 text-sm font-medium hover:border-accent"
        >
          Externe Ressource öffnen ↗
        </a>
      )}
    </div>
  );
}

function VideoPane({ slideId }: { slideId: string }) {
  // TODO Phase-3-Hardening: fetch signed Bunny URL via lib/academy.getResourceUrl,
  // render <stream-player>. For now show placeholder so the route renders.
  return (
    <div className="rounded-xl border border-line bg-surface2 aspect-video flex items-center justify-center text-mute text-sm">
      Video-Pipeline wird aktiviert. Slide-ID: <code className="font-mono ml-2">{slideId}</code>
    </div>
  );
}

function ReadingPane({ body }: { body: string }) {
  // TODO Phase-3-Hardening: render MD properly (react-markdown). Plain pre for now.
  return (
    <article className="prose prose-sm max-w-none rounded-xl border border-line bg-bg p-6">
      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{body}</pre>
    </article>
  );
}
