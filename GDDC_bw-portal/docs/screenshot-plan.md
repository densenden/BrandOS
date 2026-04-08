# Screenshot-Plan — Trainings BW

Alle Views, die als Screenshot in die Einreichung gehen, mit Copy-Block nach Schema aus CLAUDE.md §8.
Reihenfolge = Build-Reihenfolge = Reihenfolge in der PDF-Anlage.

**Schema je View:**
- **Zweck** · 1 Satz
- **Anforderung** · Referenz auf Anlage D / Anlage 7 oder "Plus-Feature"
- **Rollen** · wer sieht was
- **Kernfunktionen** · 3–5 Stichpunkte
- **DSGVO/Sicherheit** · 1 Satz
- **Mail-Trigger** · welche Events feuern von hier
- **Plus-Features auf diesem Screen** · USPs

---

# A) INFORMATIONSPORTAL (Anlage A 1.1.1.7)

## A01 · Öffentliche Landingpage
**Datei:** `portal/public-landing.html`
**Zweck:** Öffentlich erreichbarer Einstieg mit Projektinfo, Kontakt, Rechts­hinweisen ohne Login.
**Anforderung:** Plus-Feature (Transparenz, Impressum, Datenschutz)
**Rollen:** alle (unauthentifiziert)
**Kernfunktionen:** Projektbeschreibung · Servicezeiten · Kontakt zum AN · Impressum · Datenschutz · AGB · Status-Seite
**DSGVO/Sicherheit:** keine personenbezogenen Daten, kein Tracking, kein externes CDN.
**Mail-Trigger:** keine
**Plus-Features:** Status-Seite (Verfügbarkeit), VS-NfD-Hinweis, Serverstandort DE sichtbar.

## A02 · Login
**Datei:** `portal/login.html`
**Zweck:** Authentifizierung mit 2FA, DSGVO-Hinweis vor Anmeldung.
**Anforderung:** Plus-Feature (Sicherheit)
**Rollen:** alle
**Kernfunktionen:** E-Mail+Passwort · 2FA (TOTP) · SSO-Button (SAML/OIDC, vorbereitet) · Passwort-Reset · Kurz­hinweis Datenschutz
**DSGVO/Sicherheit:** TLS 1.3, Brute-Force-Schutz, Anomalie-Mail an Admin, kein Session-Leak via URL.
**Mail-Trigger:** Login-Anomalie (bei Verdacht)
**Plus-Features:** SSO vorbereitet, 2FA verpflichtend für Admin/PL-Rollen.

## A03 · Dashboard (rollenspezifisch)
**Datei:** `portal/dashboard.html`
**Zweck:** Einstiegsansicht mit den wichtigsten offenen Aufgaben und Kennzahlen der jeweiligen Rolle.
**Anforderung:** Plus-Feature (Usability)
**Rollen:** Admin · PL GDDC · Dozent · Prüfer Bw · Beobachter Bw · Auditor
**Kernfunktionen:** offene Freigaben · Ablaufwarnungen Zertifikate · letzte Mail-Events · Kennzahl­kacheln · Quick-Actions (neu anlegen/hochladen)
**DSGVO/Sicherheit:** Rollen-Trennung auf Datenebene, keine fremden PII sichtbar.
**Mail-Trigger:** keine (nur Anzeige von Mail-Historie)
**Plus-Features:** Rollen-spezifische Kacheln, Individualisierung pro Bw-Bereich.

