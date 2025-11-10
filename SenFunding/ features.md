# Features & Tools

## Lead-Management & CMS
- Formular auf Public Site → Leads werden automatisch in Datenbank (Supabase) gespeichert  
- Admin UI unter `/admin`: Ansicht Leads, Filter, Status (z. B. „Kontakt aufgenommen“, „Workshop gebucht“, „Paket gekauft“)  
- Exportfunktion: CSV/Excel für Förderberatung, Reporting  
- Rollen: Admin, Team-User, Viewer

## Förder-Tool / Digital-Check
- Interaktives Widget: 5-7 Fragen → Ausgabe einer „Förder-Stufe“ (1/2/3) mit kurzer Erklärung  
- PDF-Download: „Förder-Fit Report“ mit Logo, Namen Firma, Ergebnis + Empfehlung  
- Tracking: Ausfüllrate, Conversion Funnel (Lead → Workshop → Auftrag)

## Produkt-Pakete & Bezahlung
- Integration mit SenCommerce (Stripe)  
- Preismodelle: Basis, Business Automation, Smart Company, AI Lab  
- Zahlung: Sofortzahlung oder Raten (optional)  
- Bei Kauf: automatischer Workflow Trigger (E-Mail + Projektstart)  

## Förderbibliothek & Blog
- Artikel-Verzeichnis + Downloadables (PDFs, Checklisten)  
- Filter & Tags: Branche, Förderhöhe, Thema  
- Autor: Team oder Gastbeiträge (z. B. Förderberatung, Tech)  
- SEO-optimiert: klare Meta-Daten, strukturierte Inhalte  

## Partner-Portal / Freelancer-Netzwerk
- Bewerbungsformular für Freelancer („Vibe-Coder“, Designer, Förderberater)  
- Profil-Mgmt: Name, Skills, Verfügbarkeit, Stundensatz  
- Matching-Dashboard (zukünftig) – interne Version für Team zur Zuweisung von Auftrag/Freelancer

## Tracking & Reporting
- Analytics: PostHog oder Google Analytics 4  
- Dashboard in Admin UI: Leads pro Monat, Conversion, Paketverkäufe, Website-Traffic  
- Projekt-Workflow-Statistiken: Anzahl Starter-Workshops → Anzahl Aufträge → Umsatz

## Sicherheits & Compliance
- DSGVO konform: Consent Banner, Datenverschlüsselung in DB, Rollen-Rechte  
- Backup & Monitoring: tägliche DB-Backups, Fehler-Logging  
- Login Bereich (Admin): 2FA Unterstützung  

## Erweiterbare Features (Roadmap)
- White-Label Dashboard für Kunden (Status: Antrag gestellt, Umsetzung läuft, Nachweise)  
- API-Anbindung Förderprogramme + Datenbankautomatisierung (z. B. sonsicht „Förderdatenbank“ automatisch aktualisiert)  
- Chatbot-Assistent (intern): „Welches Förderprogramm passt zu mir?“  
- Automatisierte Nachweiserstellung (PDF) für Förderprogramme  
- Franchise/Partner-Dashboard: Lizenznehmer sehen ihre Region/Kunden