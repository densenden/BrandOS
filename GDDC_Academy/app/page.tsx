import Link from "next/link";
import { PROGRAMS } from "@/lib/programs";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.18em] text-mute">
              Akademie für regulierte Drohnen-Operationen
            </span>
            <h1 className="display text-5xl font-semibold tracking-tighter leading-[0.98] md:text-6xl lg:text-7xl">
              Drohnen-Ausbildung,
              <br />
              die fliegt.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-mute">
              Von der ersten Lizenz bis zur Spezialkategorie. STS-01, STS-02, A2-Vorbereitung,
              KRITIS-Spezialisten-Kurse. PStF-0022 anerkannt. Operativer Praxis-Bezug, weil wir
              die Operationen selbst betreiben.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/programme"
                className="rounded bg-ink px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent hover:text-ink"
              >
                Kurse ansehen
              </Link>
              <Link
                href="/termine"
                className="rounded border border-line bg-surface px-6 py-3 text-sm font-medium transition hover:border-ink"
              >
                Nächste Termine
              </Link>
              <Link
                href="/help/faq"
                className="px-2 py-3 text-sm font-medium text-mute hover:text-ink"
              >
                Häufige Fragen →
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-wider text-mute">
              <div className="flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-accent" />
                PStF 0022 anerkannt
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-accent" />
                EU 2019/947 + LuftVO
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-accent" />
                Eckernförde · Ulm in Vorbereitung
              </div>
            </dl>
          </div>

          {/* Hero-Visual: Schengen-C als ruhiges Brand-Statement */}
          <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-bg">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/Schengen_C.svg"
                alt=""
                aria-hidden
                className="w-2/3 opacity-[0.92]"
              />
            </div>
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-xs font-mono uppercase tracking-wider text-mute">
              <span>GDDC Academy</span>
              <span>est. Eckernförde</span>
            </div>
          </div>
        </div>
      </section>

      {/* Programme */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="mb-2 inline-block font-mono text-xs uppercase tracking-[0.18em] text-mute">
              Curriculum
            </span>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Unsere Programme
            </h2>
            <p className="mt-3 text-mute">
              Eine Lernumgebung. Eine Lizenzkette. Sechs aufeinander aufbauende Module.
            </p>
          </div>
          <Link
            href="/programme"
            className="text-sm font-medium text-mute hover:text-ink"
          >
            Alle ansehen →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <Link
              key={p.code}
              href={`/programme/${p.slug}` as never}
              className="group block rounded-card border border-line bg-surface p-6 transition hover:border-ink hover:shadow-card"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-mute">
                  {p.code}
                </span>
                <span className="rounded-full bg-accentSoft px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
                  {p.badge}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-semibold tracking-tight group-hover:text-ink">
                {p.name}
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-mute">{p.short}</p>
              <div className="font-mono text-xs uppercase tracking-wider text-mute">
                {p.duration}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust-Strip */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <TrustItem
            title="Operativer Praxis-Bezug"
            body="Wir betreiben Drohnen-Operationen unter eigenem LUC. Was wir lehren, fliegen wir."
          />
          <TrustItem
            title="Regulatorischer Stack"
            body="SMS, SORA, ConOps, AWZ-Privileg, ISO-17024-Sachverständigen-Modell — alles aus einer Hand."
          />
          <TrustItem
            title="Auditfähig"
            body="Lernfortschritt, Tests und Zertifikate werden mit Audit-Trail dokumentiert. DSGVO-konform, Serverstandort DE."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-surface p-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Bereit für den nächsten Schritt?
            </h3>
            <p className="mt-3 text-mute">
              Sagen Sie uns, wohin Sie fliegen möchten — wir beraten unverbindlich.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/help/kontakt"
              className="rounded border border-line bg-bg px-6 py-3 text-sm font-medium transition hover:border-ink"
            >
              Kontakt
            </Link>
            <Link
              href="/programme"
              className="rounded bg-ink px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent hover:text-ink"
            >
              Programme ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function TrustItem({ title, body }: { title: string; body: string }) {
  return (
    <div className="relative pl-5">
      <span
        aria-hidden
        className="absolute left-0 top-1.5 inline-block size-2 rounded-full bg-accent"
      />
      <p className="mb-2 text-sm font-semibold tracking-tight text-ink">{title}</p>
      <p className="text-sm leading-relaxed text-mute">{body}</p>
    </div>
  );
}
