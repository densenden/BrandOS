# Mail-Matrix — Trainings BW

**Ausschreibung:** BAIUDBw 6003003515  
**Anforderungsgrundlage:** Anlage D zur Leistungsbeschreibung, §6 CLAUDE.md  
**Stand:** April 2026

---

## Übersicht aller Benachrichtigungs-Events

| # | Event | Auslöser | Empfänger | Betreff-Template | Typ | Opt-out? | Preview |
|---|---|---|---|---|---|---|---|
| 1 | Neuer Dozent angelegt | Admin / PL GDDC | BAIUDBw | `[Trainings BW] Neuer Dozent: {Name}` | Pflicht | Nein | `assets/mails/neuer-dozent.html` |
| 2 | Dozent geändert | Admin / PL / Dozent | BAIUDBw | `[Trainings BW] Dozent geändert: {Name}` | Pflicht | Nein | `assets/mails/dozent-geaendert.html` |
| 3 | Qualifikationsnachweis hochgeladen | Beliebig | BAIUDBw + Dozent | `[Trainings BW] Neuer Nachweis: {Dokument}` | Pflicht | Nein | `assets/mails/qualifikationsnachweis-hochgeladen.html` |
| 4 | Zertifikat läuft ab (90 d) | Cron (täglich) | PL GDDC + Dozent | `[Trainings BW] Zertifikat läuft ab: {Name}/{Datum}` | Erinnerung | Ja* | `assets/mails/zertifikat-laeuft-ab.html` |
| 5 | Zertifikat läuft ab (60 d) | Cron (täglich) | PL GDDC + Dozent | `[Trainings BW] Zertifikat läuft ab: {Name}/{Datum}` | Erinnerung | Ja* | `assets/mails/zertifikat-laeuft-ab.html` |
| 6 | Zertifikat läuft ab (30 d) | Cron (täglich) | PL GDDC + Dozent | `[Trainings BW] Zertifikat läuft ab: {Name}/{Datum}` | Erinnerung | Ja* | `assets/mails/zertifikat-laeuft-ab.html` |
| 7 | Feinkonzept "Neu" eingereicht | PL GDDC | Prüfer Bw | `[Trainings BW] Neues Feinkonzept: {Titel}` | Pflicht | Nein | `assets/mails/feinkonzept-neu.html` |
| 8 | Feinkonzept "Geändert" | PL GDDC | Prüfer Bw | `[Trainings BW] Feinkonzept geändert: {Titel} v{n}` | Pflicht | Nein | `assets/mails/feinkonzept-geaendert.html` |
| 9 | Feinkonzept "Geprüft" | Prüfer Bw | PL GDDC | `[Trainings BW] Feinkonzept geprüft: {Titel}` | Pflicht | Nein | `assets/mails/feinkonzept-geprueft.html` |
| 10 | Feinkonzept "Freigabe" | Prüfer Bw | alle Stakeholder | `[Trainings BW] Feinkonzept freigegeben: {Titel}` | Pflicht | Nein | `assets/mails/feinkonzept-freigabe.html` |
| 11 | Dozentenhandbuch neue Version | PL GDDC | alle Dozenten + BAIUDBw | `[Trainings BW] Dozentenhandbuch v{n}` | Pflicht | Nein | `assets/mails/dozentenhandbuch-neue-version.html` |
| 12 | Seminarunterlage neu/geändert | PL GDDC | BAIUDBw + Dozenten Kurs | `[Trainings BW] Unterlage: {Kurs}/{Dokument}` | Info | Ja | `assets/mails/seminarunterlage-neu.html` |
| 13 | Rollenänderung | Administrator | User + Admin-Log | `[Trainings BW] Zugriffsrechte geändert` | Sicherheit | Nein | `assets/mails/rollenaenderung.html` |
| 14 | Login-Anomalie | System (automatisch) | Administrator | `[Trainings BW] Sicherheitshinweis Login` | Sicherheit | Nein | `assets/mails/login-anomalie.html` |

\* *Erinnerungsmails können in den Benachrichtigungseinstellungen deaktiviert werden (Einzel-User). Für Pflichtempfänger (PL GDDC) nicht deaktivierbar.*

---

## Mail-Typen und Opt-out-Regeln

| Typ | Beschreibung | Opt-out möglich? |
|---|---|---|
| **Pflicht** | Vertraglich / regulatorisch erforderlich. Feinkonzept-Workflow, Personaldaten, Sicherheit. | Nein |
| **Erinnerung** | Ablauferinnerungen, nicht-kritische Fristen. | Ja (Einzel-User, außer PL GDDC) |
| **Info** | Informative Updates (neue Unterlagen, Handbuch-Änderungen). | Ja |
| **Sicherheit** | Login-Anomalien, Rollenänderungen. Immer an Admin. | Nein |

---

## DSGVO-Pflichtbestandteile jeder Mail

Jede Systemmail enthält in der Fußzeile:

```
Trainings BW · German Dynamic Drone Center GmbH
Verantwortlicher: GDDC GmbH, Kiel
Datenschutzkontakt: datenschutz@gddc-sh.de
Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung)
[Link: Datenschutzerklärung] · [Link: Impressum] · [Link: Benachrichtigungen verwalten]
```

**Deep-Link:** Jede Mail enthält einen direkten Link zum relevanten Objekt im Portal (Dozenten-Profil, Feinkonzept, Handbuch). Single-Sign-On oder Login erforderlich für Zugriff.

---

## Technische Implementierung

- **Versand:** SMTP-Server des GDDC-Rechenzentrums (DE), SPF/DKIM/DMARC konfiguriert
- **Template-Engine:** Server-seitige Handlebars/Jinja2-Templates (Produktion); HTML-Previews in `assets/mails/` für Demo-Nachweis
- **Audit-Log:** Jede versendete Mail wird im Portal-Audit-Log protokolliert (Datum, Empfänger, Event, Status: gesendet/zugestellt/fehlgeschlagen)
- **Retry-Logik:** Bei Zustellfehler: 3 Versuche à 15 Min, dann Admin-Alert
- **Präferenzen:** Opt-out-Einstellungen je User in `portal/einstellungen-dsgvo.html`

---

*Mail-Matrix | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
