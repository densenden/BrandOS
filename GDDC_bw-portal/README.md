# GDDC UAS-Ausbildungsportal

Klickbare HTML-Demo für die Eignungsprüfung Ausschreibung **BAIUDBw 6003003515** — Basisausbildung an marktverfügbaren Kleindrohnen (~18,5 Mio € Rahmenvertrag, 4 Jahre).

**Bieter:** German Dynamic Drone Center GmbH (GDDC), Kiel  
**Kriterien:** A 1.1.1.7 Informationsportal · A 1.1.1.9 LMS/E-Learning · A 1.1.1.10 Schulungsunterlagen

---

## Schnellstart

Öffne `index.html` im Browser — kein Server erforderlich (`file://`-Protokoll).

| Bereich | Einstieg |
|---|---|
| **Demo-Hub** | `index.html` |
| **Informationsportal** | `portal/login.html` |
| **Lernportal (LMS)** | `lms/login.html` |

---

## Was ist das hier?

Diese Demo zeigt zwei vollständig navigierbare Mock-ups:

**Informationsportal** — Verwaltungssystem für:
- Dozentenverwaltung mit Qualifikationsnachweisen und SHA-256-Integritätsprüfung
- Feinkonzept-Workflow (Neu → Geändert → Geprüft → Freigabe)
- Dozentenhandbuch und Seminarunterlagen-Bibliothek
- Audit-Log, Rollen-/Rechteverwaltung, DSGVO-Center, Mail-Center

**Lernportal (LMS)** — E-Learning-Plattform für:
- STS-01, STS-02, A2-Vorbereitung, C0–C4 Regulatorik
- Interaktive Übungen (Hotspot, Drag & Drop, Szenario-Simulator)
- STS-Prüfungstrainer V2 (bestehendes GDDC-Asset, belegt Reifegrad)
- Lernfortschritt, Zertifikate, Supervisor-KPIs (anonymisiert)

---

## Struktur

```
GDDC_bw-portal/
├── index.html              # Demo-Hub
├── portal/                 # 14 Informationsportal-Views
├── lms/                    # 16 LMS-Views
├── shared/                 # CSS, JS, Fonts, Logos
├── assets/
│   ├── dummy-*.json        # Testdaten
│   └── mails/              # 12 HTML-Mail-Previews
├── docs/                   # Konzeptdokumente (Anlage A1.1.1.7/9/10)
└── vendor/                 # STS-Prüfungstrainer V2 (GDDC-Original)
```

---

## Tech-Stack

Pure HTML + CSS + Vanilla JS. Keine Abhängigkeiten, kein Build-Schritt.  
Fonts: ABC Schengen Variable (lokal). Akzentfarbe: `#1F4FBF`.

---

## Compliance

- DSGVO: Art. 6 Abs. 1 lit. b · Serverstandort Deutschland · ISO 27001
- VS-NfD-**geeignet** (nicht zertifiziert)
- Keine echten Personendaten · Alle Inhalte sind Dummy-Daten

---

*GDDC GmbH · Kiel · Stand April 2026 · Ausschreibung 6003003515*
