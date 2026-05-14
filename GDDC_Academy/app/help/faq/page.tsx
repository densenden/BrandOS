import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Häufige Fragen (FAQ)",
  description: "Antworten auf die häufigsten Fragen zur GDDC Academy.",
};

const sections = [
  {
    title: "Anmeldung",
    items: [
      {
        q: "Wie melde ich mich für einen Kurs an?",
        a: "Auf der jeweiligen Programm-Detailseite siehst Sie alle aktiven Termine. Über den Termin-Button gelangen Sie zum Anmeldeformular. Nach Absenden erhältst Sie eine Bestätigungs-Mail mit Magic-Link.",
      },
      {
        q: "Brauche ich Vorkenntnisse?",
        a: "Für STS-01 sind keine Vorkenntnisse Pflicht, A1/A3-Kompetenznachweis wird aber empfohlen. STS-02 setzt STS-01 voraus. Für KRITIS-Spezialist brauchst Sie STS-02 und Sachverständigen-Profil.",
      },
      {
        q: "Können Firmen Mehrplatzlizenzen buchen?",
        a: "Ja. Über das Kontaktformular können Sie eine Firmen-Lizenz anfragen. Wir richten Ihnen einen Admin-Zugang ein, über den Sie Mitarbeiter zuweisen kannst.",
      },
    ],
  },
  {
    title: "Lernen",
    items: [
      {
        q: "Wie viel Zeit muss ich pro Woche einplanen?",
        a: "Für STS-01 etwa 8–10 Stunden über zwei Wochen. Für STS-02 etwa 6–8 Stunden. Sie lernen im eigenen Tempo, Praxis-Termine sind verbindlich.",
      },
      {
        q: "Funktioniert die Plattform auf dem Handy?",
        a: "Ja. Lernen, Tests und Zertifikats-Download laufen mobil. Praxis-Module empfehlen wir auf Tablet oder Notebook.",
      },
      {
        q: "Kann ich Notizen machen?",
        a: "Ja. Im Slide-Player können Sie persönliche Notizen anlegen, die ausschließlich Ihnen gehören. Notizen werden nicht mit Dozenten geteilt.",
      },
    ],
  },
  {
    title: "Tests & Zertifikate",
    items: [
      {
        q: "Wie viele Versuche habe ich beim Abschlusstest?",
        a: "Drei Versuche. Bei dreimaligem Nichtbestehen wird die Theorie-Phase wiederholt. Die Bestehensgrenze liegt bei 75 Prozent (zivil) bzw. 80 Prozent (BW).",
      },
      {
        q: "Wie sieht mein Zertifikat aus?",
        a: "PDF mit Schengen-Logo, Kurs-Kennung, Datum, QR-Code zur öffentlichen Verifikation und SHA-256-Signatur. Optional mit Wasserzeichen für KRITIS- oder BW-Kontext.",
      },
      {
        q: "Wie kann eine dritte Person mein Zertifikat prüfen?",
        a: "Jedes Zertifikat hat einen Verify-Link der Form academy.gddc-sh.de/verify/<code>. Dort sieht jeder Aussteller, Datum und Gültigkeit — aber keine personenbezogenen Detaildaten.",
      },
      {
        q: "Ist mein Zertifikat das A2-Fernpilotenzeugnis?",
        a: "Nein. Unser Zertifikat ist ein internes Trainings-Zertifikat. Die behördliche A2-Prüfung erfolgt ausschließlich beim Luftfahrt-Bundesamt (LBA). Siehe LBA-Abgrenzung.",
      },
    ],
  },
  {
    title: "BW-Spezial",
    items: [
      {
        q: "Wie funktioniert die Anmeldung für BW-Kurse?",
        a: "BW-Teilnehmer werden über das BW-Portal bw-portal.gddc-sh.de geführt. Sicherheitsüberprüfung Ü1/Ü2/Ü3 muss vorliegen. Die Anmeldung erfolgt durch die Projektleitung BAIUDBw, nicht über die zivile Site.",
      },
      {
        q: "Werden zivile und BW-Inhalte gemischt?",
        a: "Nein. BW-Inhalte sind strikt getrennt, eigener Bucket mit Server-Side-Encryption, eigene MFA-Pflicht. Auf der zivilen Site findest Sie keine BW-Materialien.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">FAQ</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">Häufige Fragen</h1>
      <p className="mt-3 text-mute">
        Wenn Ihre Frage hier nicht steht: schreib uns über{" "}
        <a href="/help/kontakt" className="underline">das Kontaktformular</a>.
      </p>

      <div className="space-y-12 mt-12">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-2xl font-semibold tracking-tight mb-4">{s.title}</h2>
            <div className="space-y-4">
              {s.items.map((i) => (
                <details key={i.q} className="rounded-lg border border-line p-5 bg-bg open:bg-surface">
                  <summary className="cursor-pointer font-medium list-none flex items-center justify-between">
                    <span>{i.q}</span>
                    <span className="text-mute">+</span>
                  </summary>
                  <p className="mt-3 text-mute leading-relaxed">{i.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