## A04 · Dozentenliste
**Datei:** `portal/dozenten-liste.html`
**Zweck:** Zentrale Übersicht aller Dozenten mit Qualifikationsstatus gem. Anlage D.
**Anforderung:** **MUSS — Anlage D zur LB · Dozentenliste mit Qualifikationen**
**Rollen:** Admin, PL, Prüfer Bw (lesen), Beobachter Bw (lesen)
**Kernfunktionen:** Tabelle mit Name · Rollen (LufABw/LBA/STS-01/STS-02/A2/C0–C4) · Zertifikats­status (Ampel 90/60/30 d) · Standort · Einsatzkapazität · Filter/Such · Bulk-Export CSV
**DSGVO/Sicherheit:** Minimaldaten sichtbar, Detailsicht erst nach Klick, Zugriffs-Log je Datensatz.
**Mail-Trigger:** Änderung Dozent (an BAIUDBw), Ablaufwarnung Zertifikat (an PL+Dozent)
**Plus-Features:** Ampel-Ablauf, Ein-Klick-Export, Volltext-Suche.

## A05 · Dozenten-Detail
**Datei:** `portal/dozenten-detail.html`
**Zweck:** Tiefenansicht eines Dozenten mit Tabs Stammdaten · Qualifikationen · Einsätze · Historie.
**Anforderung:** **MUSS — Anlage D zur LB**
**Rollen:** Admin, PL, Dozent (nur eigene), Prüfer Bw (lesen), Auditor
**Kernfunktionen:** Tabs Stamm/Quali/Einsatz/Historie · Upload Nachweise · Gültig-bis-Eingabe · Versionsverlauf · Revisionssichere Logs
**DSGVO/Sicherheit:** Dozent sieht ausschließlich eigenen Datensatz; Änderungen sind versioniert und signiert (SHA-256).
**Mail-Trigger:** Änderung Dozent · Neuer Nachweis hochgeladen
**Plus-Features:** SHA-256 je Upload, 4-Augen-Freigabe optional, Versionsverlauf.

## A06 · Dozenten-Upload-Dialog
**Datei:** `portal/dozenten-upload.html`
**Zweck:** Dialog zum Hochladen von Qualifikationsnachweisen mit Kategorie und Gültigkeit.
**Anforderung:** **MUSS — Anlage D zur LB**
**Rollen:** PL, Dozent (eigene Nachweise)
**Kernfunktionen:** Drag&Drop · Kategorie-Auswahl (LBA/LufABw/STS-01/STS-02/A2/C0–C4/Sonstiges) · Gültig-bis · Kommentar · Pflicht-Hash-Prüfung
**DSGVO/Sicherheit:** Dateien werden serverseitig virenscan-geprüft, Hash gespeichert, verschlüsselt at rest (AES-256).
**Mail-Trigger:** Neuer Nachweis hochgeladen (an BAIUDBw + PL)
**Plus-Features:** Automatischer OCR-Vorschlag für Ablaufdatum, Integritäts-Hash.

## A07 · Feinkonzepte — Kanban
**Datei:** `portal/feinkonzepte-kanban.html`
**Zweck:** Workflow-Übersicht aller Feinkonzepte mit 4 Spalten Neu · Geändert · Geprüft · Freigegeben.
**Anforderung:** **MUSS — Anlage D zur LB · 4-Status-Workflow**
**Rollen:** Admin, PL (ziehen/erstellen), Prüfer Bw (prüfen/freigeben), Beobachter Bw (lesen), Auditor
**Kernfunktionen:** Drag&Drop zwischen Status-Spalten (rollen­gesteuert) · Filter nach Kurs/STS-Kategorie · neue Karte anlegen · Farbcode je Status
**DSGVO/Sicherheit:** jede Statusänderung revisions­sicher geloggt, nur berechtigte Rollen können Status ändern.
**Mail-Trigger:** Status "Neu", "Geändert", "Geprüft", "Freigabe" (siehe Mail-Matrix)
**Plus-Features:** Drag&Drop-Usability, Farbcode, Ein-Klick-Export als PDF-Archiv.

