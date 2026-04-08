# Anlage A 1.1.1.7 — Informationsportal
## Konzeptnachweis: German Dynamic Drone Center GmbH

**Ausschreibung:** BAIUDBw 6003003515 / 1/BIUD/W0523  
**Anforderung:** Kriterium A 1.1.1.7 — Informationsportal  
**Bieter:** German Dynamic Drone Center GmbH (GDDC), Kiel  
**Nachweis:** Klickbare HTML-Demo + dieses Konzeptdokument  
**Demo-URL (lokal):** `portal/dashboard.html`  
**Stand:** April 2026

---

## 1. Systemübersicht

Das Informationsportal **Trainings BW** ist eine webbasierte, DSGVO-konforme Verwaltungsplattform für die Qualitätssicherung und Kommunikation rund um das Drohnen-Ausbildungsprogramm der Bundeswehr. Es deckt alle in Anhang D zur Leistungsbeschreibung geforderten Funktionen ab.

**Technische Basis:**
- Vollständige Eigenentwicklung, betrieben durch GDDC in Deutschland
- ISO 27001-zertifiziertes Rechenzentrum, Serverstandort Deutschland
- TLS 1.3, AES-256-Verschlüsselung, 2-Faktor-Authentifizierung
- VS-NfD-**geeignete** Infrastruktur (IT-Sicherheitskonzept liegt vor)
- Barrierefreiheit: BITV 2.0 / WCAG 2.1 AA

---

## 2. Anforderungsabdeckung

### 2.1 Dozentenverwaltung (Muss-Anforderung Anlage D)

**Zweck:** Zentrale Verwaltung aller Dozenten-Qualifikationen und -dokumente mit automatisiertem Benachrichtigungssystem.

**Rollen:** Administrator (GDDC) — volles CRUD; Projektleitung GDDC — CRUD; Dozent — eigene Daten und Upload; Auftraggeber Bw — Lesen und Prüfen.

**Kernfunktionen:**
- Vollständige CRUD-Verwaltung (anlegen, bearbeiten, deaktivieren, archivieren)
- Qualifikationstypen: STS-01, STS-02, A2-Zeugnis, LufABw-Zulassung, sonstige
- Drag-&-Drop-Upload für Qualifikationsnachweise (PDF/JPG/PNG, max. 25 MB)
- SHA-256-Integritätssicherung jedes hochgeladenen Dokuments
- Ablaufdaten-Monitoring mit dreistufiger Erinnerung (90/60/30 Tage vor Ablauf)
- Ampel-Visualisierung: Grün (gültig) / Gelb (läuft ab) / Rot (abgelaufen)
- Filterung nach Qualifikationstyp, Status, Ablaufdatum
- Export (CSV/PDF)

**DSGVO/Sicherheit:** Personenbezogene Daten werden auf Basis Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung) verarbeitet. Löschfrist: 12 Monate nach Vertragsende, Qualifikationsnachweise bis Ablauf + Vertragslaufzeit.

**Mail-Trigger:** Neuer Dozent angelegt, Dozent geändert, Qualifikationsnachweis hochgeladen, Zertifikat läuft ab (90/60/30 d).

**Plus-Features:**
- SHA-256-Signatur je Upload (Manipulationsschutz)
- Volltext-Suche über alle Dozentendaten
- Statushistorie mit Zeitstempel und User-Attribution
- REST-API (read-only, vorbereitet) für externe Systemintegration

---

### 2.2 Feinkonzept-Workflow (Muss-Anforderung Anlage D)

**Zweck:** Strukturierter 4-Augen-Freigabeprozess für Ausbildungskonzepte mit vollständiger Versionshistorie und Kommentarfunktion.

**Rollen:** PL GDDC — einreichen, ändern; Auftraggeber Bw (Prüfer) — prüfen, freigeben; Auftraggeber Bw (Beobachter) — lesen; Auditor — Lesen + Log.

**Workflow-Stufen:**
| Stufe | Bedeutung | Akteur | Mail an |
|---|---|---|---|
| **Neu** | Ersteinreichung durch PL GDDC | PL GDDC | Prüfer Bw |
| **Geändert** | Überarbeitung nach Feedback | PL GDDC | Prüfer Bw |
| **Geprüft** | Bw hat geprüft, noch nicht freigegeben | Prüfer Bw | PL GDDC |
| **Freigabe** | Genehmigt, einsatzbereit | Prüfer Bw | alle Stakeholder |

**Kernfunktionen:**
- Kanban-Board mit 4 Status-Spalten (farbkodiert)
- Versionshistorie: jede Änderung wird versioniert, ältere Versionen bleiben abrufbar
- Kommentar-Thread je Feinkonzept (Kommunikation ohne externen Mailwechsel)
- Automatischer Mailversand bei jedem Statuswechsel (Pflichtmails, nicht deaktivierbar)
- Download als PDF (aktuell und historisch)

