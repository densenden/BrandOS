# Abgabe-Struktur — 3 PDF-Anlagen + Whitepaper

Aufbau der Einreichungs-Dokumente für die Eignungsprüfung W0523.
Basis: Screenshots aus `assets/screenshots/`, Texte aus `docs/screenshot-plan.md`, Mail-Previews aus `assets/mails/`.

---

## Anlage 1 · `Anlage_A1.1.1.7_Informationsportal.pdf`

**Umfang:** ~30 Seiten
**Format:** A4 hochkant, Light-Theme, GDDC-Briefkopf, Seitenzahlen, Inhaltsverzeichnis

### Aufbau

1. **Cover** (1 S.)
   - Titel: "Anlage A 1.1.1.7 — Informationsportal Trainings BW"
   - Ausschreibung 6003003515 / 1/BIUD/W0523
   - Bieter: GDDC
   - Version, Datum, Ansprechpartner

2. **Inhaltsverzeichnis** (1 S.)

3. **Management Summary** (1 S.)
   - In 5 Kernsätzen: selbst betrieben, DSGVO-konform, rollenbasiert, revisionssicher, Plus-Features
   - Direkter Bezug auf Anlage D-Forderungen
   - Zusage der vollumfänglichen Erfüllung aller Muss-Kriterien

4. **Referenz auf Anlage D zur LB** (1 S.)
   - Tabelle: Anforderung ↔ Umsetzung ↔ Screenshot-Referenz ↔ Plus-Feature
   - 5 Muss-Anforderungen auf einen Blick erfüllt

5. **Architektur & Betrieb** (2 S.)
   - Hosting in DE, ISO 27001-RZ
   - Netzwerk-Perimeter (VS-NfD-geeignet, nicht zertifiziert)
   - Betrieb durch AN für gesamte Vertragslaufzeit
   - Backup, Monitoring, SLA, Support
   - Optional: Netzwerk-Skizze (einfaches Blockdiagramm)

6. **Rollen & Rechte** (1 S.)
   - Tabelle mit 6 Portal-Rollen und Rechten
   - Screenshot A13

7. **Screenshots Portal** (14 S., je 1 Seite)
   - Je Seite: Screenshot (oben, 60 %), Copy-Block (unten, 40 %)
   - Reihenfolge A01–A14 aus `screenshot-plan.md`

8. **Mail-System & Benachrichtigungen** (3 S.)
   - Mail-Matrix (Tabelle)
   - 6 exemplarische Mail-Previews als 2×3 Raster (je ein Miniatur-Screenshot mit Beschriftung)
   - Hinweis auf weitere Templates im Anhang

9. **DSGVO & Sicherheit** (2 S.)
   - Verantwortlicher, Rechtsgrundlage, AV, TOMs
   - Betroffenenrechte via DSGVO-Center
   - Löschkonzept, Verschlüsselung, Pen-Testing

10. **Anhang: Vollständige Mail-Templates** (3 S.)
    - M01–M12 als kleine Thumbnails in Raster

### Verantwortliche Quellen
- Texte: `docs/screenshot-plan.md` Kapitel A01–A14
- Mail-Matrix: `docs/mail-matrix.md` (noch zu erstellen, oder aus CLAUDE.md §6 generieren)
- Screenshots: `assets/screenshots/portal/*.png`
- Mail-Previews: `assets/mails/M*.html` → PNG

---

## Anlage 2 · `Anlage_A1.1.1.9_LMS.pdf`

**Umfang:** ~32 Seiten

### Aufbau

1. **Cover** (1 S.)
   - Titel: "Anlage A 1.1.1.9 — Lernmanagement­system Trainings BW"

2. **Inhaltsverzeichnis** (1 S.)

3. **Management Summary** (1 S.)
   - Selbst betrieben, DSGVO, rollenbasiert, adaptive Lernpfade, interaktive Übungen, klare Abgrenzung LBA

4. **Referenz auf Anlage 7 / A 1.1.1.9** (1 S.)
   - Tabelle: Anforderung ↔ Umsetzung ↔ Screenshot