## A08 · Feinkonzept-Detail
**Datei:** `portal/feinkonzept-detail.html`
**Zweck:** Einzelansicht eines Feinkonzepts mit PDF-Viewer, Kommentarspalte, Versions­historie und Status-Button.
**Anforderung:** **MUSS — Anlage D zur LB**
**Rollen:** Admin, PL, Prüfer Bw, Beobachter Bw, Auditor
**Kernfunktionen:** Viewer (eingebettetes PDF) · Kommentarspalte · Versionsleiste · Status-Button mit Bestätigungs­dialog · Download
**DSGVO/Sicherheit:** jede Aktion mit User-ID und Zeitstempel versioniert, unveränderliche Historie.
**Mail-Trigger:** Statuswechsel (an alle Stakeholder gem. Matrix)
**Plus-Features:** 4-Augen-Freigabe optional, signierter PDF-Export mit Freigabe-Stempel.

## A09 · Seminarunterlagen-Bibliothek
**Datei:** `portal/seminarunterlagen.html`
**Zweck:** Hierarchische Ablage aller Seminarunterlagen nach Kurs/STS-Kategorie.
**Anforderung:** **MUSS — Anlage D zur LB · Seminarunterlagen Upload + Mail**
**Rollen:** Admin, PL (CRUD), Dozent (eigene Kurse), Prüfer Bw (lesen)
**Kernfunktionen:** Ordnerbaum STS-01/STS-02/A2/C0–C4/Inhouse · Upload/Neue Version · Download-Log · Volltext-Suche · Filter nach Datum/Ersteller
**DSGVO/Sicherheit:** Download-Log mit User-ID und Zeitstempel, signierte Downloads.
**Mail-Trigger:** Seminarunterlage neu/geändert (an BAIUDBw + Dozenten des Kurses)
**Plus-Features:** Volltext-Suche über PDFs, signierte Downloads, Versionsvergleich.

## A10 · Dozentenhandbuch
**Datei:** `portal/dozentenhandbuch.html`
**Zweck:** Zentrales, versioniertes Dozentenhandbuch mit aktueller Version + Archiv.
**Anforderung:** **MUSS — Anlage D zur LB · Dozentenhandbuch Upload/Verteilung**
**Rollen:** Admin, PL (CRUD), Dozent (lesen)
**Kernfunktionen:** aktuelle Version prominent · Archiv älterer Versionen · Änderungslog · Pflicht-Kenntnisnahme mit Quittierung
**DSGVO/Sicherheit:** Quittierung mit User-ID und Zeitstempel (Nachweis gelesen).
**Mail-Trigger:** Neue Version (an alle Dozenten + BAIUDBw)
**Plus-Features:** Pflicht-Quittierung mit Audit-Nachweis, Änderungs-Diff zwischen Versionen.

## A11 · Mail-Center
**Datei:** `portal/mail-center.html`
**Zweck:** Transparenter Verlauf aller Systemmails mit Filter und Re-Send-Option.
**Anforderung:** Plus-Feature (Transparenz, Auditierbarkeit)
**Rollen:** Admin (alle Mails), PL (eigene), Auditor (alle, lesen)
**Kernfunktionen:** Filter Zeitraum/Event/Empfänger · Preview je Mail · Re-Send · Export CSV · Zustell­status
**DSGVO/Sicherheit:** Mail-Inhalte werden nicht länger als 30 Tage gespeichert, Metadaten 1 Jahr.
**Mail-Trigger:** keine (reiner Audit-View)
**Plus-Features:** Zustellstatus (SMTP-Log), Re-Send, Volltext-Suche.

## A12 · Audit-Log
**Datei:** `portal/audit-log.html`
**Zweck:** Revisionssichere Timeline aller Systemaktionen für Auditoren und Admin.
**Anforderung:** Plus-Feature (Revisionssicherheit)
**Rollen:** Admin, Auditor
**Kernfunktionen:** Timeline · Filter User/Event/Datum · Export (CSV/JSON) · Unveränderbarkeit (Hash-Chain)
**DSGVO/Sicherheit:** Zugriff nur Admin + Auditor, Log selbst hash-verkettet (tamper-evident).
**Mail-Trigger:** keine
**Plus-Features:** Hash-Chain, Export in gerichts­verwertbarem Format.

