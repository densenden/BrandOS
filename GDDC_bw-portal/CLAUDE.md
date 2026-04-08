# CLAUDE.md — GDDC Trainings BW Portal

Projektleitfaden für Claude Code. Dieses Dokument ist die einzige Quelle der Wahrheit für alles, was in diesem Repo gebaut wird. Vor jeder Aktion lesen.

---

## 1. Projektkontext

**Kunde:** Bundesamt für Ausrüstung, Informationstechnik und Nutzung der Bundeswehr (BAIUDBw)
**Ausschreibung:** 6003003515 / 1/BIUD/W0523 — "Basisausbildung an marktverfügbaren Kleindrohnen"
**Volumen:** ~18,5 Mio € Rahmenvertrag, 4 Jahre Laufzeit
**Bieter:** German Dynamic Drone Center (GDDC)
**Rolle dieses Repos:** Mock-up + Konzept-Dokumentation für zwei Ausschlusskriterien der Eignungsprüfung:
- **A 1.1.1.7** — Informationsportal (Anlage D zur LB)
- **A 1.1.1.9** — LMS / E-Learning-Beispiel
- Zusatz: **A 1.1.1.10** — Schulungsunterlagen & Dozentenhandbuch (referenziert, nicht gebaut)

**Domain (Ziel):** `bw-portal.gddc-sh.de`
**Projektname:** Trainings BW
**Hosting-Narrativ:** vollständig durch GDDC in Deutschland betrieben, DSGVO-konform, VS-NfD-geeignet.

**WICHTIG — Scope:** Dieses Repo liefert eine klickbare HTML-Demo + Konzept-Markdown-Dokumente, die als Anlagen zur Eignungsprüfung PDF-konvertiert eingereicht werden. Kein Backend, kein echtes Hosting, keine echten Daten. Alle Inhalte sind Dummy, basierend auf Material aus `/Users/densen/Dropbox/GDDC/08_Ausbildung`.

---

## 2. Ordnerstruktur (Soll)

```
GDDC_bw-portal/
├── CLAUDE.md                       # dieses Dokument
├── README.md                       # Kurzbeschreibung
├── index.html                      # Landing / Navigation Demo
├── portal/                         # Informationsportal-Mock-ups
│   ├── login.html
│   ├── dashboard.html
│   ├── dozenten-liste.html
│   ├── dozenten-detail.html
│   ├── dozenten-upload.html
│   ├── feinkonzepte-kanban.html
│   ├── feinkonzept-detail.html
│   ├── seminarunterlagen.html
│   ├── dozentenhandbuch.html
│   ├── mail-center.html
│   ├── audit-log.html
│   ├── rollen-rechte.html
│   ├── einstellungen-dsgvo.html
│   └── public-landing.html
├── lms/                            # LMS-Mock-ups
│   ├── login.html
│   ├── teilnehmer-dashboard.html
│   ├── kurskatalog.html
│   ├── kurs-ansicht.html
│   ├── lerneinheit-player.html
│   ├── interaktive-uebung.html
│   ├── pruefungstrainer.html       # bindet STS-Pruefungstrainer-V2.html ein
│   ├── zwischentest.html
│   ├── abschlusstest.html
│   ├── mein-fortschritt.html
│   ├── zertifikate.html
│   ├── dozent-gruppen.html
│   ├── kursadmin-baukasten.html
│   ├── supervisor-kpi.html
│   ├── dsgvo-center.html
│   └── a2-pruefung-lba-hinweis.html
├── shared/
│   ├── gddc-tokens.css             # Kopie aus sen_dev--GDDC, Light-Theme aktiv
│   ├── bw-theme.css                # Override: Akzent #1F4FBF, reduzierte Effekte
│   ├── layout.css                  # Portal-Shell (Sidebar, Topbar, Content)
│   ├── components.css              # Buttons, Tabellen, Cards, Badges
│   ├── icons/                      # SVG Icons
│   ├── logos/                      # GDDC-Logo + Bw-neutrales Platzhalter-Wappen
│   └── fonts/                      # ABC Schengen Variable + Mono (aus sen_dev--GDDC)
├── assets/
│   ├── dummy-dozenten.json         # Dummy-Daten
│   ├── dummy-feinkonzepte.json
│   ├── dummy-kurse.json
│   ├── screenshots/                # gerenderte PNGs für PDF-Anlagen
│   └── mails/                      # Mail-Template-Previews (HTML)
├── docs/
│   ├── Anlage_A1.1.1.7_Informationsportal.md
│   ├── Anlage_A1.1.1.9_LMS.md
│   ├── Anlage_A1.1.1.10_Schulungsunterlagen.md
│   ├── mail-matrix.md
│   ├── rollen-matrix.md
│   ├── dsgvo-konzept.md
│   └── abgrenzung-lba-a2.md
└── vendor/
    └── STS-Pruefungstrainer-V2.html  # Kopie aus 08_Ausbildung, leicht angepasst
```