**DSGVO/Sicherheit:** Feinkonzepte sind keine personenbezogenen Daten; Kommentare enthalten ggf. Autorennamen — Basis Art. 6 Abs. 1 lit. b DSGVO.

**Mail-Trigger:** Je Statuswechsel (Neu, Geändert, Geprüft, Freigabe) eine automatische Mail.

---

### 2.3 Dozentenhandbuch (Muss-Anforderung Anlage D)

**Zweck:** Zentrale Ablage und Versionierung des aktuell gültigen Dozentenhandbuchs mit automatischer Benachrichtigung bei Aktualisierung.

**Rollen:** PL GDDC — Upload + Freigabe; alle Dozenten — Lesen + Download; Auftraggeber Bw — Lesen.

**Kernfunktionen:**
- Upload neuer Versionen (PDF), automatische Archivierung der Vorgängerversion
- Versionsnummer, Freigabedatum, Änderungsnotiz je Version
- Automatische Benachrichtigung aller aktiven Dozenten und BAIUDBw bei neuer Version
- Kenntnisnahme-Bestätigung durch Dozenten (optional, protokolliert)
- Versionsverlauf ab Projektstart abrufbar

**DSGVO/Sicherheit:** Keine personenbezogenen Daten im Dokument. Protokoll der Kenntnisnahmen: Art. 6 Abs. 1 lit. b DSGVO, Aufbewahrung bis Vertragsende.

**Mail-Trigger:** Dozentenhandbuch neue Version → alle aktiven Dozenten + BAIUDBw.

---

### 2.4 Seminarunterlagen-Bibliothek (Muss-Anforderung Anlage D)

**Zweck:** Geordnete Bibliothek aller Kurs- und Seminarunterlagen nach STS-Kategorie, mit Versionierung und Download-Protokoll.

**Rollen:** PL GDDC — Upload + Verwaltung; Dozenten — Lesen + Download (eigene Kurse); Auftraggeber Bw — Lesen.

**Kernfunktionen:**
- Strukturierung nach Kurs (STS-01, STS-02, A2, C0–C4) und Dokumenttyp (Foliensatz, Handout, Checkliste, Video)
- Versionsverwaltung: neue Version ersetzt alte, Archiv bleibt abrufbar
- SHA-256-Integritätssicherung je Dokument
- Download-Log: wer hat wann welches Dokument heruntergeladen
- Benachrichtigung bei neuer/geänderter Unterlage

**DSGVO/Sicherheit:** Download-Log enthält personenbezogene Nutzungsdaten; Art. 6 Abs. 1 lit. b DSGVO; Löschung 6 Monate nach Kursabschluss.

**Mail-Trigger:** Seminarunterlage neu/geändert → BAIUDBw + zuständige Dozenten.

---

## 3. Rollen- und Berechtigungskonzept

| Funktion | Admin (AN) | PL GDDC | Dozent | Bw Prüfer | Bw Beobachter | Auditor |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Dozenten CRUD | ● | ● | eigene | ○ | — | — |
| Feinkonzepte erstellen | ● | ● | — | — | — | — |
| Feinkonzepte freigeben | — | — | — | ● | — | — |
| Handbuch hochladen | ● | ● | — | — | — | — |
| Unterlagen hochladen | ● | ● | — | — | — | — |
| Audit-Log lesen | ● | — | — | — | — | ● |
| Rollen verwalten | ● | — | — | — | — | — |
| DSGVO-Anfragen | ● | — | — | — | — | — |
| Mail-Center lesen | ● | ● | — | — | — | ● |

Legende: ● = voll ○ = lesen — = kein Zugriff

---

## 4. Compliance und Sicherheit

### 4.1 DSGVO

- Verantwortlicher: GDDC GmbH, Kiel
- Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)
- Auftragsverarbeitung: AV-Vertrag nach Art. 28 DSGVO
- Betroffenenrechte: Art. 15/17/20 über DSGVO-Center (Self-Service + Admin-Workflow)
- Serverstandort: Deutschland, ISO 27001-Rechenzentrum
- Löschkonzept: differenziert nach Datentyp (siehe `docs/dsgvo-konzept.md`)

### 4.2 Audit-Log

- Alle sicherheitsrelevanten Aktionen werden protokolliert: Login, Logout, CRUD-Operationen, Rollenänderungen, Downloads
- Aufbewahrungsdauer: 10 Jahre (Aufbewahrungspflicht)
- Nicht manipulierbar (append-only Struktur)
- Abrufbar durch: Administrator (AN), Auditor

### 4.3 VS-NfD

Das System ist für die Verarbeitung von Material **geeignet**, das als Verschlusssache — Nur für den Dienstgebrauch (VS-NfD) eingestuft werden kann. Ein IT-Sicherheitskonzept gemäß BSI-Grundschutz liegt vor. Das System ist **nicht** VS-NfD-zertifiziert (diese Formulierung ist bewusst vermieden).

