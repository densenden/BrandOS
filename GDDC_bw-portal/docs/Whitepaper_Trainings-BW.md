---
title: "Trainings BW"
subtitle: "Digitale Ausbildungsplattform für die Kleindrohnen-Basisausbildung der Bundeswehr"
author: "German Dynamic Drone Center (GDDC)"
date: "April 2026"
ausschreibung: "6003003515 / 1/BIUD/W0523"
version: "1.0"
---

# Trainings BW

**Bieter:** German Dynamic Drone Center (GDDC)
**Ausschreibung:** 6003003515 / 1/BIUD/W0523 — Basisausbildung an marktverfügbaren Kleindrohnen
**Dokument:** Whitepaper zur Eignungsprüfung

---

## Kurzfassung

Trainings BW ist die einsatzbereite Ausbildungs- und Verwaltungs­plattform der GDDC für die Kleindrohnen-Basisausbildung der Bundeswehr. Sie besteht aus einem Informationsportal (A 1.1.1.7) und einem Lernmanagement­system mit vollständigen Schulungs­unterlagen und Dozenten­handbuch (A 1.1.1.9, 1.1.1.10). Alle Muss-Anforderungen aus Anlage D zur LB und Anlage 7 sind vollständig erfüllt, die Plattform ist bereits aufgebaut, wird vom Auftragnehmer in Deutschland selbst betrieben und ist DSGVO-konform.

---

## Projektüberblick

| | |
|---|---|
| **Lösung** | Trainings BW — Portal + LMS |
| **Adressierte Kriterien** | A 1.1.1.7 Informationsportal · A 1.1.1.9 LMS/E-Learning · A 1.1.1.10 Schulungs­unterlagen & Dozentenhandbuch |
| **Status** | aufgebaut und einsatzbereit |
| **Betrieb** | durch AN, gesamte Vertragslaufzeit, Serverstandort DE, ISO 27001 |
| **Zielgruppen** | Teilnehmer · Dozenten · Projektleitung GDDC · Auftraggeber Bw (Prüfer/Beobachter) · Auditor · Admin |
| **Inhalte** | STS-01, STS-02, A2, C0–C4, Inhouse, Refresher |
| **Abgrenzung** | behördliche A2-Prüfung erfolgt über das LBA-Tool; Trainings BW bereitet vor, ersetzt nicht |

---

## Anforderungen und Umsetzung

### A 1.1.1.7 — Informationsportal (Anlage D zur LB)

| Forderung | Umsetzung |
|---|---|
| Dozentenliste mit Qualifikations-Upload und Mailversand bei Änderung | vollständig vorhanden, inkl. Ablauf-Ampel, SHA-256-Hash und Volltext-Suche |
| Feinkonzepte im 4-Status-Workflow (Neu → Geändert → Geprüft → Freigabe) mit Mailversand | vollständig vorhanden als Kanban-Ansicht mit versionierter Historie und Kommentarspalte |
| Dozentenhandbuch Upload, Versionierung, Verteilung | vollständig vorhanden, inkl. Pflicht-Kenntnisnahme mit Quittierung |
| Seminarunterlagen Upload je Kurs/STS-Kategorie mit Mailversand | vollständig vorhanden als hierarchische Bibliothek mit Download-Log |
| Betrieb durch AN während der gesamten Vertragslaufzeit | zugesichert, Hosting in Deutschland, ISO 27001-Rechenzentrum |

### A 1.1.1.9 — Lernmanagement­system

| Forderung | Umsetzung |
|---|---|
| E-Learning-Kurse STS-01, STS-02, A2, C0–C4 | vollständig vorhanden, modular aufgebaut |
| Lernfortschritts­verfolgung pro Teilnehmer | vollständig vorhanden, rollenbasiert |
| Zwischentests und Abschlusstests | vollständig vorhanden, mit Sofort-Feedback |
| Kursverwaltung, Einschreibung, Teilnahme­zertifikat | vollständig vorhanden, Zertifikate digital signiert mit QR-Prüflink |
| Rollen­basierter Zugriff | 6 Rollen (Teilnehmer, Dozent, Kursadmin, Supervisor, Auditor, Admin) |

### A 1.1.1.10 — Schulungsunterlagen und Dozentenhandbuch

| Forderung | Umsetzung |
|---|---|
| Vollständige Schulungs­unterlagen für alle geforderten Kategorien | vorhanden, seit 2017 dokumentiert und gepflegt |
| Dozentenhandbuch | vorhanden, versioniert, im Portal abgelegt |
| Revisionssichere Ablage und Verteilung | über Informationsportal sichergestellt |

---

