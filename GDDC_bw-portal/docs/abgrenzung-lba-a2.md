# Abgrenzung: Trainings BW vs. LBA-A2-Prüfung

**Ausschreibung:** BAIUDBw 6003003515  
**Anforderungsgrundlage:** CLAUDE.md §11, Anlage A 1.1.1.9  
**Stand:** April 2026

---

## Hintergrund

Das A2-Fernpiloten-Zeugnis ist ein offizielles behördliches Dokument, das ausschließlich durch das Luftfahrt-Bundesamt (LBA) vergeben werden kann. Die Trainings-BW-Plattform bereitet Teilnehmer auf diese Prüfung vor, kann sie aber nicht ersetzen.

Diese Unterscheidung ist für die Ausschreibung 6003003515 kritisch, da:
1. Der Bieter keine behördlichen Prüfungen abnehmen darf
2. Missverständnisse zu Compliance-Problemen beim Betrieb führen könnten
3. Teilnehmer klar über ihre Pflichten informiert sein müssen

---

## Gegenüberstellung

| Aspekt | Trainings BW (GDDC) | LBA-Prüfung |
|---|---|---|
| **Betreiber** | GDDC GmbH (privat) | Luftfahrt-Bundesamt (Behörde) |
| **Rechtsbasis** | Vertrag mit Auftraggeber Bw | § 21d LuftVO + EU-DVO 2019/947 Anhang UAS.OPEN.030 |
| **Inhalt** | E-Learning, Übungen, interne Tests, Trainer | Offizielle Online-Theorie-Prüfung |
| **Ergebnis** | Internes Trainings-Zertifikat | Rechtsverbindliches A2-Fernpiloten-Zeugnis |
| **Rechtsverbindlichkeit** | Keine (intern) | Voraussetzung für A2-Betrieb in Deutschland |
| **Kosten** | Im Ausbildungsvertrag enthalten | Ca. 25 € (beim LBA, Stand 2024) |
| **Gültigkeit** | Nicht zeitlich begrenzt (intern) | 5 Jahre ab Ausstellung |
| **Zugang** | Trainings-BW-Portal | uas-registration.de (LBA-System) |
| **Einfluss GDDC** | Vorbereitung, kein Einfluss auf LBA-Ergebnis | Ausschließlich LBA |

---

## Rechtliche Grundlage

### § 21d LuftVO (Auszug, vereinfacht)
Piloten, die UAS der Klasse C2 (250 g – 4 kg) in der Unterkategorie A2 betreiben möchten, benötigen ein A2-Fernpiloten-Zeugnis. Dieses ist beim LBA abzulegen.

### EU-Durchführungsverordnung 2019/947 — Anhang UAS.OPEN.030
Betrieb in der Unterkategorie A2 setzt voraus:
- Gültiges A2-Fernpiloten-Zeugnis (ausgestellt durch nationale Luftfahrtbehörde)
- Bescheinigung über praktische Kompetenz (bei zugelassenem Anbieter)
- Registrierung des Betreibers (bei nationaler Behörde)

### Praktischer Nachweis
Zusätzlich zum Theorie-Zeugnis des LBA ist eine Bescheinigung über praktische Kompetenz erforderlich. GDDC kann als zugelassener Anbieter diesen Praxis-Nachweis ausstellen — **dies ist separat vom LBA-Zeugnis**.

---

## Hinweistext (verbindlich für alle Prüfungs-Views)

Folgender Hinweis muss auf jeder Prüfungs- und Test-View im LMS sichtbar sein:

> "Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die eigentliche behördliche A2-Prüfung erfolgt ausschließlich über das Tool des Luftfahrt-Bundesamtes (LBA). Trainings BW ersetzt die LBA-Prüfung nicht."

**Implementiert auf folgenden Views:**
- `lms/zwischentest.html` — Alert-Box oben, blau, dauerhaft sichtbar
- `lms/abschlusstest.html` — Alert-Box oben, blau, dauerhaft sichtbar
- `lms/pruefungstrainer.html` — Alert-Box vor dem Trainer
- `lms/zertifikate.html` — Disclaimer in der Zertifikats-Ansicht
- `lms/a2-pruefung-lba-hinweis.html` — Eigenständige Erklärungsseite

---

## Kommunikation an Teilnehmer

Teilnehmer werden an folgenden Stellen aktiv auf die LBA-Prüfung hingewiesen:

1. **Onboarding:** Beim ersten Login wird die Abgrenzung erläutert
2. **A2-Kurs-Einleitung:** Erste Lerneinheit erklärt explizit die LBA-Pflicht
3. **Prüfungs-Views:** Dauerhafter Hinweis-Banner (`.bw-alert-lba`)
4. **Zertifikats-Ansicht:** Disclaimer direkt am Zertifikat
5. **Dedizierte Seite:** `lms/a2-pruefung-lba-hinweis.html` mit FAQ, Checkliste, Rechtsgrundlage

---

## Vorbereitungs-Checkliste für Teilnehmer (auch auf a2-pruefung-lba-hinweis.html)

- [x] STS-01 Theorie absolviert
- [x] A2 Kompakt-Kurs abgeschlossen
- [ ] Prüfungstrainer STS absolviert (≥3 Sessions, ≥80 % Quote)
- [ ] Registrierung beim LBA (uas-registration.de)
- [ ] Online-Prüfung beim LBA gebucht
- [ ] Praktischer Nachweis bei zugelassenem Anbieter

---

## FAQ Abgrenzung (implementiert in lms/a2-pruefung-lba-hinweis.html)

**F: Kann ich das A2-Zeugnis direkt über diese Plattform erwerben?**  
A: Nein. Das A2-Fernpiloten-Zeugnis ist ein behördliches Dokument, das ausschließlich durch das LBA vergeben wird.

**F: Was kostet die A2-Prüfung beim LBA?**  
A: Stand 2024 ca. 25 € für die Online-Prüfung. Aktuelle Preise beim LBA prüfen.

**F: Wie lange ist das A2-Zeugnis gültig?**  
A: 5 Jahre ab Ausstellungsdatum.

**F: Benötige ich das A2-Zeugnis für STS-01/02-Betrieb?**  
A: Nein. STS-01 und STS-02 erfordern kein A2-Zeugnis. Das A2-Zeugnis ist nur für C2-UAS-Betrieb in Unterkategorie A2 erforderlich.

**F: Wird das Trainings-BW-Zertifikat vom LBA anerkannt?**  
A: Nein. Es ist ein internes Trainings-Dokument, kein behördlicher Nachweis.

---

*Abgrenzung LBA A2 | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
