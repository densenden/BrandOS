import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AGB",
  description: "Allgemeine Geschäftsbedingungen der GDDC Academy.",
};

export default function AgbPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Allgemeine Geschäftsbedingungen</h1>
      <p className="mt-2 text-mute text-sm">Version 1.0 · Stand 12. Mai 2026 · Platzhalter — rechtliche Prüfung steht aus</p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§1 Geltungsbereich</h2>
      <p className="text-mute leading-relaxed">
        Diese AGB gelten für alle Verträge zwischen der GDDC GmbH und Teilnehmenden über
        Schulungen, die auf academy.gddc-sh.de gebucht werden.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§2 Vertragsschluss</h2>
      <p className="text-mute leading-relaxed">
        Der Vertrag kommt zustande mit Bestätigung der Anmeldung durch die GDDC GmbH (per
        E-Mail nach Prüfung der Voraussetzungen).
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§3 Leistungen</h2>
      <p className="text-mute leading-relaxed">
        Leistungsumfang ergibt sich aus der jeweiligen Kursbeschreibung. Theoretische Kurse
        sind online verfügbar, Praxis-Anteile finden vor Ort statt. PStF-0022-Mandat:
        Vorbereitung auf A2-LBA-Prüfung — ersetzt diese nicht.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§4 Preise und Zahlung</h2>
      <p className="text-mute leading-relaxed">
        Preise verstehen sich inklusive gesetzlicher Mehrwertsteuer. Zahlung per Stripe (Karte,
        Sofortüberweisung) oder gegen Rechnung mit 14 Tagen Zahlungsziel.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§5 Widerruf</h2>
      <p className="text-mute leading-relaxed">
        Verbrauchern steht ein 14-tägiges Widerrufsrecht zu (§ 312g BGB), sofern der Kurs noch
        nicht begonnen hat. Widerruf formfrei an academy-support@gddc-sh.de.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§6 Stornierung / Umbuchung</h2>
      <p className="text-mute leading-relaxed">
        Stornierung bis 30 Tage vor Kursbeginn kostenfrei, danach 50 Prozent der Kursgebühr,
        ab 7 Tagen vor Kursbeginn 100 Prozent. Umbuchung auf einen anderen Termin innerhalb
        von 6 Monaten ist einmalig kostenfrei möglich.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§7 Haftung</h2>
      <p className="text-mute leading-relaxed">
        Die GDDC GmbH haftet uneingeschränkt für Vorsatz und grobe Fahrlässigkeit. Für leichte
        Fahrlässigkeit ist die Haftung auf typische und vorhersehbare Schäden begrenzt.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§8 Datenschutz</h2>
      <p className="text-mute leading-relaxed">
        Siehe gesonderte <a href="/help/datenschutz" className="underline">Datenschutzhinweise</a>.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">§9 Gerichtsstand</h2>
      <p className="text-mute leading-relaxed">
        Gerichtsstand für Kaufleute ist Kiel. Es gilt deutsches Recht.
      </p>
    </section>
  );
}