---

## 3. Design System

**Basis:** GDDC Design System aus `/Users/densen/Dropbox/sen_dev/GDDC` (Datei `/Users/densen/Dropbox/sen_dev/GDDC/gddc-design-export (14).json`). Nutzung passender Icons. Klare positionierung des logos /Users/densen/Dropbox/sen_dev/GDDC/logos/Schengen_C.svg an verschiedener stelle. Content Structure · Filesystem design aus manual uebernehmen, 

**Light Theme ist verbindlich.** Grund: Behörden-Kontext, Druckfreundlichkeit, seriöser Eindruck. Dark Theme wird nicht ausgeliefert.

### 3.1 Farben (Override in `bw-theme.css`)

```css
:root {
  /* Override gegenüber gddc-tokens.css */
  --bw-accent:        #1F4FBF;   /* Primary Akzent — vom Kunden bestätigt */
  --bw-accent-hover:  #1A43A3;
  --bw-accent-soft:   #E7EEFB;   /* sanfter Hintergrund für aktive States */

  --bw-bg:            #FFFFFF;
  --bw-surface:       #F7F8FA;
  --bw-surface-2:     #EEF0F4;
  --bw-border:        #D9DDE3;
  --bw-text:          #111318;
  --bw-text-muted:    #5C6370;

  --bw-success:       #1F8A47;
  --bw-warning:       #B26A00;
  --bw-danger:        #B42318;

  /* Status-Farben für Feinkonzept-Workflow */
  --status-neu:       #1F4FBF;
  --status-geaendert: #B26A00;
  --status-geprueft:  #6A3FBF;
  --status-freigabe:  #1F8A47;
}
```

### 3.2 Typografie

- **Headline/Body:** `ABC Schengen Variable` (100–600 Weight, 50–200 % Stretch) wie in json definiert
- **Mono/Tech-Detail:** `ABC Schengen Mono Variable`
- H1 58/550, H2 36/562, H3 24/653 uppercase, Body 20/400, Mono 14/400
- **WICHTIG:** Behörden-Kontext → Schriftgrößen minimal reduziert (H1 44, Body 17) für Druck- und PDF-Ausgabe. In `bw-theme.css` als Override.

### 3.3 Reduzierte Effekte

- **Kein Glassmorphism**, kein Blur, keine animierten Gradients. Klarer, flacher Look.
- **Card-Radius:** 16px (statt 24px). Seriöser.
- **Schatten:** maximal ein dezentes `0 1px 2px rgba(0,0,0,.06), 0 2px 8px rgba(0,0,0,.04)`.
- **Animationen:** nur subtile Hover-States (150ms), keine Entry-Animations.

### 3.4 Iconographie
Phsophor vorauswahl /Users/densen/Dropbox/sen_dev/GDDC/icons
SVG-Strich-Icons (1.5 px Stroke), Farbe erbt von Parent. Keine Emoji, keine gefüllten Icons außer Status-Badges.

### 3.5 Layout-Shell