## A13 · Rollen- & Rechteverwaltung
**Datei:** `portal/rollen-rechte.html`
**Zweck:** Self-Service-Verwaltung von Nutzern, Rollen und Zugriffs­rechten.
**Anforderung:** Plus-Feature (Self-Service für Bw-PL)
**Rollen:** Admin, Bw-PL (eigener Bereich)
**Kernfunktionen:** Nutzerliste · Rollenzuweisung · Rechte-Matrix · Einladungen · Deaktivieren
**DSGVO/Sicherheit:** jede Rechtsänderung geloggt + Mail an Betroffene.
**Mail-Trigger:** Rollenänderung (an User + Admin)
**Plus-Features:** Self-Service durch Bw-PL ohne Ticket beim AN, Rollenvorlagen.

## A14 · Einstellungen / DSGVO
**Datei:** `portal/einstellungen-dsgvo.html`
**Zweck:** DSGVO-Dashboard mit Löschfristen, Auftragsverarbeitung, Export-Funktionen.
**Anforderung:** Plus-Feature (DSGVO-Exzellenz)
**Rollen:** Admin, Auditor (lesen), jeder User (eigene Daten)
**Kernfunktionen:** Lösch­fristen-Konfiguration · AV-Vertrag-Einsicht · TOMs-Dokument · Art. 15/20-Export je User · Art. 17-Löschantrag
**DSGVO/Sicherheit:** ist selbst der DSGVO-Kontroll­punkt; Löschungen doppelt bestätigt.
**Mail-Trigger:** Löschantrag eingegangen (an Admin)
**Plus-Features:** Self-Service-Export, Löschfristen konfigurierbar, TOMs einsehbar.

---

# B) LMS (Anlage A 1.1.1.9)

## B01 · LMS Login
**Datei:** `lms/login.html`
**Zweck:** Authentifizierung für alle LMS-Rollen, SSO vorbereitet.
**Anforderung:** Plus-Feature (Sicherheit)
**Rollen:** alle
**Kernfunktionen:** E-Mail+Passwort · 2FA optional für Teilnehmer · SSO · Passwort-Reset
**DSGVO/Sicherheit:** wie Portal-Login.
**Mail-Trigger:** Login-Anomalie
**Plus-Features:** SSO vorbereitet, 2FA konfigurierbar je Rolle.

## B02 · Teilnehmer-Dashboard
**Datei:** `lms/teilnehmer-dashboard.html`
**Zweck:** Personalisierte Übersicht laufender Kurse mit Fortschritt und nächsten Terminen.
**Anforderung:** **MUSS — Anlage 7 · Lernfortschritt**
**Rollen:** Teilnehmer
**Kernfunktionen:** laufende Kurse · Fortschritts­balken · nächste Prüfung · Zertifikate · Empfehlungen
**DSGVO/Sicherheit:** Teilnehmer sieht ausschließlich eigene Daten, keine fremden PII.
**Mail-Trigger:** keine
**Plus-Features:** Adaptive Empfehlungen, Fortschritts­visualisierung, Offline-Download-Button.

## B03 · Kurskatalog
**Datei:** `lms/kurskatalog.html`
**Zweck:** Übersicht aller verfügbaren Kurse nach STS/A2/C0–C4 kategorisiert.
**Anforderung:** **MUSS — Anlage 7 · Kursverwaltung**
**Rollen:** Teilnehmer (Einschreibung), PL, Kursadmin
**Kernfunktionen:** Filter Kategorie/Dauer/Level · Kurs-Karte mit Kurzinfo · Einschreiben · Vorschau
**DSGVO/Sicherheit:** Einschreibungen werden nur mit Einwilligung erfasst.
**Mail-Trigger:** Einschreibung bestätigt (an Teilnehmer + Dozent)
**Plus-Features:** Empfehlungs-Algorithmus, Vorschau ohne Einschreibung.

