import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LBA-Abgrenzung A2",
  description: "Was unsere Plattform tut — und was nicht. Klarstellung zur A2-Prüfung.",
};

export default function LbaVsA2Page() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <span className="text-xs uppercase tracking-widest text-mute">Wichtige Klarstellung</span>
      <h1 className="text-4xl font-semibold tracking-tight mt-2">A2-Prüfung — LBA-Abgrenzung</h1>

      <div className="mt-8 rounded-lg border-l-4 border-accent bg-accentSoft p-6">
        <p className="font-semibold text-ink">
          Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die behördliche A2-Prüfung erfolgt
          ausschließlich beim Luftfahrt-Bundesamt (LBA). Unsere Plattform ersetzt die LBA-Prüfung nicht.
        </p>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Rechtliche Grundlage</h2>
      <p className="text-mute leading-relaxed">
        Nach EU-Durchführungsverordnung 2019/947 Anhang UAS.OPEN.030 und § 21d LuftVO ist
        die A2-Prüfung an eine staatliche oder durch die zuständige Behörde anerkannte
        Stelle gebunden. In Deutschland ist diese zuständige Behörde das Luftfahrt-Bundesamt (LBA).
        Die GDDC GmbH ist als Prüfstelle PStF 0022 für die Vorbereitung anerkannt — die
        Prüfungsabnahme selbst bleibt jedoch beim LBA.
      </p>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Was unsere Plattform leistet</h2>
      <ul className="list-disc pl-6 space-y-2 text-mute leading-relaxed">
        <li>Strukturierte Vorbereitung auf alle Themen der A2-Prüfung (Luftrecht, Meteorologie, Mensch, UAS-Technik, Betriebsverfahren).</li>
        <li>Praxisnaher Prüfungstrainer (STS-Prüfungstrainer V2) mit realitätsnahem Fragenset.</li>
        <li>Internes Trainings-Zertifikat als Nachweis erfolgreicher Vorbereitung — ist <strong>nicht</strong> das LBA-Fernpiloten-Zeugnis.</li>
        <li>Verifizierbares Trainings-Zertifikat mit QR-Code für interne Dokumentation.</li>
      </ul>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Was wir nicht leisten</h2>
      <ul className="list-disc pl-6 space-y-2 text-mute leading-relaxed">
        <li>Die offizielle behördliche A2-Prüfung. Die müssen Sie beim LBA absolvieren.</li>
        <li>Das offizielle A2-Fernpiloten-Zeugnis. Das stellt das LBA aus.</li>
        <li>Eine Rückzahlung der LBA-Prüfungsgebühr.</li>
      </ul>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Vorbereitungs-Checkliste</h2>
      <ol className="list-decimal pl-6 space-y-2 text-mute leading-relaxed">
        <li>Absolviere den Kurs A2 Kompakt auf unserer Plattform.</li>
        <li>Bestehe den Abschlusstest mit mindestens 75 Prozent.</li>
        <li>Trainiere zusätzlich mit dem STS-Prüfungstrainer.</li>
        <li>Melden Sie sich beim LBA-Tool zur offiziellen A2-Prüfung an.</li>
        <li>Lege die behördliche Prüfung beim LBA ab und erhalte Ihr Fernpiloten-Zeugnis.</li>
      </ol>

      <h2 className="text-2xl font-semibold tracking-tight mt-12 mb-3">Häufige Rückfragen</h2>
      <details className="rounded-lg border border-line p-5 bg-bg mb-3 open:bg-surface">
        <summary className="cursor-pointer font-medium list-none">Brauche ich euren Kurs überhaupt, wenn die LBA-Prüfung am Ende verpflichtend ist?</summary>
        <p className="mt-3 text-mute leading-relaxed">
          Sie müssen die LBA-Prüfung ablegen — Sie müssen es aber nicht ungeübt tun. Unser Kurs
          bereitet Sie systematisch vor, mit Material, das genau auf die LBA-Themenfelder
          ausgerichtet ist. Die Durchfallquote bei A2 ist mit guter Vorbereitung niedriger.
        </p>
      </details>
      <details className="rounded-lg border border-line p-5 bg-bg mb-3 open:bg-surface">
        <summary className="cursor-pointer font-medium list-none">Wo melde ich mich für die LBA-Prüfung an?</summary>
        <p className="mt-3 text-mute leading-relaxed">
          Direkt beim Luftfahrt-Bundesamt unter <a href="https://www.lba.de" className="underline">lba.de</a>.
          Im Vorbereitungskurs zeigen wir Ihnen Schritt für Schritt, wie die Anmeldung läuft.
        </p>
      </details>
      <details className="rounded-lg border border-line p-5 bg-bg open:bg-surface">
        <summary className="cursor-pointer font-medium list-none">Was kostet die LBA-Prüfung?</summary>
        <p className="mt-3 text-mute leading-relaxed">
          Die aktuelle LBA-Gebühr findest Sie auf der LBA-Website. Sie ist unabhängig von
          unserem Kurspreis.
        </p>
      </details>
    </section>
  );
}