- **Topbar:** 64 px, Logo links (GDDC), Projektname "Trainings BW", rechts User-Menü + Mail-Glocke + Rollen-Switch (Demo).
- **Sidebar:** 256 px, kollabierbar auf 64 px, Menüeinträge mit Icon + Label, aktiver Zustand mit `--bw-accent-soft`-Hintergrund und linkem 3-px-Balken in `--bw-accent`.
- **Content:** max-width 1440, Padding 32, Section-Gap 48.
- **Footer:** Impressum · Datenschutz · AGB · VS-NfD-Hinweis · Versionsnummer · Serverstandort DE.

### 3.6 Branding

- GDDC-Logo oben links.
- Kein echtes Bundeswehr-Wappen verwenden (markenrechtlich). Stattdessen neutraler Platzhalter "Kunde" oder "Auftraggeber Bw" als Text.
- Farbe `#1F4FBF` ist das Bindeglied, visuell kompatibel mit Bw-Blau, aber eigenständig.

---

## 4. Inhaltliche Anforderungen

### 4.1 Informationsportal — Muss-Features (Anlage D zur LB)

1. **Dozentenliste**: CRUD, Qualifikations-Upload (PDF), Ablaufdaten, LufABw/LBA/STS-Kennzeichnung, Mail-Trigger bei jeder Änderung.
2. **Feinkonzepte**: 4-Status-Workflow **Neu → Geändert → Geprüft → Freigabe**, Versionshistorie, Kommentare, automatischer Mailversand je Statuswechsel.
3. **Dozentenhandbuch**: Upload, Versionierung, Gültigkeit, Verteilung an Dozentenrolle.
4. **Seminarunterlagen**: Upload pro Kurs/STS-Kategorie, Mail bei Neu/Update, Download-Log.
5. **Betrieb beim AN** die gesamte Vertragslaufzeit.

### 4.2 Portal Plus-Features (USP über Soll hinaus)

- Self-Service Rollen-Admin durch Bw-Projektleitung
- Individualisierung pro Bw-Organisationsbereich
- DSGVO-Dashboard mit Löschfristen, Art. 15/20-Export
- Mehrstufige Freigabe (4-Augen) optional
- SHA-256-Signatur je Upload
- Mail-Präferenzen (sofort / digest / aus) pro User
- Volltext-Suche
- Exporte (CSV/PDF/Compliance-Report)
- Read-only REST-API (vorbereitet)
- SSO/SAML/OIDC vorbereitet
- BITV 2.0
- ISO 27001 RZ, Serverstandort DE
- **VS-NfD-vorbereitet** (als "geeignet", nicht "zertifiziert" formulieren — wichtig!)

### 4.3 LMS — Muss-Features (Anlage 7)

- E-Learning STS-01, STS-02, A2, C0–C4
- Lernfortschritt pro Teilnehmer
- Zwischentests + Abschlusstests (ohne die LBA-A2-Prüfung zu ersetzen)
- Kursverwaltung, Einschreibung, Teilnahme-Zertifikat

### 4.4 LMS Plus-Features

- Selbst betriebene Plattform in DE
- DSGVO-konform
- Rollen: Teilnehmer, Dozent, Kursadmin, Auditor, Bw-Supervisor, Admin
- Lernfortschritts-Monitoring (auch anonymisiert für Supervisor)
- **Interaktive Übungen zwischen Tests** (Hotspot, Drag&Drop, Szenario-Simulator)
- **Integration bestehender STS-Prüfungstrainer V2** (`vendor/STS-Pruefungstrainer-V2.html`) — bestehendes Asset, beweist Reifegrad
- Adaptive Lernpfade
- Offline-Lernpaket (SCORM-ready)
- BITV 2.0, Mehrsprachigkeit vorbereitet, mobile-responsive
- **Klare Abgrenzung zur LBA-A2-Prüfung** (eigene View + Hinweistext überall, wo Tests auftauchen)

### 4.5 Abgrenzung zur LBA-A2-Prüfung (KRITISCH)

Immer wenn in der Demo ein Abschlusstest oder A2-Thema auftaucht, muss sichtbar der Hinweis stehen:

> "Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die eigentliche behördliche Prüfung erfolgt weiterhin über das Tool des Luftfahrt-Bundesamtes (LBA). Diese Plattform ersetzt die LBA-Prüfung nicht."

