import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "So erreichst du uns: Mail, Telefon, Anlaufstellen.",
};

export default function KontaktPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Kontakt</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">So erreichst du uns</h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-line p-6 bg-bg">
          <div className="font-semibold mb-1">Allgemeine Fragen</div>
          <p className="text-mute mb-2">Kursfragen, Anmeldung, Termine.</p>
          <a className="underline" href="mailto:academy-support@gddc-sh.de">academy-support@gddc-sh.de</a>
          <p className="text-xs text-mute mt-2">Antwort werktags binnen 24 Stunden.</p>
        </div>

        <div className="rounded-xl border border-line p-6 bg-bg">
          <div className="font-semibold mb-1">Vertragliche Fragen</div>
          <p className="text-mute mb-2">Firmen-Lizenzen, Großkunden, Bw-Vertrag.</p>
          <a className="underline" href="mailto:academy-lead@gddc-sh.de">academy-lead@gddc-sh.de</a>
          <p className="text-xs text-mute mt-2">Axel Rose · Head of Academy.</p>
        </div>

        <div className="rounded-xl border border-line p-6 bg-bg">
          <div className="font-semibold mb-1">Datenschutz</div>
          <p className="text-mute mb-2">Auskunft, Berichtigung, Löschung.</p>
          <a className="underline" href="mailto:datenschutz@gddc-sh.de">datenschutz@gddc-sh.de</a>
          <p className="text-xs text-mute mt-2">Antwort innerhalb 72 Stunden.</p>
        </div>

        <div className="rounded-xl border border-line p-6 bg-bg">
          <div className="font-semibold mb-1">Standort</div>
          <p className="text-mute">
            GDDC GmbH<br />
            24340 Eckernförde<br />
            (Ulm in Vorbereitung)
          </p>
        </div>
      </div>

      <div className="mt-12 p-6 rounded-xl border border-line bg-surface text-sm text-mute">
        Ein interaktives Kontaktformular ist in Vorbereitung. Bis dahin nutze bitte die
        oben genannten Mail-Adressen — wir antworten zuverlässig.
      </div>
    </section>
  );
}