5. **Abgrenzung zur LBA-A2-Prüfung** (1 S.) — **prominent platzieren**
   - Klartext-Hinweis, rechtliche Grundlage, keine Ersetzung der LBA-Prüfung
   - Verweis auf View B16

6. **Didaktisches Konzept** (2 S.)
   - Lernpfad STS-01/STS-02/A2/C0–C4
   - Theorie → Interaktion → Zwischentest → Praxis → Abschluss
   - Adaptive Lernpfade, Wiederholung schwacher Themen
   - Bezug zu bestehenden Schulungs­materialien (08_Ausbildung) + STS-Prüfungstrainer V2

7. **Rollen & Rechte LMS** (1 S.)
   - Tabelle 6 LMS-Rollen

8. **Screenshots LMS** (16 S., je 1 Seite)
   - B01–B16

9. **Interaktive Übungen & Prüfungstrainer** (2 S.)
   - Hotspot, Drag&Drop, Szenario-Simulator, STS-Trainer V2 (bestehendes Asset!)
   - Evidenz: Screenshot des bestehenden V2 + Hinweis "seit 2022 produktiv"

10. **Lernfortschrittsverfolgung** (2 S.)
    - Dashboard Teilnehmer, Dozent-Gruppenansicht, Supervisor KPI-Board
    - Anonymisierung (k ≥ 5) für Supervisor

11. **DSGVO & Sicherheit (LMS-Fokus)** (1 S.)
    - Lernverhaltensdaten, Einwilligung, Löschfristen
    - DSGVO-Center als Self-Service

12. **Integration & Betrieb** (1 S.)
    - SSO/SAML/OIDC vorbereitet, SCORM-Export, Offline-Pakete
    - Betrieb durch AN

### Verantwortliche Quellen
- Texte: `docs/screenshot-plan.md` Kapitel B01–B16
- Screenshots: `assets/screenshots/lms/*.png`
- Didaktik: eigener Abschnitt (Denis/Horst liefern ggf. zu)

---

## Anlage 3 · `Anlage_A1.1.1.10_Schulungsunterlagen.pdf`

**Umfang:** ~20 Seiten (größtenteils Verweise auf bestehendes Material)

### Aufbau

1. **Cover** (1 S.)
   - "Anlage A 1.1.1.10 — Schulungsunterlagen & Dozentenhandbuch"

2. **Inhaltsverzeichnis** (1 S.)

3. **Management Summary** (1 S.)
   - Vollständige Unterlagen für STS-01, STS-02, A2, C0–C4
   - Dozentenhandbuch vorhanden, versioniert
   - Alle Materialien im Portal abgelegt

4. **Verzeichnis Schulungsunterlagen** (2 S.)
   - Tabelle: Kurs ↔ Unterlage ↔ Version ↔ Verantwortlich ↔ Dateiname
   - Basis: Bestand aus `08_Ausbildung`

5. **Beispiel-Seiten aus Schulungsunterlagen** (6 S.)
   - Je 1 Doppelseite aus: STS Teil 1, STS Teil 2, A2 Lernzusammenfassung, Präsentation STS Praxis, UAS-Checkliste, sts_spickzettel
   - Mit Kontext­text: "Entnommen aus …, Version, Einsatz­zweck"

6. **Dozentenhandbuch Auszug** (4 S.)
   - Muster-Inhaltsverzeichnis
   - 2–3 Beispielseiten (Rolle Dozent, Unterrichts­durchführung, Sicherheits­regeln)

7. **Ablage im Portal** (2 S.)
   - Screenshots A09 Seminarunterlagen, A10 Dozentenhandbuch
   - Beweis: Materialien sind versioniert und verfügbar

8. **Aktualisierungs- und Revisionsprozess** (1 S.)
   - Wer aktualisiert wann, Review-Zyklus, Mail-Benachrichtigung bei Änderungen

9. **Anhang: Vollständige Dateiliste** (1 S.)
   - Tabelle aller Dateien mit Pfad, Checksum, Gültig-bis

### Verantwortliche Quellen
- Bestehende Materialien: `/Users/densen/Dropbox/GDDC/08_Ausbildung` (PDF-Code `GDDC2024`)
- Screenshots Portal: A09, A10

---

## Bonus · `Whitepaper_Trainings-BW.pdf` (optional)