Eigene View dafür: `lms/a2-pruefung-lba-hinweis.html`.

---

## 5. Nutzerrollen

### 5.1 Portal

| Rolle | Beschreibung | Rechte |
|---|---|---|
| Administrator (AN) | GDDC-Betrieb | alles |
| Projektleitung GDDC | inhaltliche Pflege | CRUD Inhalte, Feinkonzepte einreichen |
| Dozent | Lehrkraft | eigene Quali + Seminarunterlagen |
| Auftraggeber Bw (Prüfer) | Bw-Seite | Lesen, Prüfen, Freigeben |
| Auftraggeber Bw (Beobachter) | Bw-Seite | nur Lesen |
| Revisor / Auditor | Bw/Extern | Lesen + Log-Zugriff |

### 5.2 LMS

| Rolle | Rechte |
|---|---|
| Teilnehmer | Kurse, Tests, eigenes Zertifikat |
| Dozent | eigene Gruppen, Fortschritt, Feedback |
| Kursadmin (GDDC) | Kurserstellung, Medien-Pool |
| Bw-Supervisor | aggregierte KPIs, anonymisiert |
| Auditor | Prüfsicht, Logs |
| Admin (AN) | Betrieb |

---

## 6. Mail-Matrix (Pflicht aus Anlage D)

| Event | Auslöser | Empfänger | Betreff-Template |
|---|---|---|---|
| Neuer Dozent angelegt | Admin/PL | BAIUDBw | `[Trainings BW] Neuer Dozent: {Name}` |
| Dozent geändert | Admin/PL/Dozent | BAIUDBw | `[Trainings BW] Dozent geändert: {Name}` |
| Qualifikationsnachweis hochgeladen | beliebig | BAIUDBw + Dozent | `[Trainings BW] Neuer Nachweis: {Dokument}` |
| Zertifikat läuft ab (90/60/30 d) | Cron | PL + Dozent | `[Trainings BW] Zertifikat läuft ab: {Name}/{Datum}` |
| Feinkonzept "Neu" | PL | Prüfer Bw | `[Trainings BW] Neues Feinkonzept: {Titel}` |
| Feinkonzept "Geändert" | PL | Prüfer Bw | `[Trainings BW] Feinkonzept geändert: {Titel} v{n}` |
| Feinkonzept "Geprüft" | Prüfer Bw | PL GDDC | `[Trainings BW] Feinkonzept geprüft: {Titel}` |
| Feinkonzept "Freigabe" | Prüfer Bw | alle Stakeholder | `[Trainings BW] Feinkonzept freigegeben: {Titel}` |
| Dozentenhandbuch neue Version | PL | alle Dozenten + BAIUDBw | `[Trainings BW] Dozentenhandbuch v{n}` |
| Seminarunterlage neu/geändert | PL | BAIUDBw + Dozenten Kurs | `[Trainings BW] Unterlage: {Kurs}/{Dokument}` |
| Rollenänderung | Admin | User + Admin-Log | `[Trainings BW] Zugriffsrechte geändert` |
| Login-Anomalie | System | Admin | `[Trainings BW] Sicherheitshinweis Login` |

Alle Mails:
- Deep-Link ins Portal
- DSGVO-Footer (Verantwortlicher, Datenschutzkontakt, Widerruf)
- Pflicht-Mails (Feinkonzept-Workflow, Sicherheit) ohne Opt-out
- Nicht-kritische Mails mit Präferenz "sofort / digest / aus"

Vorschau jeder Mail als HTML in `assets/mails/`.

---

## 7. Views / Screens (Build-Reihenfolge)

### Phase 1 — Shell & System (zuerst)

1. `shared/gddc-tokens.css` + `shared/bw-theme.css` + `shared/layout.css` + `shared/components.css`
2. `index.html` — Demo-Hub mit Links zu Portal + LMS + Dokumenten
3. Portal- und LMS-Login
4. Portal- und LMS-Dashboard

### Phase 2 — Portal Core

