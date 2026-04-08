# Anlage A 1.1.1.9 — LMS / E-Learning-Beispiel
## Konzeptnachweis: German Dynamic Drone Center GmbH

**Ausschreibung:** BAIUDBw 6003003515 / 1/BIUD/W0523  
**Anforderung:** Kriterium A 1.1.1.9 — LMS / E-Learning-Beispiel  
**Bieter:** German Dynamic Drone Center GmbH (GDDC), Kiel  
**Nachweis:** Klickbare HTML-Demo + dieses Konzeptdokument  
**Demo-URL (lokal):** `lms/teilnehmer-dashboard.html`  
**Stand:** April 2026

---

## 1. Systemübersicht

Das LMS **Trainings BW** ist eine vollständig durch GDDC betriebene Lernplattform für die theoretische und praktische Drohnen-Ausbildung nach EU-DVO 2019/947 und LuftVO. Es deckt alle in Anlage 7 zur Leistungsbeschreibung geforderten E-Learning-Funktionen ab und geht in mehreren Punkten über die Mindestanforderungen hinaus.

**Kritische Abgrenzung (§ 11 CLAUDE.md):**
> Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die eigentliche behördliche A2-Prüfung erfolgt ausschließlich über das Tool des Luftfahrt-Bundesamtes (LBA). Trainings BW ersetzt die LBA-Prüfung nicht.

Diese Abgrenzung ist auf jeder Test-/Prüfungs-View des LMS sichtbar verankert und wird auf der dedizierten Seite `lms/a2-pruefung-lba-hinweis.html` rechtlich ausführlich erläutert.

---

## 2. Kursprogramm

| Kurs-ID | Bezeichnung | Kategorie | Pflicht | Dauer | Voraussetzung |
|---|---|---|:---:|---|---|
| STS-01 | STS-01 Theorie | STS | Ja | 8 UE | — |
| STS-01P | STS-01 Praxis | STS | Ja | 4 UE | STS-01 |
| STS-02 | STS-02 Theorie | STS | Nein | 6 UE | STS-01 |
| A2 | A2 Kompakt (Vorbereitung) | A2 | Nein | 5 UE | STS-01 |
| C0–C4 | C0–C4 Regulatorik | Regulatorik | Ja | 2 UE | — |

**Hinweis A2-Kurs:** Der Kurs "A2 Kompakt" bereitet auf die LBA-Prüfung vor und stellt ein internes Trainings-Zertifikat aus. Dieses Zertifikat ist **kein** offizielles A2-Fernpiloten-Zeugnis des LBA. Die Prüfungspflicht beim LBA bleibt bestehen (§ 21d LuftVO, EU-DVO 2019/947 Anhang UAS.OPEN.030).

---

## 3. Anforderungsabdeckung

### 3.1 E-Learning-Kurse (Muss-Anforderung Anlage 7)

**Inhalte (aus `08_Ausbildung`-Material):**
- STS-01/02: Luftrecht, Luftraum, Meteorologie, UAS-Systeme, Betriebsverfahren, Notfallmanagement
- A2: A2-Regulatorik, C2-Klassen, reduzierte Abstände (Slow Mode), LBA-Prüfungspflicht
- C0–C4: EU-Geräteklassen, CE-Kennzeichnung, Einsatzbeschränkungen

**Medientypen je Lerneinheit:**
- Text mit strukturierten Abschnitten
- Video (Platzhalter; Produktionsvideos separat)
- Interaktive Übungen (Hotspot, Drag & Drop, Szenario-Simulator)
- Zwischentests und Abschlusstests

**Zertifizierung:**
- Internes Trainings-Zertifikat nach Kursabschluss (≥75 % Abschlusstest)
- Enthält: Name, Kursbezeichnung, Datum, GDDC-Signatur, SHA-256
- Weitergabe an Auftraggeber Bw auf Basis Art. 6 Abs. 1 lit. b DSGVO

---

### 3.2 STS-Prüfungstrainer (Muss-Feature, Reifegrad-Beweis)

**`lms/pruefungstrainer.html`** bindet den bestehenden GDDC-eigenen STS-Prüfungstrainer V2 (`vendor/STS-Pruefungstrainer-V2.html`) ein. Dieses Asset existiert bereits im produktiven Einsatz und belegt den Reifegrad der GDDC-Ausbildungsinfrastruktur.

