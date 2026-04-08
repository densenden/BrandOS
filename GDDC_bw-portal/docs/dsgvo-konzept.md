# DSGVO-Konzept — Trainings BW

**Ausschreibung:** BAIUDBw 6003003515  
**Verantwortlicher:** German Dynamic Drone Center GmbH, Kiel  
**Stand:** April 2026  
**Rechtsrahmen:** DSGVO, BDSG, EU-DVO 2019/947, LuftVO

---

## 1. Verantwortlichkeit und Datenschutzkontakt

| | |
|---|---|
| **Verantwortlicher** | German Dynamic Drone Center GmbH |
| **Adresse** | [Adresse GDDC, Kiel] |
| **Datenschutzkontakt** | datenschutz@gddc-sh.de |
| **Auftragsverarbeiter** | GDDC (vollständige Eigenverarbeitung) |
| **Auftragsverarbeitungsvertrag** | Art. 28 DSGVO, liegt vor |
| **Serverstandort** | Deutschland, ISO 27001-Rechenzentrum |

Zwischen GDDC als Auftragnehmer und dem BAIUDBw als Auftraggeber besteht ein AV-Vertrag nach Art. 28 DSGVO. GDDC verarbeitet personenbezogene Daten ausschließlich im Auftrag und nach Weisung des Auftraggebers.

---

## 2. Rechtsgrundlagen

| Datentyp | Rechtsgrundlage | Begründung |
|---|---|---|
| Dozenten-Stammdaten | Art. 6 Abs. 1 lit. b DSGVO | Vertragserfüllung (Ausbildungsvertrag) |
| Qualifikationsnachweise | Art. 6 Abs. 1 lit. b + lit. c DSGVO | Vertragserfüllung + rechtliche Verpflichtung (LuftVO) |
| Lernfortschritt Teilnehmer | Art. 6 Abs. 1 lit. b DSGVO | Vertragserfüllung (E-Learning-Ausbildung) |
| Zertifikate | Art. 6 Abs. 1 lit. b DSGVO | Vertragserfüllung, Nachweis an Auftraggeber |
| Audit-Logs | Art. 6 Abs. 1 lit. c DSGVO | Rechtliche Verpflichtung (IT-Sicherheit, § 64 BDSG) |
| Supervisor-KPIs | Art. 89 DSGVO | Statistische Zwecke, vollständig anonymisiert |
| Benachrichtigungs-Einwilligungen | Art. 6 Abs. 1 lit. a DSGVO | Einwilligung (opt-in für nicht-kritische Mails) |

---

## 3. Verarbeitete Daten und Zwecke

### 3.1 Informationsportal

**Dozenten:**
- Stammdaten (Name, E-Mail, Telefon, Qualifikation, Ablaufdaten)
- Qualifikationsnachweise (PDF-Dokumente)
- Statushistorie (wer hat wann was geändert)
- Zweck: Verwaltung der Ausbildungskapazitäten, Pflicht zur Qualifikationsführung (LuftVO)

**Feinkonzepte:**
- Metadaten (Titel, Version, Datum, Bearbeiter)
- Kommentare (Autorennamen, Zeitstempel)
- Zweck: Qualitätssicherung Ausbildungsinhalte gemäß Anlage D zur LB

**Audit-Log:**
- Zeitstempel, User-ID, Aktion, anonymisierte IP, betroffenes Objekt
- Zweck: IT-Sicherheitsnachweis, Revisionssicherheit
- Keine Klartext-IPs (letztes Oktett anonymisiert)

### 3.2 LMS

**Teilnehmer:**
- Anmeldedaten (E-Mail, Passwort-Hash — kein Klartext)
- Lernfortschritt (Kursabschlüsse, Testergebnisse, Lernzeit)
- Zertifikate (Name, Kurs, Datum, Ergebnis)
- Zweck: Ausbildungsverwaltung und -nachweis gemäß Anlage 7 zur LB

**Pseudonymisierung:**
- Lernfortschritt und Logs werden intern mit User-ID referenziert, nicht mit Klarnamen
- Nur autorisierte Rollen (Admin, Dozent) können User-ID → Klarname auflösen

---

## 4. Löschkonzept

| Datentyp | Aufbewahrungsfrist | Lösch-Trigger |
|---|---|---|
| Teilnehmerkonten (LMS) | 12 Monate nach Vertragsende | Automatisch (Cron) |
| Lernfortschritt / Logs (LMS) | 6 Monate nach Kursabschluss | Automatisch (Cron) |
| Testergebnisse (LMS) | 6 Monate | Automatisch (Cron) |
| Zertifikate (LMS) | Vertragsende + 2 Jahre | Manuell nach Vertragsende |
| Dozenten-Stammdaten (Portal) | 12 Monate nach Vertragsende | Automatisch (Cron) |
| Qualifikationsnachweise (Portal) | Bis Ablaufdatum + Vertragslaufzeit | Manuell oder Cron |
| Supervisor-KPIs (anon.) | Bis Vertragsende | Manuell |
| Audit-Logs | 10 Jahre (Aufbewahrungspflicht) | Manuell nach Ablauf |
| Systemlogs / Sicherheitslogs | 12 Monate | Automatisch (Cron) |
| Mail-Protokolle | 6 Monate | Automatisch (Cron) |