5. Dozentenliste + Detail + Upload-Dialog
6. Feinkonzepte-Kanban + Detail
7. Seminarunterlagen-Bibliothek
8. Dozentenhandbuch

### Phase 3 — Portal Admin & Compliance

9. Mail-Center
10. Audit-Log
11. Rollen-/Rechteverwaltung
12. Einstellungen / DSGVO
13. Public Landing

### Phase 4 — LMS Core

14. Kurskatalog + Kursansicht + Lerneinheit-Player
15. Interaktive Übung + Prüfungstrainer-Embed
16. Zwischentest + Abschlusstest (mit LBA-Hinweis)
17. Mein Fortschritt + Zertifikate

### Phase 5 — LMS Admin & Governance

18. Dozent-Gruppen
19. Kursadmin-Baukasten
20. Supervisor-KPI-Board
21. DSGVO-Center
22. A2-Prüfung-LBA-Hinweisseite

### Phase 6 — Dokumentation

23. `docs/Anlage_A1.1.1.7_Informationsportal.md`
24. `docs/Anlage_A1.1.1.9_LMS.md`
25. `docs/Anlage_A1.1.1.10_Schulungsunterlagen.md`
26. `docs/mail-matrix.md`, `rollen-matrix.md`, `dsgvo-konzept.md`, `abgrenzung-lba-a2.md`
27. Screenshots rendern (Puppeteer oder Headless Chrome) und in `assets/screenshots/` ablegen
28. Anlagen als PDF aus den Markdown-Dokumenten erzeugen (über `pdf`-Skill)

---

## 8. Beschreibungstext-Schema (für jede View)

Jede View braucht einen Copy-Block, der in die Einreichungs-Anlage kopiert wird. Schema:

```
## {Titel der View}

**Zweck:** 1 Satz — wofür ist der Screen da.
**Anforderung:** Referenz auf Anlage D bzw. Anlage 7 (falls Muss), sonst "Plus-Feature".
**Rollen:** welche Rollen sehen was.
**Kernfunktionen:** 3–5 Stichpunkte.
**DSGVO/Sicherheit:** 1 Satz.
**Mail-Trigger:** welche Events feuern von hier (falls relevant).
**Plus-Features auf diesem Screen:** USPs kurz genannt.
```

Diese Blöcke landen direkt in der PDF-Anlage neben dem Screenshot.

---

## 9. Dummy-Inhalte (aus `08_Ausbildung`)

Quelle: `/Users/densen/Dropbox/GDDC/08_Ausbildung`. PDF-Passwort: `GDDC2024`.

- **STS Schulung Teil 1–5.pdf** → Kurs "STS-01/02 Theorie"
- **A2_STS_Lernzusammenfassung.docx** → Kurs "A2 Kompakt"
- **Präsentation STS Praxis Überarbeitung.pdf** → Modul Praxis
- **STS-Pruefungstrainer-V2.html** → `vendor/`, eingebettet in `lms/pruefungstrainer.html`
  - Inhaltlich 1:1 übernehmen (ist der eigentliche USP: läuft bereits)
  - Wrapper-Styles anpassen, damit Look zum Trainings-BW-Theme passt (Light, `#1F4FBF`, ABC Schengen)
- **sicherer-sichtflug 7.pdf, UAS-Checkliste, IM-SAFE, Safety Policy, sts_spickzettel** → Kurs-Downloads

Dummy-JSON-Dateien für Demo-Daten (Dozenten-Namen erfunden, keine echten Personen):

```
assets/dummy-dozenten.json
assets/dummy-feinkonzepte.json
assets/dummy-kurse.json
```

---

## 10. DSGVO / Sicherheit (Formulierungen für Anlagen)