- Originale Prüfungslogik 1:1 übernommen
- Wrapper an Trainings-BW-Theme angepasst (Light-Mode, Akzentfarbe `#1F4FBF`, ABC Schengen)
- LBA-Abgrenzungshinweis über dem Trainer verpflichtend eingeblendet
- Statistik-Anzeige (Richtig/Falsch/Quote) im Trainings-BW-Shell

---

### 3.3 Lernfortschritt-Monitoring

**Teilnehmer-Sicht (`lms/mein-fortschritt.html`):**
- Kurse mit Fortschrittsbalken (%)
- Abgeschlossene Lerneinheiten
- Test-Ergebnisse mit Bestanden/Nicht-bestanden-Status
- Aktivitäts-Timeline

**Dozenten-Sicht (`lms/dozent-gruppen.html`):**
- Gruppen-Übersicht mit aggregiertem Fortschritt
- Teilnehmer-Tabelle: Name, Fortschritt, Letzter Test, Ergebnis, Zertifikat-Status

**Supervisor-Sicht — Bw (`lms/supervisor-kpi.html`):**
- Aggregierte, anonymisierte KPIs (mind. 5 Teilnehmer je Gruppe — DSGVO Art. 89)
- Abschlussquoten je Kurs
- Testscore-Verteilung
- Durchschnittliche Lernzeit
- CSV-Export

---

### 3.4 Tests und Prüfungen

**Zwischentest (`lms/zwischentest.html`):**
- 5 Fragen, Multiple-Choice
- Sofortiges Feedback (richtig/falsch + Erklärung)
- Beliebig wiederholbar, keine Sperren
- LBA-Hinweis sichtbar

**Abschlusstest (`lms/abschlusstest.html`):**
- 8 Fragen, Multiple-Choice
- Bestehensgrenze: 75 %
- Bei Bestehen: Direktlink zum Zertifikat
- LBA-Hinweis sichtbar
- Ergebnis wird im Lernfortschritt gespeichert

---

### 3.5 Interaktive Übungen (`lms/interaktive-uebung.html`)

Drei Übungstypen zwischen theoretischen Lerneinheiten:

1. **Hotspot-Bild:** Teilnehmer klickt auf relevante Elemente im UAS/Luftraum-Bild — sofortiges visuelles Feedback
2. **Drag & Drop:** Elemente richtig zuordnen (z. B. UAS-Klassen → Kategorien)
3. **Szenario-Simulator:** Multiple-Choice-Entscheidungsszenarien (Go/No-Go, Notfallverfahren)

Alle Übungen sind vollständig in Vanilla JS implementiert, ohne externe Abhängigkeiten, offline-fähig.

---

## 4. LMS-Rollen

| Rolle | Beschreibung | Zugriff |
|---|---|---|
| Teilnehmer | Drohnen-Ausbildungspersonal (Bw) | Kurse, Tests, eigene Zertifikate, eigener Fortschritt |
| Dozent | GDDC-Ausbildungspersonal | Eigene Gruppen, Teilnehmerfortschritt, Seminarunterlagen |
| Kursadmin | GDDC-Kurspflege | Kurserstellung, Lerneinheiten, Medien-Pool |
| Bw-Supervisor | Bw-Aufsicht | Anonymisierte KPIs, Abschlussquoten, CSV-Export |
| Auditor | Bw/Extern | Prüfsicht, Logs |
| Administrator | GDDC-Betrieb | Alles |

---

## 5. DSGVO-Konzept LMS

- **Lernfortschritt:** Pseudonymisiert gespeichert (ID-Referenz, kein Klarname in Logs)
- **Zertifikate:** Personenbezogen, Aufbewahrung bis Vertragsende + 2 Jahre
- **Testergebnisse:** 6 Monate nach Kursabschluss gelöscht
- **Supervisor-KPIs:** Aggregiert, anonymisiert (mind. 5 Personen je Gruppe), Art. 89 DSGVO
- **Teilnehmerkonten:** 12 Monate nach Vertragsende gelöscht
- **Self-Service:** Art. 15 (Export), Art. 17 (Löschung), Art. 20 (Portabilität) über `lms/dsgvo-center.html`
- **Einwilligungen:** Datenschutzerklärung bei Registrierung, optionale Statistikfreigabe separat