---

## 5. Plus-Features gegenüber Mindestanforderungen

| Feature | Anforderung | GDDC-Umsetzung |
|---|---|---|
| SHA-256 je Upload | nicht gefordert | implementiert, in Mail + Log |
| Volltext-Suche | nicht gefordert | implementiert |
| REST-API (read-only) | nicht gefordert | vorbereitet, Dokumentation liegt vor |
| SSO/SAML/OIDC | nicht gefordert | vorbereitet |
| BITV 2.0 | nicht gefordert | implementiert |
| Mail-Präferenzen | nicht gefordert | sofort / digest / aus (außer Pflichtmails) |
| Mehrstufige Freigabe (4-Augen) | nicht gefordert | optional aktivierbar |
| Self-Service DSGVO-Center | nicht gefordert | Art. 15/17/20 Self-Service |
| CSV/PDF-Export überall | nicht gefordert | implementiert |
| Individualisierung je Bw-Org. | nicht gefordert | Mandantenfähigkeit vorbereitet |

---

## 6. Screens und Beschreibungen

### 6.1 Login (`portal/login.html`)
Demo-Login mit Rollenwahl. Kein echtes Auth in der Demo; in Produktion: LDAP/SAML/OIDC oder lokale Benutzerverwaltung. 2FA für alle Rollen (außer optionaler Teilnehmer-Befreiung).

### 6.2 Dashboard (`portal/dashboard.html`)
Übersichtsseite mit KPI-Kacheln (Dozenten, Feinkonzepte je Status, Handbuch-Version) und Aktivitäts-Feed. Quick-Actions für häufige Workflows.

### 6.3 Dozentenliste (`portal/dozenten-liste.html`)
Tabellarische Übersicht aller Dozenten mit Qualifikationsstatus, Ampel für Ablaufdaten, Filter und Export.

### 6.4 Dozenten-Detailansicht (`portal/dozenten-detail.html`)
Vollständiges Profil: Stammdaten, Qualifikationsnachweise (mit Download + SHA-256), Statushistorie, Mail-Trigger-Log.

### 6.5 Dozenten-Upload (`portal/dozenten-upload.html`)
Upload-Dialog für Qualifikationsnachweise: Drag & Drop, Typ-Auswahl, Gültigkeitsdatum, SHA-256-Berechnung.

### 6.6 Feinkonzepte-Kanban (`portal/feinkonzepte-kanban.html`)
4-Spalten-Kanban mit Status-Workflow. Farbkodiert (Neu=Blau, Geändert=Orange, Geprüft=Lila, Freigabe=Grün). Button-basierte Statuswechsel.

### 6.7 Feinkonzept-Detail (`portal/feinkonzept-detail.html`)
Detailansicht mit Metadaten, Versionshistorie (Timeline), Kommentar-Thread, Download, Statuswechsel-Button (rollenabhängig).

### 6.8 Seminarunterlagen (`portal/seminarunterlagen.html`)
Bibliothek nach Kurskategorie, Versionstagging, Download-Button, Upload-Trigger.

### 6.9 Dozentenhandbuch (`portal/dozentenhandbuch.html`)
Aktuelle Version, Download, Versionshistorie, Upload-Formular für neue Version.

### 6.10 Mail-Center (`portal/mail-center.html`)
Protokoll aller gesendeten und ausstehenden Systemmails. Vorschau jeder Mail, Filter nach Event-Typ, Empfänger, Status.

### 6.11 Audit-Log (`portal/audit-log.html`)
Chronologisches Protokoll: Zeitstempel, User, Aktion, anonymisierte IP, betroffenes Objekt. Export (CSV). Zugriff nur für Admin und Auditor.

### 6.12 Rollen-/Rechteverwaltung (`portal/rollen-rechte.html`)
User-Tabelle mit Rolle-Dropdown, Berechtigungs-Matrix. Rollenänderung löst automatische Benachrichtigungs-Mail aus.

### 6.13 Einstellungen / DSGVO (`portal/einstellungen-dsgvo.html`)
DSGVO-Center: Löschfristen, Art. 15/17/20 Export/Lösch-Anfragen, Einwilligungsstatus, Mail-Präferenzen.

---

## 7. Mail-System

Alle 12 Benachrichtigungs-Ereignisse sind als HTML-Mail-Templates in `assets/mails/` dokumentiert. Details: `docs/mail-matrix.md`.

Pflicht-Events (nicht deaktivierbar): Feinkonzept-Workflow, Sicherheitshinweise, Rollenänderungen.  
Nicht-kritische Events (deaktivierbar in Einstellungen): Ablauferinnerungen, Unterlagen-Updates.

---

*Anlage A 1.1.1.7 | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