## B04 · Kursansicht
**Datei:** `lms/kurs-ansicht.html`
**Zweck:** Strukturierte Kapitelansicht eines Kurses mit Fortschrittsanzeige je Lerneinheit.
**Anforderung:** **MUSS — Anlage 7**
**Rollen:** Teilnehmer, Dozent (lesen Fortschritt eigener Gruppe)
**Kernfunktionen:** Kapitelbaum · Medientyp-Badges (Video/Slide/PDF/Quiz) · Fortschritt je Kapitel · Navigation
**DSGVO/Sicherheit:** Fortschritt ist privat bis Teilnehmer ausdrücklich teilt.
**Mail-Trigger:** Kapitel abgeschlossen (optional, Digest)
**Plus-Features:** Badges je Medientyp, Lesezeichen, Notizen.

## B05 · Lerneinheit-Player
**Datei:** `lms/lerneinheit-player.html`
**Zweck:** Medienplayer für Video/Slide/PDF mit Notizen und Lesezeichen.
**Anforderung:** **MUSS — Anlage 7 · E-Learning-Inhalte**
**Rollen:** Teilnehmer
**Kernfunktionen:** Player Video/Slide · Kapitelmarken · Notizen · Lesezeichen · Transkript · Geschwindigkeit
**DSGVO/Sicherheit:** Notizen sind privat, Transkripte lokal generiert.
**Mail-Trigger:** keine
**Plus-Features:** Transkript (Barrierefreiheit), Lesezeichen, Geschwindigkeits­steuerung, Offline-Download.

## B06 · Interaktive Übung
**Datei:** `lms/interaktive-uebung.html`
**Zweck:** Hotspot-/Drag&Drop-/Szenario-Übung zwischen den formellen Tests.
**Anforderung:** Plus-Feature (explizit vom Kunden gewünscht)
**Rollen:** Teilnehmer
**Kernfunktionen:** Hotspot · Drag&Drop · Szenario-Fragen · Sofort-Feedback · unbegrenzte Wiederholung
**DSGVO/Sicherheit:** Übungs­ergebnisse werden nicht bewertet, nur für Fortschritt genutzt.
**Mail-Trigger:** keine
**Plus-Features:** Sofort-Feedback, adaptive Schwierigkeit, kein Prüfungs­druck.

## B07 · Prüfungstrainer (STS V2 Einbettung)
**Datei:** `lms/pruefungstrainer.html` · Vendor: `vendor/STS-Pruefungstrainer-V2.html`
**Zweck:** Eingebetteter STS-Prüfungstrainer V2 als Vorbereitung auf die STS-Zertifizierung.
**Anforderung:** Plus-Feature (bestehendes Asset, beweist Reifegrad)
**Rollen:** Teilnehmer
**Kernfunktionen:** realitätsnahe Fragen · Zeitsimulation · Auswertung · Wiederholung schwacher Themen · Trainer-Modus vs Prüfungs-Modus
**DSGVO/Sicherheit:** Ergebnisse bleiben lokal beim Teilnehmer, Teilung nur freiwillig.
**Mail-Trigger:** keine
**Plus-Features:** seit Jahren erprobt, adaptive Wiederholung, kein echter Prüfungs­druck.
**Wrapper-Anpassung:** Light-Theme, `#1F4FBF`-Akzent, ABC Schengen, Header/Footer aus Layout-Shell.

## B08 · Zwischentest
**Datei:** `lms/zwischentest.html`
**Zweck:** Kurze Wissensüberprüfung zwischen Kapiteln mit Sofort-Feedback.
**Anforderung:** **MUSS — Anlage 7 · Zwischentests**
**Rollen:** Teilnehmer
**Kernfunktionen:** zeitgesteuert · Multiple-Choice · Sofort-Feedback · Wiederholungs­option
**DSGVO/Sicherheit:** Ergebnisse privat, keine Weitergabe ohne Einwilligung.
**Mail-Trigger:** keine
**Plus-Features:** unbegrenzte Wiederholung, Erklärtexte bei falschen Antworten.

