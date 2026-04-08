# Rollen-Matrix — Trainings BW

**Ausschreibung:** BAIUDBw 6003003515  
**Stand:** April 2026

---

## Portal-Rollen

### Berechtigungsmatrix Portal

| Feature / Seite | Admin (AN) | PL GDDC | Dozent | Bw Prüfer | Bw Beobachter | Auditor |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Dashboard** | ● | ● | ○ | ○ | ○ | ○ |
| **Dozentenliste — lesen** | ● | ● | eigene | ● | ● | ● |
| **Dozentenliste — anlegen** | ● | ● | — | — | — | — |
| **Dozentenliste — bearbeiten** | ● | ● | eigene | — | — | — |
| **Dozentenliste — löschen/deaktivieren** | ● | — | — | — | — | — |
| **Qualifikationsnachweis hochladen** | ● | ● | eigene | — | — | — |
| **Qualifikationsnachweis herunterladen** | ● | ● | eigene | ● | ● | ● |
| **Feinkonzepte — lesen** | ● | ● | ○ | ● | ● | ● |
| **Feinkonzepte — anlegen/einreichen** | ● | ● | — | — | — | — |
| **Feinkonzepte — prüfen/freigeben** | — | — | — | ● | — | — |
| **Feinkonzepte — kommentieren** | ● | ● | — | ● | ○ | — |
| **Dozentenhandbuch — lesen** | ● | ● | ● | ● | ● | ● |
| **Dozentenhandbuch — hochladen** | ● | ● | — | — | — | — |
| **Seminarunterlagen — lesen** | ● | ● | kurs | ● | ● | ● |
| **Seminarunterlagen — hochladen** | ● | ● | — | — | — | — |
| **Mail-Center — lesen** | ● | ● | — | — | — | ● |
| **Mail-Center — manuell auslösen** | ● | — | — | — | — | — |
| **Audit-Log — lesen** | ● | — | — | — | — | ● |
| **Audit-Log — exportieren** | ● | — | — | — | — | ● |
| **Rollen verwalten** | ● | — | — | — | — | — |
| **DSGVO-Anfragen bearbeiten** | ● | — | — | — | — | — |
| **Einstellungen System** | ● | — | — | — | — | — |
| **Public Landing lesen** | ● | ● | ● | ● | ● | ● |

Legende: ● = voller Zugriff · ○ = Lesezugriff · eigene = nur eigene Daten · kurs = nur zugewiesene Kurse · — = kein Zugriff

---

## LMS-Rollen

### Berechtigungsmatrix LMS

| Feature / Seite | Admin (AN) | Kursadmin | Dozent | Teilnehmer | Bw-Supervisor | Auditor |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Mein Dashboard** | ● | ● | ● | ● | ● | ● |
| **Kurskatalog — anzeigen** | ● | ● | ● | ● | ○ | ○ |
| **Kurs einschreiben** | ● | ● | — | ● | — | — |
| **Lerneinheit starten** | ● | ● | ● | ● | — | — |
| **Zwischentest absolvieren** | ● | ● | ● | ● | — | — |
| **Abschlusstest absolvieren** | ● | ● | ● | ● | — | — |
| **STS-Prüfungstrainer nutzen** | ● | ● | ● | ● | — | — |
| **Eigenes Zertifikat** | ● | ● | ● | ● | — | — |
| **Eigener Fortschritt** | ● | ● | ● | ● | — | — |
| **Dozent: Gruppen verwalten** | ● | ● | eigene | — | — | — |
| **Dozent: Teilnehmerfortschritt** | ● | ● | eigene | — | — | — |
| **Kursadmin: Kurs erstellen** | ● | ● | — | — | — | — |
| **Kursadmin: Lerneinheiten editieren** | ● | ● | — | — | — | — |
| **Kursadmin: Medien-Pool** | ● | ● | — | — | — | — |
| **Supervisor-KPIs (anon.)** | ● | — | — | — | ● | ● |
| **DSGVO-Center bearbeiten** | ● | — | — | — | — | — |
| **DSGVO-Center: eigene Anfrage** | ● | ● | ● | ● | ● | — |
| **Alle Lernfortschritte (unanonymisiert)** | ● | ● | eigene Gruppen | — | — | ● |
| **System-Logs LMS** | ● | — | — | — | — | ● |

---

## Rollenbeschreibungen

### Portal

**Administrator (GDDC, AN)**  
Technischer und fachlicher Betreiber. Vollzugriff auf alle Funktionen. Verantwortlich für Benutzerverwaltung, DSGVO-Compliance, technischen Betrieb. Kontakt: admin@gddc-sh.de.

**Projektleitung GDDC (PL)**  
Inhaltliche Steuerung des Ausbildungsprogramms. Pflegt Dozenten, Feinkonzepte, Handbuch, Unterlagen. Empfänger aller inhaltlichen Benachrichtigungen.

**Dozent**  
Lehrpersonal. Liest eigenes Profil, kann eigene Daten und Qualifikationsnachweise pflegen. Zugriff auf zugewiesene Seminarunterlagen.

**Auftraggeber Bw — Prüfer**  
Bw-seitige Fachprüfung und Freigabe von Feinkonzepten. Kann alle Dozentendaten und Unterlagen lesen. Kein Schreibzugriff außer Feinkonzept-Statuswechsel und Kommentaren.

**Auftraggeber Bw — Beobachter**  
Reine Leserolle. Kein Aktionsrecht. Für übergeordnete Bw-Beobachter vorgesehen.

**Auditor (Bw/Extern)**  
Zugriff auf Audit-Log und Mail-Center-Protokoll. Kann alle Inhalte lesen, aber keine Aktionen ausführen. Für interne/externe Revisionen vorgesehen.

### LMS

**Teilnehmer**  
Drohnen-Ausbildungspersonal. Absolviert Kurse, Tests, erhält Zertifikate. Kann eigene DSGVO-Anfragen stellen.

**Dozent**  
Leitet eigene Gruppen. Sieht Teilnehmerfortschritt der eigenen Gruppen. Kann Lerneinheiten durchlaufen (zur Vorbereitung). Kein Kurs-Editierrecht.

**Kursadmin (GDDC)**  
Erstellt und pflegt Kurse, Lerneinheiten und den Medien-Pool. Kein Zugriff auf Teilnehmerdaten anderer Dozenten.

**Bw-Supervisor**  
Ausschließlich aggregierte, anonymisierte KPIs (DSGVO Art. 89, mind. 5 Teilnehmer/Gruppe). Kein Zugriff auf Individualdaten. CSV-Export für interne Bw-Auswertung.

**Auditor**  
Lese- und Log-Zugriff im LMS. Kann anonymisierten Supervisor-Report und System-Logs einsehen.

**Administrator (GDDC, AN)**  
Vollzugriff. Verantwortlich für Benutzerverwaltung, DSGVO, Konfiguration.

---

## SSO und Authentifizierung

- **Produktion:** LDAP/AD-Integration oder SAML 2.0 / OIDC (vorbereitet)
- **Demo:** Rollenwahl über Dropdown ohne echtes Auth
- **2FA:** Pflicht für Admin, Kursadmin, Auditor. Optional für alle anderen.
- **Session-Timeout:** 30 Minuten Inaktivität (konfigurierbar)
- **Passwort-Policy:** min. 12 Zeichen, Sonderzeichen, kein Wiederholungsverbot in Demo

---

*Rollen-Matrix | GDDC GmbH | Ausschreibung 6003003515 | Stand April 2026*
