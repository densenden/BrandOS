import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hilfe & Information",
  description: "FAQ, Glossar, LBA-Abgrenzung, Datenschutz, Impressum, AGB und Kontakt.",
};

const cards = [
  { href: "/help/faq", title: "Häufige Fragen", desc: "Anmeldung, Lernen, Tests, Zertifikate." },
  { href: "/help/glossar", title: "Glossar", desc: "A1/A2/A3, STS, BVLOS, LUC, SORA, GRB und mehr." },
  { href: "/help/lba-vs-a2", title: "LBA-Abgrenzung A2", desc: "Was unsere Plattform tut — und was nicht." },
  { href: "/help/kontakt", title: "Kontakt", desc: "So erreichst du uns für Fragen und Buchungen." },
  { href: "/help/datenschutz", title: "Datenschutz", desc: "Verantwortlicher, Rechtsgrundlagen, deine Rechte." },
  { href: "/help/impressum", title: "Impressum", desc: "Anbieterkennzeichnung nach TMG §5." },
  { href: "/help/agb", title: "AGB", desc: "Vertragsbedingungen für Schulungen." },
];

export default function HelpHubPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Hilfe-Hub</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">Information rund um die Academy</h1>
      <p className="mt-3 text-mute max-w-2xl">
        Wir bauen die Academy mit dem gleichen Anspruch, mit dem wir Drohnen-Operationen
        betreiben: klar, kontrolliert, dokumentiert.
      </p>

      <div className="grid gap-5 mt-10 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href as never}
            className="block rounded-xl border border-line p-6 hover:shadow-card transition bg-bg"
          >
            <div className="text-lg font-semibold mb-1">{c.title}</div>
            <p className="text-sm text-mute leading-relaxed">{c.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
