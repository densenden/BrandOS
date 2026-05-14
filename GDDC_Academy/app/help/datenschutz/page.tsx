import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzhinweise nach Art. 13/14 DSGVO.",
};

export default function DatenschutzPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Datenschutzhinweise</h1>
      <p className="mt-2 text-mute text-sm">Stand: 12. Mai 2026 · Version 1.0</p>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Verantwortlicher</h2>
      <p className="text-mute leading-relaxed">
        GDDC GmbH<br />
        German Dynamic Drone Center<br />
        24340 Eckernförde<br />
        E-Mail: <a className="underline" href="mailto:datenschutz@gddc-sh.de">datenschutz@gddc-sh.de</a>
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Zwecke und Rechtsgrundlagen</h2>
      <p className="text-mute leading-relaxed">
        Wir verarbeiten Ihre personenbezogenen Daten zur Erfüllung des Schulungs-Vertrags
        (Art. 6 Abs. 1 lit. b DSGVO) und zur Erfüllung rechtlicher Pflichten aus der LuftVO
        und EU 2019/947 (Art. 6 Abs. 1 lit. c DSGVO).
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Welche Daten wir verarbeiten</h2>
      <ul className="list-disc pl-6 space-y-2 text-mute leading-relaxed">
        <li>Stammdaten (Name, Geburtsdatum, Anschrift, E-Mail-Adresse, Telefon)</li>
        <li>Vertrags- und Buchungsdaten (Kurs, Termin, Zahlungsstatus)</li>
        <li>Lernfortschritts-Daten (besuchte Lerneinheiten, Test-Ergebnisse, Zertifikate)</li>
        <li>Technische Daten (verschleierte IP, User-Agent-Hash, Session-Logs zur Sicherheit)</li>
        <li>Falls vorhanden: vorhandene Lizenzen (A1/A3, A2-LBA, STS-Trainings-Status) — auf freiwilliger Basis</li>
      </ul>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Speicherdauer</h2>
      <ul className="list-disc pl-6 space-y-2 text-mute leading-relaxed">
        <li>Benutzerkonto: 12 Monate nach Vertragsende, dann Soft-Delete; nach weiteren 30 Tagen harter Delete.</li>
        <li>Lernfortschritts-Daten: 5 Jahre nach Kursabschluss (für Audit-Zwecke und etwaige Nachweispflichten).</li>
        <li>Audit-Logs: 10 Jahre (bei BW-Kursen ggf. länger nach Vertragsvorgabe).</li>
        <li>Zertifikate: solange die Zertifikatsgültigkeit besteht plus 3 Jahre Aufbewahrung.</li>
      </ul>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Empfänger</h2>
      <p className="text-mute leading-relaxed">
        Personenbezogene Daten werden nur an folgende Empfänger weitergegeben, soweit dies
        zur Vertragserfüllung oder aufgrund rechtlicher Pflicht erforderlich ist:
      </p>
      <ul className="list-disc pl-6 mt-3 space-y-2 text-mute leading-relaxed">
        <li>Dozenten der GDDC GmbH (nur die für den jeweiligen Kurs relevanten Felder)</li>
        <li>Resend (Mail-Versand, Sitz EU, Auftragsverarbeitung nach Art. 28 DSGVO)</li>
        <li>Supabase (Datenbank, Sitz EU-Region Frankfurt)</li>
        <li>Stripe (Zahlung, soweit Stripe-Checkout genutzt wurde)</li>
        <li>Bei BW-Kursen: BAIUDBw und durch den Vertrag definierte Stellen</li>
      </ul>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Ihre Rechte</h2>
      <p className="text-mute leading-relaxed">
        Sie haben jederzeit das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung
        (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20)
        und Widerspruch (Art. 21). Wende Sie dazu an datenschutz@gddc-sh.de.
      </p>
      <p className="text-mute leading-relaxed mt-3">
        Außerdem haben Sie das Recht auf Beschwerde bei einer Aufsichtsbehörde — in Deutschland
        in der Regel das Unabhängige Landeszentrum für Datenschutz Schleswig-Holstein (ULD).
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-10 mb-3">Technische und organisatorische Maßnahmen</h2>
      <ul className="list-disc pl-6 space-y-2 text-mute leading-relaxed">
        <li>Serverstandort Deutschland, ISO 27001-Rechenzentrum</li>
        <li>Transport-Verschlüsselung TLS 1.3</li>
        <li>Daten-at-Rest AES-256, getrennter Bucket mit Server-Side-Encryption für BW-Inhalte</li>
        <li>Magic-Link-Authentifizierung, optional MFA für BW-Routen</li>
        <li>Audit-Log über alle Zugriffe auf personenbezogene Daten</li>
      </ul>
    </section>
  );
}
