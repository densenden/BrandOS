# Build-Status — Trainings BW Portal

**Ausschreibung:** BAIUDBw 6003003515 / 1/BIUD/W0523  
**Bieter:** German Dynamic Drone Center GmbH (GDDC), Kiel  
**Letzter Stand:** 08.04.2026

---

## Phase-Übersicht

| Phase | Beschreibung | Status |
|---|---|---|
| Phase 1 | Shell & Shared System | ✅ Abgeschlossen |
| Phase 2 | Portal Core | ✅ Abgeschlossen |
| Phase 3 | Portal Admin & Compliance | ✅ Abgeschlossen |
| Phase 4 | LMS Core | ✅ Abgeschlossen |
| Phase 5 | LMS Admin & Governance | ✅ Abgeschlossen |
| Phase 6 | Assets & Dokumentation | ✅ Abgeschlossen |

---

## Phase 1 — Shell & Shared System ✅

| Datei | Status | Notiz |
|---|---|---|
| `shared/gddc-tokens.css` | ✅ | CSS-Variablen, Typografie, GDDC-Token-System |
| `shared/bw-theme.css` | ✅ | Behörden-Override: `#1F4FBF`, reduzierte Effekte |
| `shared/layout.css` | ✅ | Topbar, Sidebar, Content-Shell |
| `shared/components.css` | ✅ | Buttons, Cards, Badges, Tabellen, Modals, Formulare |
| `shared/shell.js` | ✅ | Dynamische Shell-Injektion via document.write (file://-kompatibel) |
| `shared/shell-end.js` | ✅ | Schließt Shell-Struktur |
| `shared/nav.js` | ✅ | Active-State-Erkennung, Modal-Management, Sidebar-Toggle |
| `shared/fonts/` | ✅ | ABC Schengen Variable + Mono aus GDDC Design System |
| `shared/logos/` | ✅ | Schengen_C.svg, wordmark-solid.svg, GDDC_adjusted.svg |
| `index.html` | ✅ | Demo-Hub: Portal-Link + LMS-Link + Projektbeschreibung |
| `vendor/STS-Pruefungstrainer-V2.html` | ✅ | 1:1-Kopie, Wrapper angepasst |

---

## Phase 2 — Portal Core ✅

| Datei | Status | Rolle/Demo |
|---|---|---|
| `portal/login.html` | ✅ | Demo-Login mit Rollenwahl |
| `portal/dashboard.html` | ✅ | Admin |
| `portal/dozenten-liste.html` | ✅ | Administrator |
| `portal/dozenten-detail.html` | ✅ | Administrator |
| `portal/dozenten-upload.html` | ✅ | Administrator |
| `portal/feinkonzepte-kanban.html` | ✅ | Projektleitung GDDC |
| `portal/feinkonzept-detail.html` | ✅ | Projektleitung GDDC |
| `portal/seminarunterlagen.html` | ✅ | Projektleitung GDDC |
| `portal/dozentenhandbuch.html` | ✅ | Projektleitung GDDC |

---

## Phase 3 — Portal Admin & Compliance ✅

| Datei | Status | Rolle/Demo |
|---|---|---|
| `portal/mail-center.html` | ✅ | Administrator |
| `portal/audit-log.html` | ✅ | Auditor |
| `portal/rollen-rechte.html` | ✅ | Administrator |
| `portal/einstellungen-dsgvo.html` | ✅ | Administrator |
| `portal/public-landing.html` | ✅ | Öffentlich (kein Login) |

---

## Phase 4 — LMS Core ✅

| Datei | Status | Rolle/Demo |
|---|---|---|
| `lms/login.html` | ✅ | Demo-Login |
| `lms/teilnehmer-dashboard.html` | ✅ | Teilnehmer |
| `lms/kurskatalog.html` | ✅ | Teilnehmer |
| `lms/kurs-ansicht.html` | ✅ | Teilnehmer |
| `lms/lerneinheit-player.html` | ✅ | Teilnehmer |
| `lms/interaktive-uebung.html` | ✅ | Teilnehmer (Hotspot, D&D, Szenario) |
| `lms/pruefungstrainer.html` | ✅ | Teilnehmer (STS-Trainer V2 eingebettet) |
| `lms/zwischentest.html` | ✅ | Teilnehmer (5 Fragen, LBA-Hinweis) |
| `lms/abschlusstest.html` | ✅ | Teilnehmer (8 Fragen, 75 %, LBA-Hinweis) |
| `lms/mein-fortschritt.html` | ✅ | Teilnehmer |
| `lms/zertifikate.html` | ✅ | Teilnehmer (LBA-Disclaimer) |

---

## Phase 5 — LMS Admin & Governance ✅

| Datei | Status | Rolle/Demo |
|---|---|---|
| `lms/dozent-gruppen.html` | ✅ | Dozent |
| `lms/kursadmin-baukasten.html` | ✅ | Kursadmin |
| `lms/supervisor-kpi.html` | ✅ | Bw-Supervisor (anonymisiert) |
| `lms/dsgvo-center.html` | ✅ | Administrator |
| `lms/a2-pruefung-lba-hinweis.html` | ✅ | Teilnehmer (LBA-Abgrenzungsseite) |

---

## Phase 6 — Assets & Dokumentation ✅

### JSON-Dummy-Daten

| Datei | Status | Inhalt |
|---|---|---|
| `assets/dummy-dozenten.json` | ✅ | 6 erfundene Dozenten mit Qualifikationen, Ablaufdaten, Status |
| `assets/dummy-feinkonzepte.json` | ✅ | 5 Feinkonzepte in allen 4 Workflow-Stufen |
| `assets/dummy-kurse.json` | ✅ | STS-01, STS-01P, STS-02, A2, C0–C4 + Semesterplan |

### Mail-Templates

| Datei | Status | Event |
|---|---|---|
| `assets/mails/neuer-dozent.html` | ✅ | Neuer Dozent angelegt |
| `assets/mails/dozent-geaendert.html` | ✅ | Dozent geändert |
| `assets/mails/qualifikationsnachweis-hochgeladen.html` | ✅ | Qualifikationsnachweis hochgeladen |
| `assets/mails/zertifikat-laeuft-ab.html` | ✅ | Zertifikat läuft ab (30/60/90 d) |
| `assets/mails/feinkonzept-neu.html` | ✅ | Feinkonzept Neu |
| `assets/mails/feinkonzept-geaendert.html` | ✅ | Feinkonzept Geändert |
| `assets/mails/feinkonzept-geprueft.html` | ✅ | Feinkonzept Geprüft |
| `assets/mails/feinkonzept-freigabe.html` | ✅ | Feinkonzept Freigabe |
| `assets/mails/dozentenhandbuch-neue-version.html` | ✅ | Dozentenhandbuch neue Version |
| `assets/mails/seminarunterlage-neu.html` | ✅ | Seminarunterlage neu/geändert |
| `assets/mails/rollenaenderung.html` | ✅ | Rollenänderung |
| `assets/mails/login-anomalie.html` | ✅ | Login-Anomalie |

### Dokumentation

| Datei | Status | Inhalt |
|---|---|---|
| `docs/Anlage_A1.1.1.7_Informationsportal.md` | ✅ | Konzeptnachweis Informationsportal |
| `docs/Anlage_A1.1.1.9_LMS.md` | ✅ | Konzeptnachweis LMS/E-Learning |
| `docs/Anlage_A1.1.1.10_Schulungsunterlagen.md` | ✅ | Schulungsunterlagen-Konzept + Dozentenhandbuch-Inhaltsverzeichnis |
| `docs/mail-matrix.md` | ✅ | Mail-Matrix mit allen 14 Events |
| `docs/rollen-matrix.md` | ✅ | Berechtigungsmatrix Portal + LMS |
| `docs/dsgvo-konzept.md` | ✅ | DSGVO-Verarbeitungskonzept, TOMs, Löschfristen |
| `docs/abgrenzung-lba-a2.md` | ✅ | LBA-Abgrenzung, Rechtsgrundlage, FAQ |
| `docs/STATUS.md` | ✅ | Dieses Dokument |

---

## Offene Punkte (für Denis)

- [ ] **Screenshots rendern** (Phase 6, Punkt 27): Alle Views als PNG 1440×900 in `assets/screenshots/` ablegen. Empfehlung: Puppeteer oder Chrome DevTools → "Screenshot" je View.
- [ ] **PDF-Anlagen erzeugen** (Phase 6, Punkt 28): Markdown → PDF via `/pdf`-Skill oder Pandoc. Zieldateien:
  - `Anlage_A1.1.1.7_Informationsportal.pdf`
  - `Anlage_A1.1.1.9_LMS.pdf`
  - `Anlage_A1.1.1.10_Schulungsunterlagen.pdf`
- [ ] **Impressum/Datenschutztext** finalisieren (Platzhalter reichen für Einreichung)
- [ ] **STS-Trainer-Wrapper** prüfen: Öffne `lms/pruefungstrainer.html` und verifiziere, dass der iframe korrekt rendert
- [ ] **Mail-Templates Review** vor PDF-Einreichung
- [ ] **Screenshot-Plan** in `assets/screenshot-plan.md` bereits vorhanden — dort Prioritäten prüfen

---

## Technische Prüfliste (Vor-Einreichung)

- [x] Alle Views öffenbar via `file://` (kein Server nötig)
- [x] Keine externen CDN-Abhängigkeiten
- [x] Fonts lokal in `shared/fonts/`
- [x] Light Theme auf allen Views (`.light-theme` auf `<html>`)
- [x] Akzentfarbe `#1F4FBF` durchgängig (nie `#63C8FF`)
- [x] Kein Glassmorphism, kein Blur
- [x] LBA-Hinweis auf allen Prüfungs-Views
- [x] VS-NfD-Wording: "geeignet" nicht "zertifiziert"
- [x] Kein Bundeswehr-Wappen
- [x] DSGVO-Footer in allen Mail-Templates
- [x] Deutsche Sprache, TT.MM.JJJJ, 24h-Zeit

---

*STATUS.md | GDDC GmbH | Ausschreibung 6003003515 | Letzter Build: 08.04.2026*