---

## 6. Technische Plus-Features

| Feature | Beschreibung |
|---|---|
| Offline-fähig | Alle Views lokal lauffähig (file://-Protokoll), kein CDN |
| SCORM-bereit | Kursstruktur SCORM 1.2/2004-kompatibel vorbereitet |
| Mobile-responsive | Funktioniert auf 1280+ Desktop, optimiert für Tablet |
| BITV 2.0 | Semantisches HTML, `alt`-Attribute, Kontrast ≥ 4.5:1 |
| Adaptive Lernpfade | Voraussetzungsprüfung (Kurs A als Bedingung für Kurs B) |
| Mehrsprachigkeit | Vorbereitet (i18n-Struktur, DE als Standard) |
| Integration STS-Trainer V2 | Bestehender GDDC-Asset, belegt Reifegrad |

---

## 7. Screens und Beschreibungen

### 7.1 LMS-Login (`lms/login.html`)
Einstieg mit E-Mail + Passwort. Rollenwahl in der Demo. In Produktion: SSO/LDAP möglich.

### 7.2 Teilnehmer-Dashboard (`lms/teilnehmer-dashboard.html`)
Persönliche Übersicht: Meine Kurse (mit Fortschrittsbalken), nächste Lerneinheit, Zertifikat-Status.

### 7.3 Kurskatalog (`lms/kurskatalog.html`)
Alle verfügbaren Kurse mit Einschreiben-Button. Filter nach Kategorie (STS/A2/Regulatorik).

### 7.4 Kursansicht (`lms/kurs-ansicht.html`)
Kurs-Inhaltsverzeichnis mit Status-Icons (abgeschlossen/aktuell/offen). Fortschrittsbalken.

### 7.5 Lerneinheit-Player (`lms/lerneinheit-player.html`)
Zweispaltig: TOC-Navigation (links) + Inhalts-Player (rechts). Navigation vor/zurück, "Als abgeschlossen markieren".

### 7.6 Interaktive Übung (`lms/interaktive-uebung.html`)
Drei Übungstypen mit Feedback (Hotspot, Drag & Drop, Szenario).

### 7.7 Prüfungstrainer (`lms/pruefungstrainer.html`)
STS-Prüfungstrainer V2 im Trainings-BW-Wrapper. LBA-Hinweis verpflichtend.

### 7.8 Zwischentest (`lms/zwischentest.html`)
5 Fragen, sofortiges Feedback, LBA-Hinweis.

### 7.9 Abschlusstest (`lms/abschlusstest.html`)
8 Fragen, 75 %-Grenze, Zertifikat-Link bei Bestehen, LBA-Hinweis.

### 7.10 Mein Fortschritt (`lms/mein-fortschritt.html`)
KPI-Kacheln, SVG-Ringdiagramme, Aktivitäts-Timeline, Testergebnisse.

### 7.11 Zertifikate (`lms/zertifikate.html`)
Ausgestellte Zertifikate mit Vorschau (Vollbild-Modal), Download, LBA-Disclaimer.

### 7.12 Dozent: Gruppen (`lms/dozent-gruppen.html`)
Gruppen-Übersicht (Fortschritt, Teilnehmerzahl), Teilnehmer-Tabelle, Neue-Gruppe-Modal.

### 7.13 Kursadmin-Baukasten (`lms/kursadmin-baukasten.html`)
Kurs-Editor: Metadaten, Lerneinheiten (drag-sortierbar), Medien-Pool.

### 7.14 Supervisor-KPIs (`lms/supervisor-kpi.html`)
Anonymisierte Aggregat-KPIs für Bw-Supervisor. DSGVO-Art.-89-Hinweis, CSV-Export.

### 7.15 DSGVO-Center LMS (`lms/dsgvo-center.html`)
Art. 15/17/20 Self-Service, offene Anfragen, Einwilligungsstatus.

### 7.16 A2-Prüfung LBA-Hinweis (`lms/a2-pruefung-lba-hinweis.html`)
Eigenständige View: Abgrenzung Trainings BW vs. LBA, rechtliche Grundlage (§ 21d LuftVO, EU-DVO 2019/947), Vorbereitungs-Checkliste, FAQ.

---

*Anlage A 1.1.1.9 | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
