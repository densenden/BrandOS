import Link from "next/link";
import { PROGRAMS } from "@/lib/programs";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
          <div>
            <span className="inline-block text-xs uppercase tracking-widest text-mute mb-3">
              Akademie für regulierte Drohnen-Operationen
            </span>
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              Drohnen-Ausbildung,<br />die fliegt.
            </h1>
            <p className="mt-6 text-lg text-mute max-w-xl leading-relaxed">
              Von der ersten Lizenz bis zur Spezialkategorie. STS-01, STS-02, A2-Vorbereitung,
              KRITIS-Spezialisten-Kurse. PStF-0022-anerkannt. Operativer Praxis-Bezug, weil wir
              die Operationen selbst betreiben.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/programme"
                className="px-5 py-3 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink"
              >
                Kurse ansehen
              </Link>
              <Link
                href="/termine"
                className="px-5 py-3 rounded border border-line hover:bg-surface"
              >
                Nächste Termine
              </Link>
              <Link
                href="/help/faq"
                className="px-5 py-3 rounded text-mute hover:text-ink"
              >
                Häufige Fragen →
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-mute">
              <span>PStF 0022 anerkannt</span>
              <span>EU 2019/947 + LuftVO</span>
              <span>Standort Eckernförde · Ulm in Vorbereitung</span>
            </div>
          </div>
          <div className="aspect-square rounded-xl bg-gradient-to-br from-accentSoft to-surface2 flex items-center justify-center border border-line">
            <div className="text-center">
              <div className="text-7xl">✈</div>
              <p className="mt-4 text-mute text-sm">Brand-Asset folgt</p>
            </div>
          </div>
        </div>
      </section>

      {/* Program cards */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Unsere Programme</h2>
            <p className="text-mute mt-2">Sechs Programme. Eine Lernumgebung. Eine Lizenzkette.</p>
          </div>
          <Link href="/programme" className="text-sm font-medium text-mute hover:text-ink">
            Alle ansehen →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <Link
              key={p.code}
              href={`/programme/${p.slug}` as never}
              className="block rounded-xl border border-line p-6 hover:shadow-card transition bg-bg"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-mute">{p.code}</span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-accentSoft text-ink">
                  {p.badge}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{p.name}</h3>
              <p className="text-sm text-mute leading-relaxed mb-4">{p.short}</p>
              <div className="text-xs text-mute font-mono">{p.duration}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3 text-sm">
          <div>
            <div className="font-semibold mb-1">Operativer Praxis-Bezug</div>
            <p className="text-mute leading-relaxed">
              Wir betreiben Drohnen-Operationen unter eigenem LUC. Was wir lehren, fliegen wir.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-1">Regulatorischer Stack</div>
            <p className="text-mute leading-relaxed">
              SMS, SORA, ConOps, AWZ-Privileg, ISO-17024-Sachverständigen-Modell. Alles aus einer Hand.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-1">Auditfähig</div>
            <p className="text-mute leading-relaxed">
              Lernfortschritt, Tests und Zertifikate werden mit Audit-Trail dokumentiert. DSGVO-konform, Serverstandort DE.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-xl border border-line p-10 bg-bg flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Bereit für den nächsten Schritt?</h3>
            <p className="text-mute mt-2">Wir beraten unverbindlich. Sag uns, wohin du fliegen willst.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/help/kontakt" className="px-5 py-3 rounded border border-line hover:bg-surface">
              Kontakt
            </Link>
            <Link href="/programme" className="px-5 py-3 rounded bg-ink text-bg font-semibold hover:bg-accent hover:text-ink">
              Programme ansehen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