- **Verantwortlicher:** GDDC GmbH
- **Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung), Art. 6 Abs. 1 lit. c (rechtliche Verpflichtung aus LuftVO)
- **Auftragsverarbeitung:** AV-Vertrag nach Art. 28 DSGVO
- **TOMs:** nach Art. 32 DSGVO dokumentiert, jährliches Pen-Testing
- **Betroffenenrechte:** Art. 15, 16, 17, 18, 20, 21 — Self-Service im DSGVO-Center
- **Löschkonzept:** Benutzerkonten 12 Monate nach Vertragsende, Audit-Logs 10 Jahre (Aufbewahrungspflicht), Qualifikationsnachweise solange gültig + Vertragslaufzeit
- **Serverstandort:** Deutschland, ISO 27001-Rechenzentrum
- **Verschlüsselung:** TLS 1.3 Transport, AES-256 at rest, 2FA für alle Rollen außer Teilnehmer (optional)
- **VS-NfD:** Perimeter **geeignet** (nicht zertifiziert — Wording wichtig), IT-Sicherheitskonzept liegt vor

---

## 11. Abgrenzung LBA-A2-Prüfung

**Regel:** In jeder Test-/Prüfungs-View muss ein sichtbarer Hinweis stehen:

> "Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die eigentliche behördliche A2-Prüfung erfolgt ausschließlich über das Tool des Luftfahrt-Bundesamtes (LBA). Trainings BW ersetzt die LBA-Prüfung nicht."

Plus eigene View `lms/a2-pruefung-lba-hinweis.html` mit:
- Erklärung der rechtlichen Grundlage
- Link-Platzhalter zum LBA-Tool
- Vorbereitungs-Checkliste
- FAQ zur Abgrenzung

---

## 12. Tech-Stack

**Bewusst minimal, weil Mock-up:**

- Pure HTML + CSS + Vanilla JS (kein Framework-Overhead für Screenshots)
- Ein gemeinsames `shared/layout.css` + `bw-theme.css` + `components.css`
- Kleine JS-Module für interaktive Elemente (Kanban-Drag, Filter, Player-Controls)
- Keine externen Fonts von CDN — lokale ABC-Schengen-Dateien aus `sen_dev--GDDC/fonts/`
- Keine Analytics, keine Tracker, kein externes CSS
- Alles funktioniert auch offline (wichtig für Einreichung)

**Kein Build-Tool.** Direkte HTML-Dateien, per Doppelklick öffenbar. Falls später Build nötig: Vite, aber erst nach Abnahme.

---

## 13. Regeln für Claude Code in diesem Repo

1. **Lies dieses CLAUDE.md komplett, bevor du Dateien erstellst oder änderst.**
2. **Light Theme only.** Keine Dark-Theme-Varianten, keine `prefers-color-scheme`-Switcher.
3. **Akzent ist `#1F4FBF`.** Nicht das Dark-Theme-Cyan `#63C8FF` verwenden.
4. **Keine Glassmorphism/Blur-Effekte.** Behörde, nicht Startup.
5. **Echte Bw-Marken nicht verwenden.** Kein Bundeswehr-Wappen, kein Eisernes Kreuz. Neutrale Platzhalter.
6. **Keine echten Personendaten.** Dummy-Namen wie "Max Beispiel", "Anna Musterfrau".
7. **Deutsche Sprache überall.** Inkl. Datumsformat `TT.MM.JJJJ`, 24-h-Zeit, Komma als Dezimaltrenner.
8. **Jede View bekommt einen Beschreibungstext** nach Schema aus Abschnitt 8, entweder als HTML-Kommentar im File oder in `docs/`.
9. **Mail-Templates liegen in `assets/mails/`** als HTML, mit Deep-Links und DSGVO-Footer.
10. **Fonts lokal** aus `shared/fonts/`, nie von Google Fonts oder CDN.
11. **Screenshots aller Views** am Ende in `assets/screenshots/` ablegen (1440×900, Retina optional).
12. **Abgrenzung zur LBA-A2-Prüfung** muss auf jeder Prüfungs-View sichtbar sein (siehe §11).
13. **VS-NfD-Formulierung:** immer "geeignet" / "vorbereitet", niemals "zertifiziert".
14. **Barrierefreiheit:** korrekte Semantik (`<nav>`, `<main>`, `<header>`), `alt`-Attribute, Kontrast ≥ 4.5:1, keine reinen Farbsignale.
15. **Responsive:** funktioniert auf 1280+ Desktop, Mobile ist nice-to-have.
16. **Keine externen Abhängigkeiten ohne Notiz hier.** Wenn doch nötig, Begründung in diesem File unter §16 "Entscheidungen" ergänzen.
17. **Nach jeder abgeschlossenen Phase (siehe §7):** Status in `docs/STATUS.md` aktualisieren.