---

## 5. Betroffenenrechte (Self-Service)

Alle Betroffenenrechte sind über das DSGVO-Center selbst ausübbar:

| Recht | Grundlage | Umsetzung | Frist |
|---|---|---|---|
| Auskunft | Art. 15 DSGVO | Export (JSON/PDF) über DSGVO-Center | 30 Tage |
| Berichtigung | Art. 16 DSGVO | Direkter Self-Service in Profileditor | Sofort |
| Löschung | Art. 17 DSGVO | Antrag im DSGVO-Center → Admin-Prüfung | 30 Tage |
| Einschränkung | Art. 18 DSGVO | Antrag per Mail an Datenschutzkontakt | 30 Tage |
| Datenportabilität | Art. 20 DSGVO | Export JSON/SCORM über DSGVO-Center | 30 Tage |
| Widerspruch | Art. 21 DSGVO | Mail an Datenschutzkontakt | 30 Tage |

---

## 6. Technisch-organisatorische Maßnahmen (TOMs)

### 6.1 Vertraulichkeit
- TLS 1.3 für alle Verbindungen (Transportverschlüsselung)
- AES-256 Verschlüsselung gespeicherter Daten (at rest)
- Rollenbasiertes Zugriffskonzept (RBAC, minimales Need-to-know-Prinzip)
- 2-Faktor-Authentifizierung für privilegierte Rollen

### 6.2 Integrität
- SHA-256-Checksummen für hochgeladene Dokumente
- Versionierung aller Inhalte (unveränderbares Archiv älterer Versionen)
- Audit-Log: append-only, nicht manipulierbar

### 6.3 Verfügbarkeit
- ISO 27001-Rechenzentrum, Deutschland
- Tägliche Backups, geografische Redundanz
- SLA: 99,5 % Uptime (Produktionsbetrieb)
- Notfallkonzept und Wiederanlaufplan liegen vor

### 6.4 Belastbarkeit / Resilienz
- Lasttests vor Produktivsetzung
- DDoS-Schutz auf Infrastruktur-Ebene
- Jährliches Penetration-Testing

### 6.5 Vertraulichkeit im Betrieb
- Mitarbeiter-Datenschutzschulungen (jährlich)
- Vertraulichkeitsverpflichtung für alle Mitarbeiter mit Zugang zu personenbezogenen Daten
- Kein Zugriff durch Drittstaaten (alle Verarbeitung in DE)

---

## 7. VS-NfD-Eignung

Das System ist für die Verarbeitung von Informationen geeignet, die als Verschlusssache — Nur für den Dienstgebrauch (VS-NfD) eingestuft werden. 

**Wichtiger Hinweis:** Das System ist **nicht VS-NfD-zertifiziert** (eine solche Zertifizierung durch das BSI liegt nicht vor). Die Formulierung "VS-NfD-geeignet" beschreibt die technischen und organisatorischen Eigenschaften des Systems, nicht eine formelle Zertifizierung.

Grundlage für diese Einschätzung:
- BSI-Grundschutz-konforme Infrastruktur (IT-Sicherheitskonzept liegt vor)
- Verarbeitung ausschließlich in Deutschland
- ISO 27001-Rechenzentrum
- Streng rollenbasiertes Zugriffskonzept
- Keine Cloud-Verarbeitung in Drittstaaten

---

## 8. Datenschutzvorfälle (Incident Response)

Im Falle eines Datenschutzvorfalls (Art. 33 DSGVO):
1. Entdeckung → Meldung an Datenschutzkontakt GDDC (datenschutz@gddc-sh.de) innerhalb 1 Stunde
2. Bewertung der Schwere (intern) innerhalb 4 Stunden
3. Meldung an zuständige Aufsichtsbehörde (ULD Schleswig-Holstein) innerhalb 72 Stunden (Art. 33 Abs. 1 DSGVO)
4. Bei Risiko für Betroffene: Benachrichtigung der Betroffenen (Art. 34 DSGVO)
5. Dokumentation im Incident-Log, Ursachenanalyse, Maßnahmen

**Meldepflicht gegenüber Auftraggeber:** GDDC informiert BAIUDBw unverzüglich (spätestens 24 h nach Entdeckung) über Vorfälle, die Daten des Auftraggebers betreffen.

---

*DSGVO-Konzept | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