## B09 · Abschlusstest
**Datei:** `lms/abschlusstest.html`
**Zweck:** Kurs-Abschlusstest mit Teilnahme­nachweis, klare Abgrenzung zur LBA-A2-Prüfung.
**Anforderung:** **MUSS — Anlage 7 · Abschlusstests** + **KRITISCH: LBA-Abgrenzung**
**Rollen:** Teilnehmer
**Kernfunktionen:** Prüfungs­modus · Zeitlimit · Auswertung · Teilnahme­zertifikat
**DSGVO/Sicherheit:** Ergebnisse bleiben beim AN, werden nicht an Dritte übermittelt.
**Mail-Trigger:** Abschluss erreicht (an Teilnehmer + Dozent)
**Plus-Features:** Teilnahme­zertifikat mit Prüflink, kein Ersatz für LBA-Prüfung.
**Pflicht-Einblendung:** Hinweis auf LBA-A2-Prüfung gem. CLAUDE.md §11.

## B10 · Mein Fortschritt
**Datei:** `lms/mein-fortschritt.html`
**Zweck:** Detaillierte Fortschritts­ansicht für Teilnehmer mit Lernzeit und Wiederholungen.
**Anforderung:** **MUSS — Anlage 7 · Lernfortschrittsverfolgung**
**Rollen:** Teilnehmer
**Kernfunktionen:** Fortschritts­balken je Kurs/Kapitel · Lernzeit total · Stärken/Schwächen · Empfehlungen
**DSGVO/Sicherheit:** nur eigene Daten, Löschung jederzeit möglich.
**Mail-Trigger:** keine
**Plus-Features:** Stärken-/Schwächen-Analyse, adaptive Lernpfad-Empfehlungen.

## B11 · Zertifikate
**Datei:** `lms/zertifikate.html`
**Zweck:** Übersicht und Download signierter Teilnahme­zertifikate.
**Anforderung:** **MUSS — Anlage 7 · Zertifikatsausgabe**
**Rollen:** Teilnehmer
**Kernfunktionen:** Zertifikatsliste · PDF-Download · Prüflink (QR) · Gültig­keit
**DSGVO/Sicherheit:** signiert per digital signature, verifizierbar über Prüflink.
**Mail-Trigger:** neues Zertifikat ausgestellt (an Teilnehmer)
**Plus-Features:** Digital signed, QR-Prüflink, öffentlich verifizierbar (ohne Login).
**Wichtig:** deutlich ausweisen "Teilnahme­zertifikat, ersetzt keine behördliche Prüfung".

## B12 · Dozent-Gruppen-Ansicht
**Datei:** `lms/dozent-gruppen.html`
**Zweck:** Übersicht aller eigener Lern­gruppen mit Fortschritt und Feedback­option.
**Anforderung:** **MUSS — Anlage 7 · Dozentenrolle**
**Rollen:** Dozent
**Kernfunktionen:** Gruppen­liste · Fortschritt je Teilnehmer · Kommentar/Feedback · Nacharbeits­empfehlung
**DSGVO/Sicherheit:** Dozent sieht nur eigene Gruppen, keine fremden.
**Mail-Trigger:** Feedback an Teilnehmer (optional)
**Plus-Features:** Gruppen-Analytics, gezielte Nacharbeits­empfehlungen.

## B13 · Kursadmin — Baukasten
**Datei:** `lms/kursadmin-baukasten.html`
**Zweck:** Drag&Drop-Kursbaukasten zur Erstellung und Pflege von Kursen durch GDDC-Kursadmin.
**Anforderung:** **MUSS — Anlage 7 · Kursverwaltung**
**Rollen:** Kursadmin
**Kernfunktionen:** Kapitel Drag&Drop · Medien-Upload · Test-Editor · Vorschau · Veröffentlichen
**DSGVO/Sicherheit:** Entwurfs­stand bleibt privat bis veröffentlicht.
**Mail-Trigger:** Kurs veröffentlicht (an eingeschriebene Teilnehmer)
**Plus-Features:** Versionierung von Kursen, A/B-Vergleich, Wieder­verwendung von Kapiteln.