---

## 14. Quellen & Referenzdateien

- Ausschreibungs-PDFs (temporär verfügbar in Session-Uploads):
  - `Leistungsverzeichnis.pdf`
  - `W0523_17_2. Hinweisblatt.pdf`
  - `Fragebogen zur Eignungspruefung.pdf`
  - `W0523_04d_Forderungen zum Onlineportal-Anhang D zur LB.pdf`
- Design-Tokens: `/Users/densen/Dropbox/sen_dev/GDDC/gddc-tokens.css`
- Fonts: `/Users/densen/Dropbox/sen_dev/GDDC/fonts/`
- Bestehender Prüfungstrainer: `/Users/densen/Dropbox/GDDC/08_Ausbildung/STS-Pruefungstrainer-V2.html`
- Schulungsmaterialien: `/Users/densen/Dropbox/GDDC/08_Ausbildung/` (PDF-Code `GDDC2024`)

---

## 15. Deliverables für die Einreichung

Am Ende des Projekts liegen vor:

1. **Klickbare HTML-Demo** unter `index.html` (lokal lauffähig)
2. **3 PDF-Anlagen:**
   - `Anlage_A1.1.1.7_Informationsportal.pdf` (Konzept + Screenshots + Mail-Matrix)
   - `Anlage_A1.1.1.9_LMS.pdf` (Konzept + Screenshots + Rollen + Abgrenzung LBA)
   - `Anlage_A1.1.1.10_Schulungsunterlagen.pdf` (Konzept + Verzeichnis + Dozentenhandbuch-Dummy)
3. **Screenshot-Set** aller Views in `assets/screenshots/`
4. **Mail-Template-Previews** in `assets/mails/`
5. **STATUS.md** mit Build-Stand
6. **Diese CLAUDE.md** als Projektgedächtnis

---

## 16. Entscheidungen (Log)

| Datum | Entscheidung | Begründung |
|---|---|---|
| 2026-04-08 | Light Theme verbindlich | Behörden-Kontext, Druckfreundlichkeit |
| 2026-04-08 | Akzentfarbe `#1F4FBF` | Kundenvorgabe Denis |
| 2026-04-08 | Projektname "Trainings BW" | Kundenvorgabe Denis |
| 2026-04-08 | STS-Prüfungstrainer V2 1:1 einbetten | bestehendes Asset, Reifegrad-Beweis; nur Wrapper-Design anpassen |
| 2026-04-08 | VS-NfD-Hinweis einbauen | Kundenfreigabe; Wording "geeignet"/"vorbereitet", nicht "zertifiziert" |
| 2026-04-08 | Domain `bw-portal.gddc-sh.de` | Kundenvorgabe Denis |
| 2026-04-08 | Kein Framework, pure HTML/CSS/JS | Mock-up-Scope, PDF-Screenshot-freundlich, offline-fähig |
| 2026-04-08 | Kein Bw-Wappen | Markenrechtlich sauber, neutraler Platzhalter |

---

## 17. Offene Punkte / TODO für Denis

- [ ] Horst-Seite (A 1.1.1.1–1.1.1.6, 1.1.1.8) separat, nicht Teil dieses Repos
- [ ] Finales Impressum/Datenschutzerklärung-Text (Platzhalter reicht für Einreichung)
- [ ] Bestätigung, ob Screenshots mit echtem GDDC-Logo (ja, nehme ich an) oder neutralem Logo
- [ ] Review der Mail-Templates vor PDF-Generierung
- [ ] Review der Beschreibungstexte vor PDF-Generierung

---

**Ende CLAUDE.md.** Bei jedem neuen Claude-Run zuerst dieses Dokument lesen, dann STATUS.md checken, dann an der nächsten offenen Phase weiterarbeiten.
