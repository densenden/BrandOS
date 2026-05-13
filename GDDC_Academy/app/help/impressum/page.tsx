import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Anbieterkennzeichnung nach §5 TMG.",
};

export default function ImpressumPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Impressum</h1>
      <p className="mt-2 text-mute text-sm">Angaben gemäß §5 TMG · Stand: 12. Mai 2026</p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Anbieter</h2>
      <p className="text-mute leading-relaxed">
        GDDC GmbH<br />
        German Dynamic Drone Center<br />
        24340 Eckernförde
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Vertretungsberechtigte Geschäftsführung</h2>
      <p className="text-mute leading-relaxed">
        (Vor Veröffentlichung mit aktuellem Handelsregister-Auszug abgleichen)
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Registereintrag</h2>
      <p className="text-mute leading-relaxed">
        Handelsregister: Amtsgericht … HRB …<br />
        Umsatzsteuer-Identifikationsnummer: …
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Kontakt</h2>
      <p className="text-mute leading-relaxed">
        E-Mail: <a className="underline" href="mailto:academy-support@gddc-sh.de">academy-support@gddc-sh.de</a><br />
        Datenschutz: <a className="underline" href="mailto:datenschutz@gddc-sh.de">datenschutz@gddc-sh.de</a>
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Verantwortlich für den Inhalt nach §18 Abs. 2 MStV</h2>
      <p className="text-mute leading-relaxed">
        (Name und Adresse einer Person in Deutschland — wird vor Veröffentlichung ergänzt.)
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Streitbeilegung</h2>
      <p className="text-mute leading-relaxed">
        Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
        <a className="underline ml-1" href="https://ec.europa.eu/consumers/odr/">https://ec.europa.eu/consumers/odr/</a>.
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </section>
  );
}
