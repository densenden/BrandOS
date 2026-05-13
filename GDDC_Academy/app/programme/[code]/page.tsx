import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProgramBySlug, PROGRAMS } from "@/lib/programs";
import { listUpcomingChannels } from "@/lib/data";

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  return PROGRAMS.map((p) => ({ code: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  const program = findProgramBySlug(code);
  if (!program) return { title: "Programm" };
  return {
    title: program.name,
    description: program.short,
    openGraph: { title: program.name, description: program.short },
  };
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { code } = await params;
  const program = findProgramBySlug(code);
  if (!program) notFound();

  const allChannels = await listUpcomingChannels(20);
  const channels = allChannels.filter((c) => c.program_code === program.code);

  return (
    <article className="mx-auto max-w-5xl px-6 py-16">
      <div className="flex items-center gap-3 text-xs">
        <Link href="/programme" className="text-mute hover:text-ink">Programme</Link>
        <span className="text-mute">/</span>
        <span className="font-mono text-mute">{program.code}</span>
      </div>

      <header className="mt-6">
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-accentSoft text-ink">
          {program.category}
        </span>
        <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
          {program.name}
        </h1>
        <p className="mt-4 text-lg text-mute max-w-3xl leading-relaxed">{program.long}</p>
      </header>

      <div className="mt-10 grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <section>
          <h2 className="text-xl font-semibold tracking-tight">Curriculum</h2>
          <div className="mt-4 divide-y divide-line border border-line rounded-xl bg-bg">
            {program.curriculum.map((m, i) => (
              <div key={m.title} className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-mute w-6 text-right">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium">{m.title}</span>
                  </div>
                  <span className="text-xs font-mono text-mute">{m.ue} UE</span>
                </div>
                <ul className="mt-2 ml-9 text-sm text-mute list-disc">
                  {m.topics.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {program.prerequisites.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-semibold tracking-tight">Voraussetzungen</h2>
              <ul className="mt-3 list-disc pl-5 text-mute space-y-1.5">
                {program.prerequisites.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </>
          )}

          {program.showLbaNotice && (
            <div className="mt-8 rounded-xl border-l-4 border-accent bg-accentSoft p-5 text-sm leading-relaxed">
              <strong>Hinweis zur A2-Prüfung.</strong> Diese Lernumgebung bereitet auf die
              A2-Prüfung vor. Die behördliche A2-Prüfung erfolgt ausschließlich beim
              Luftfahrt-Bundesamt (LBA). Diese Plattform ersetzt die LBA-Prüfung nicht.
            </div>
          )}
        </section>

        <aside className="md:sticky md:top-24 self-start space-y-4">
          <div className="rounded-xl border border-line p-6 bg-bg">
            <div className="text-xs uppercase tracking-widest text-mute">Programm-Daten</div>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-mute">Dauer</dt><dd>{program.duration}</dd></div>
              <div className="flex justify-between"><dt className="text-mute">Code</dt><dd className="font-mono">{program.code}</dd></div>
              <div className="flex justify-between">
                <dt className="text-mute">Preis</dt>
                <dd className="font-medium">{program.priceEur ? `${program.priceEur} € brutto` : "auf Anfrage"}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-line p-6 bg-surface">
            <div className="text-xs uppercase tracking-widest text-mute mb-3">Nächste Termine</div>
            {channels.length === 0 ? (
              <p className="text-sm text-mute">
                Aktuell keine offenen Durchläufe gelistet. Sag uns Bescheid, wir planen einen.
              </p>
            ) : (
              <ul className="space-y-3 text-sm">
                {channels.slice(0, 4).map((c) => (
                  <li key={c.id} className="flex items-center justify-between border-b border-line pb-2 last:border-0 last:pb-0">
                    <div>
                      <div className="font-mono text-xs">{c.starts_on}</div>
                      <div className="text-mute text-xs">{c.location}</div>
                    </div>
                    <Link href={`/anmelden/${c.slug}` as never} className="font-medium underline">
                      anmelden
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/help/kontakt"
              className="mt-4 block text-center w-full px-4 py-2 rounded border border-line text-sm hover:bg-bg"
            >
              Termin anfragen
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