## B14 · Bw-Supervisor — KPI-Board
**Datei:** `lms/supervisor-kpi.html`
**Zweck:** Aggregierte, anonymisierte Kennzahlen zur Lernfortschritts­übersicht für Bw-Supervisor.
**Anforderung:** Plus-Feature (Bw-Transparenz bei DSGVO-Wahrung)
**Rollen:** Bw-Supervisor
**Kernfunktionen:** aggregierte KPIs · Gruppen­vergleich · Zeit­verlauf · Export
**DSGVO/Sicherheit:** Daten auf k-Anonymity (k ≥ 5) aggregiert, keine Einzelperson identifizierbar.
**Mail-Trigger:** keine
**Plus-Features:** k-Anonymity-Garantie, dennoch aussagekräftige Führungsinformation.

## B15 · DSGVO-Center
**Datei:** `lms/dsgvo-center.html`
**Zweck:** Self-Service für Betroffenenrechte nach DSGVO (Auskunft, Export, Löschung).
**Anforderung:** Plus-Feature (DSGVO-Exzellenz)
**Rollen:** alle User (eigene Daten)
**Kernfunktionen:** Art. 15 Auskunft · Art. 20 Export (JSON/CSV) · Art. 17 Löschung · Einwilligungen verwalten
**DSGVO/Sicherheit:** ist selbst das Self-Service-Werkzeug; Löschungen mit Bestätigung.
**Mail-Trigger:** Löschantrag gestellt (an Admin), Export bereitgestellt (an User)
**Plus-Features:** Self-Service ohne Kontakt zum Support, direkte Daten­ausgabe.

## B16 · A2-Prüfung LBA-Hinweisseite
**Datei:** `lms/a2-pruefung-lba-hinweis.html`
**Zweck:** Explizite Abgrenzung Trainings BW ↔ LBA-A2-Prüfung mit Erklärung, FAQ, Checkliste.
**Anforderung:** **KRITISCH — Abgrenzung gem. CLAUDE.md §11**
**Rollen:** Teilnehmer
**Kernfunktionen:** Erklärtext · rechtliche Grundlage · Link-Platzhalter zum LBA-Tool · Vorbereitungs-Checkliste · FAQ
**DSGVO/Sicherheit:** keine personenbezogenen Daten.
**Mail-Trigger:** keine
**Plus-Features:** transparenz­stiftend, FAQ beugt Missverständnissen vor.

---

# C) Übersicht Mail-Templates (eigene "Screens" in der PDF-Anlage)

Jedes Mail-Template als eigener kleiner Screenshot (ca. halbe Seite) in der PDF-Anlage:

- M01 · Dozent neu angelegt
- M02 · Dozent geändert
- M03 · Neuer Nachweis hochgeladen
- M04 · Zertifikat läuft ab (90/60/30 d)
- M05 · Feinkonzept Status "Neu"
- M06 · Feinkonzept Status "Geändert"
- M07 · Feinkonzept Status "Geprüft"
- M08 · Feinkonzept Status "Freigabe"
- M09 · Dozentenhandbuch neue Version
- M10 · Seminarunterlage neu/geändert
- M11 · Rollenänderung
- M12 · Login-Anomalie

Dateien: `assets/mails/M01_dozent-neu.html` … `M12_login-anomalie.html`
Layout: GDDC-Briefbogen-Optik, Deep-Link, DSGVO-Footer, Unsubscribe (nur bei Nicht-Pflicht-Mails).

---

# D) Zählung

- **Portal-Views:** 14 Screenshots
- **LMS-Views:** 16 Screenshots
- **Mail-Templates:** 12 Screenshots
- **Summe:** ≈ 42 Screenshots

Realistisch kommen wir auf **~50 Seiten Einreichungs-Material** insgesamt (inkl. Cover, Inhaltsverzeichnis, Texte).