**Zweck:** Narrativer Unterbau als "Extra­Leistung" in der Einreichung. Nicht Pflicht, aber stärkt den Gesamteindruck und kann in allen 3 Anlagen referenziert werden. Zeigt Konzeptreife und Ernsthaftigkeit.

**Umfang:** 8–12 Seiten
**Format:** A4, Light-Theme, großzügiges Layout, Zitate, 2–3 Infografiken

### Aufbau Whitepaper

1. **Cover** (1 S.)
   - Titel: "Trainings BW — Digitale Ausbildungs­plattform für die Bundeswehr"
   - Untertitel: "Selbst betrieben · DSGVO-konform · Einsatzbereit"

2. **Executive Summary** (1 S.)
   - 5 Kernbotschaften in einem Satz

3. **Ausgangslage** (1 S.)
   - Drohnen­ausbildung in Bw, regulatorischer Rahmen (LuftVO, EU-VO 2019/947, STS-01/02, A2, C0–C4)
   - Warum ein integriertes Portal + LMS nötig ist

4. **Lösungs­architektur (Infografik)** (1 S.)
   - Blockdiagramm Portal ↔ LMS ↔ Identitäts­provider ↔ Mailsystem ↔ Archiv
   - Kurz­beschreibung der 5 Bausteine

5. **Didaktisches Konzept** (1 S.)
   - Lernpfad, Theorie-Praxis-Verzahnung, Adaptive Lernpfade
   - Verweis auf bestehende Assets (STS-Prüfungstrainer V2, 08_Ausbildung)

6. **Betrieb, Sicherheit, DSGVO** (1 S.)
   - Serverstandort DE, ISO 27001, 2FA, Audit-Log
   - AV-Vertrag, TOMs, Löschkonzept
   - VS-NfD geeignet

7. **Plus-Features im Überblick (Tabelle)** (1 S.)
   - 2-Spalten: Muss-Anforderung ↔ GDDC liefert darüber hinaus
   - ~15 Zeilen

8. **Abgrenzung LBA-A2-Prüfung** (1 S.)
   - Kurz, klar: Trainings BW bereitet vor, LBA prüft
   - Beseitigt jeden Zweifel

9. **Reifegrad & Referenzen** (1 S.)
   - Bestehende Plattform-Komponenten (STS-Prüfungstrainer V2), Material seit 2017 dokumentiert
   - GDDC-Referenzen als Kurz­liste

10. **Ausblick & Roadmap** (1 S.)
    - Optionale Erweiterungen: SSO, API, Mobile-App, Mehrsprachigkeit

11. **Rückseite** (1 S.)
    - Kontakt, Impressum

### Einsatz Whitepaper
- In Anlage 1, 2, 3 als Referenz verlinken ("Weitere Details siehe Whitepaper, Kapitel X")
- Als eigenständiges Dokument dem Angebot beilegen
- Kommt insbesondere bei qualitativer Bewertung (60 %) positiv an

---

## Build-Reihenfolge Abgabe

1. Mock-ups bauen (du machst das gerade)
2. Screenshots rendern (1440×900 Light, in `assets/screenshots/`)
3. Mail-Previews bauen + Screenshots (in `assets/mails/`)
4. Markdown-Quelltexte für die 3 Anlagen finalisieren (in `docs/`)
5. PDFs aus Markdown erzeugen via `pdf`-Skill (Pandoc + Template)
6. Whitepaper separat als Markdown → PDF
7. Review
8. Einreichung

---

## Empfehlung

**Ja, Whitepaper machen.** Grund:
- Bei qualitativer Bewertung (600 von 1000 Punkten) zahlt sich jede extra Sorgfalt aus
- Dient als "Regenschirm" über den 3 Anlagen und erzählt die Gesamt­geschichte
- Zeigt Konzept­reife, die andere Bieter nicht mitbringen werden
- Kosten: überschaubar, da Inhalte in den Anlagen bereits existieren — nur zusammenfassen

**Reihenfolge:** Erst Mock-ups fertig, dann Screenshots, dann Anlagen-PDFs, **dann** Whitepaper als Schlussstein. Das Whitepaper profitiert davon, dass die Anlagen fertig sind.