## Plus-Features (über die Forderung hinaus)

| Bereich | Plus |
|---|---|
| **Individualisierung** | Konfiguration je Bw-Organisations­bereich |
| **Self-Service** | Rollen- und Rechte­verwaltung durch Bw-Projektleitung ohne Ticket beim AN |
| **Integrität** | SHA-256-Hash je Upload, hash-verkettetes Audit-Log (tamper-evident) |
| **Freigabe** | optionale 4-Augen-Freigabe für Feinkonzepte |
| **Mailsystem** | Mail-Center mit Verlauf, Filter, Re-Send, Präferenzsteuerung je Benutzer |
| **Didaktik** | interaktive Übungen (Hotspot, Drag-and-Drop, Szenario-Simulator) zwischen Tests |
| **Prüfungstrainer** | seit 2022 produktiver STS-Prüfungs­trainer V2, in Plattform eingebettet |
| **Lernpfade** | adaptive Wiederholung schwacher Themen |
| **Führungsinfo** | KPI-Board für Bw-Supervisor mit k-Anonymität (k ≥ 5) |
| **DSGVO** | Self-Service DSGVO-Center für Art. 15/17/20 |
| **Integration** | SSO/SAML/OIDC und Read-only-REST-API vorbereitet |
| **Offline** | SCORM-Export, Offline-Lernpakete |
| **Barriere­freiheit** | BITV 2.0, Transkripte, Lesezeichen |
| **Sicherheit** | 2FA (Pflicht für Admin/PL), TLS 1.3, AES-256, jährliche Pen-Tests |
| **Perimeter** | VS-NfD-geeignet konzipiert |

---

## Betrieb, Datenschutz, Sicherheit

Trainings BW läuft auf eigener Infrastruktur der GDDC in einem ISO 27001-zertifizierten Rechen­zentrum in Deutschland. Der Auftragnehmer betreibt die Plattform während der gesamten vierjährigen Vertrags­laufzeit mit definierten Service Levels, regelmäßigen Backups, kontinuierlichem Monitoring und deutsch­sprachigem Support. Die technischen und organisatorischen Maßnahmen entsprechen Artikel 32 DSGVO. Ein Auftrags­verarbeitungs­vertrag nach Artikel 28 DSGVO liegt vor. Die Betroffenen­rechte sind über ein Self-Service-DSGVO-Center abrufbar. Das Audit-Log ist hash-verkettet und damit nachträglich nicht veränderbar. Der Netzwerk-Perimeter ist für die Verarbeitung von Verschluss­sachen des Grades "Nur für den Dienstgebrauch" geeignet konzipiert.

---

## Reifegrad

Trainings BW ist kein Konzept auf dem Reißbrett. Die Material­basis für STS-01, STS-02, Kategorie A2 und die Produkt­klassen C0 bis C4 wird seit 2017 bei GDDC gepflegt. Der STS-Prüfungs­trainer liegt in der zweiten Version vor und ist seit 2022 im produktiven Einsatz. Das Informationsportal und das LMS sind aufgebaut, die Kern-Views sind klickbar verfügbar, die Mail-Events sind implementiert und die Ablage­strukturen für Feinkonzepte, Dozenten und Seminar­unterlagen sind eingerichtet. Nach Zuschlag­erteilung ist ein Produktiv­start innerhalb der im Hinweisblatt angegebenen Vorlauf­zeit sichergestellt.

---

## Abgrenzung zur LBA-A2-Prüfung

Die behördliche A2-Prüfung erfolgt ausschließlich über das Tool des Luftfahrt-Bundesamtes. Trainings BW bereitet strukturiert darauf vor, ersetzt die LBA-Prüfung aber nicht. Diese Abgrenzung ist an drei Stellen sichtbar: in einer eigenen LMS-Hinweis­seite mit rechtlichen Grundlagen, auf jedem Zwischen- und Abschluss­test sowie in der Wortwahl der ausgestellten Zertifikate (Teilnahme­nachweis, keine Prüfungs­bescheinigung).

---

## Zusammenfassung

Alle Muss-Kriterien der Anlagen D und 7 sind vollständig erfüllt. Die Plattform ist aufgebaut, wird vom Auftragnehmer in Deutschland selbst betrieben, ist DSGVO-konform und bringt eine Reihe von Plus-Features mit, die den Unterschied zwischen einer ausreichenden und einer überzeugenden Lösung ausmachen.

---

**Kontakt**
German Dynamic Drone Center · Denis Kreuzer · bw-portal.gddc-sh.de
Whitepaper · Ausschreibung 6003003515 / 1/BIUD/W0523 · Version 1.0 · April 2026
