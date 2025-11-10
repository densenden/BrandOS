# Spec Requirements: Franchise/Partner-Dashboard

## Initial Description
Franchise/Partner-Dashboard: Lizenznehmer sehen ihre Region/Kunden

## Requirements Discussion

### First Round Questions

**Q1:** I assume "Lizenznehmer" (licensees) are franchise partners or regional partners who have been granted access to manage customers in their assigned region. Is that correct, or are they a different type of user?

**Answer:** Ja — Lizenznehmer = Franchise- oder Regionalpartner, denen das Recht gegeben wird, Kunden/Projekte in einem bestimmten Gebiet zu betreuen. Sie sind eine andere Nutzerklasse als "Kunde" oder "Admin". Klare Definition: Lizenznehmer (Partner) vs. Endkunde vs. Firmen-Admin.

**Q2:** I'm thinking regions are defined geographically (e.g., postal codes, cities, states) and assigned by admins. Should we support one region per licensee, or can a licensee manage multiple regions?

**Answer:** Ja: Regionen definiert z. B. über Postleitzahlen, Städte oder Bundesländer ist sinnvoll. Admin sollte die Regionen definieren und vergeben können. Empfehlung: Flexibel - In v1 pro Lizenznehmer eine Region zuordnen (sauber & einfach). In späteren Versionen dann Mehrfachzuweisung erlauben (z. B. "Regionen: PLZ-Bereich 60xxx, 61xxx und 64xxx").

**Q3:** I assume licensees should see customer information (name, company, contact details, status, maybe revenue) for customers in their region. Is that correct, or should they only see customers they've personally acquired?

**Answer:** Ja: Lizenznehmer sollten die Kunden in ihrem Bereich sehen — sprich: Name, Firma, Kontakt, Status, Umsatz etc. Empfehlung: In v1 - ja, "nur die, die ihnen zugewiesen sind" – damit Datenhoheit gewährleistet ist und Datenschutz/Grenzen klar bleiben. Später kannst Du Pooling ermöglichen ("alle Kunden in meiner Region sehen"), wenn gewünscht. Wichtig: Lizenznehmer sehen nicht alle Kunden des Netzwerks (nur ihren Bereich).

**Q4:** I'm thinking the dashboard should show metrics like customer count, leads, conversion rates, and revenue for their region. Should we also include filtering/search capabilities and export functionality (CSV/Excel)?

**Answer:** Ja: Dashboard sollte Metriken enthalten wie: Anzahl Leads, Conversion Rate (Leads → Kunden), Umsatz pro Kunde, ggf. durchschnittlicher Paketwert. Ja: Filter / Suche (z. B. nach Monat, Status, Region) sind sehr hilfreich und Standard in Franchise-Management Tools. Ja: Exportfunktion (CSV/Excel) ist sinnvoll, insbesondere für Berichterstattung oder eigene Analyse. Empfehlung: In V1: Basis-Dashboard + Standardfilter + Export. Erweiterung später: Drill-down, Kartenansicht, Benchmarking.

**Q5:** I assume licensees have view-only access to customer data, with no ability to edit customer information. Is that correct, or should they be able to create/manage leads in their region?

**Answer:** Empfehlung für V1: Lizenznehmer haben primär View-Zugriff auf Kunden in ihrer Region; keine Bearbeitung wichtiger Kern-Kundendaten (z. B. Status, Vertragsbedingungen) sofern dies nicht in Deinem Geschäftsmodell vorgesehen ist. Optional: Lizenznehmer dürfen Leads erfassen/zuweisen – das kann sinnvoll sein, wenn sie aktiv akquirieren dürfen. Wenn Du aber volle Kontrolle über Data Governance und Prozessqualität haben willst, dann in V1 eher kein Edit für kritische Felder. Skalierend: In späterer Version kannst Du Rollen differenzieren: Lead-Erfassung, Kunden-Betreuung, Reporting.

**Q6:** I'm thinking this dashboard should be separate from the main admin dashboard but use similar authentication (roles: Admin, Team-User, Licensee). Should licensees have their own login area, or should they access it through the existing admin system?

**Answer:** Empfehlung: Lizenznehmer bekommen eigene Login-Bereich, separiert von Hauptadmin (z. B. via Subdomain partner.foerderwerk.org oder unter "/partner-login") – dadurch User Experience klar getrennt. Authentifizierung und Rollen sollten über dasselbe Auth-System laufen (z. B. Supabase Auth mit Rollen: Admin, Team-User, Licensee). Das erleichtert Entwicklung und Maintenance, bleibt aber logisch getrennt.

**Q7:** I assume this feature should integrate with the existing lead management system and customer database. Should licensees see real-time data, or is periodic sync acceptable?

**Answer:** Empfehlung: So nah wie möglich an Echtzeitdaten – z. B. Aktualisierung bei Lead/Vertrag sofort. Real-Time erhöht Transparenz und Wertgefühl. Franchise-Management Systeme nutzen genau das. Wenn technische oder Ressourcenaufwand hoch sind, kann initial auch ein "Fast-Realtime" Ansatz gehen (z. B. alle 15–60 Minuten Sync). Wichtig: keine stundenlangen Verzögerungen, damit Partner sich nicht im Stich gelassen fühlen.

**Q8:** Are there any specific features or capabilities that should be explicitly excluded from this initial version? (e.g., cross-region visibility, licensee-to-licensee communication, commission tracking)

**Answer:** Um Komplexität im ersten Release niedrig zu halten, folgende Features freiwillig ausklammern:
- Lizenznehmer-übergreifende Sichtbarkeit ("Licensee A sieht Licensee B's Kunden") → Datenschutz/Risiko
- Lizenznehmer-zu-Lizenznehmer Kommunikation/Chat (kann später als Community-Feature kommen)
- Komplexe Provisions-/Royalty-Berechnung (falls noch nicht relevant)
- Vollständige Onboarding/Training LMS für Lizenznehmer (kann später)
- Multi-Region-Verwaltung pro Lizenznehmer (erst Region pro Licensee)
- Offline/Native App – Web-Portal reicht initial

### Follow-up Questions

**Follow-up 1:** Customer Assignment - How are customers assigned to licensees?

**Answer:** Kunden werden primär automatisch dem Lizenznehmer zugewiesen, der für die entsprechende Region zuständig ist (z. B. Postleitzahl, Stadt-Mapping). Es besteht die Möglichkeit der manuellen Zuweisung durch Admins, z. B. wenn ein Lizenznehmer jemanden akquiriert außerhalb der automatischen Region oder wenn Umverteilung notwendig ist. Wenn ein Lizenznehmer den Kunden persönlich akquiriert, sollte das System diese Zuordnung erkennen oder der Lizenznehmer einen Lead einreichen können → dann wird der Lead ihm zugeordnet. Vorteile: Klarheit über Zuständigkeit, volle Transparenz, wenig Konflikt-potenzial.

**Follow-up 2:** Lead Creation & Workflow - Should licensees be able to create leads, and how should they be handled?

**Answer:** Lizenznehmer dürfen Leads erstellen, wenn das Geschäftsmodell vorsieht, dass sie aktiv akquirieren. Diese Leads werden automatisch dem Lizenznehmer zugewiesen, der sie erstellt hat (sofern keine Region-Konflikte bestehen). Gleichzeitig sind diese Leads sichtbar für Admins im Dashboard (z. B. im Lead-Pool) zur Review oder Zuweisung, falls Region nicht klar ist oder eine manuelle Umschichtung erfolgen soll. Der Workflow für Lizenznehmer-Leads sollte identisch oder nahezu identisch sein wie die Leads über das öffentliche Formular (vom Erstanruf über Workshop bis Auftragsstatus) damit das Reporting konsistent bleibt. Admins haben die Möglichkeit, Leads umzuleiten/umzuteilen, wenn z. B. ein Lizenznehmer überlastet ist oder Region geändert wurde.

**Follow-up 3:** Region Definition - What format should we support for region definition?

**Answer:** Region kann definiert werden in mehreren Formaten, um flexibel zu bleiben:
1. Postleitzahl-Bereiche (z. B. "60xxx-64xxx")
2. Städte/Kreise ("Frankfurt am Main", "Darmstadt")
3. Bundesländer / "Landkreise" ("Hessen", "Bayern")
4. Optional: Custom-Gebiete (z. B. geografische Polygone für Sonderregionen) – aber für Initialversion kann das komplex sein.
Admins sollten in /admin neue Regionen anlegen können mit Definition (PLZ-Range OR Stadt OR Bundesland) und diese Regionen einem Lizenznehmer zuweisen. Lizenznehmer erhält eine oder mehrere Regionen – Empfehlung: In V1 starten mit eine Region pro Lizenznehmer, mit Ausbauoption zu mehreren Regionen später.

**Follow-up 4:** Existing Code Reference - Are there existing features we should reference?

**Answer:** Falls bereits ein Lead-Management / Kunden-Komponenten vorhanden ist, sollte das Feature auf /admin Dashboard und Lead-Management Seiten integriert werden. Es macht Sinn, Referenzfunktionen aus dem bestehenden System zu verwenden, z. B.:
- /admin/leads Liste
- /admin/customers Kundenmanagement
- Auth/Role-System (Admin, Team-User)
Für Lizenznehmer-Dashboard wäre eine neue Rolle "Licensee" mit eigener UI erforderlich, die aber dieselben Datenbank-Tabellen verwendet. Empfehlungsweise: keine komplett neue Datenstruktur aufsetzen, sondern Erweiterung der bestehenden Entities (Leads, Customers, Regions, Users) – damit Konsistenz gewährleistet ist.

### Existing Code to Reference

**Similar Features Identified:**
- Feature: Admin Dashboard - Path: `/admin`
- Feature: Lead Management - Path: `/admin/leads` (or similar)
- Feature: Customer Management - Path: `/admin/customers` (or similar)
- Components to potentially reuse: Lead list components, customer list components, filter/search functionality, export functionality
- Backend logic to reference: Existing lead management logic, customer management logic, authentication/authorization system
- Database entities to extend: Leads, Customers, Users (add Licensee role and Region relationship)

## Visual Assets

### Files Provided:
- `Screenshot 2025-11-09 at 09.54.49.png`: Typography, color palette, and mood board reference
- `Screenshot 2025-11-09 at 09.55.12.png`: Typography, color palette, and mood board reference

### Visual Insights:
- Design direction: Typography and color palette reference for dashboard design
- Mood board: Visual style guide for the licensee dashboard interface
- Design consistency: Should align with existing design system (Inter font, Major Mono Display for headlines, gold accent color #D7A94B)
- Fidelity level: Design reference/mood board (not detailed mockups)

## Requirements Summary

### Functional Requirements

**User Management:**
- New user role: "Licensee" (Franchise/Regional partners)
- Separate login area for licensees (subdomain or `/partner-login`)
- Same authentication system (Supabase Auth) with role-based access
- Licensees are separate user class from Customers and Admins

**Region Management:**
- Admin-defined regions with multiple format support:
  - Postal code ranges (e.g., "60xxx-64xxx")
  - Cities/Kreise (e.g., "Frankfurt am Main")
  - States/Bundesländer (e.g., "Hessen")
- One region per licensee in V1 (expandable to multiple regions later)
- Admin interface in `/admin` to create and assign regions

**Customer Assignment:**
- Automatic assignment based on region (postal code, city mapping)
- Manual assignment by admins (for out-of-region acquisitions or redistribution)
- Acquisition-based assignment (when licensee acquires customer)
- Licensees see only customers assigned to them (not all customers in region)

**Dashboard Features:**
- Metrics display: Lead count, conversion rates, revenue per customer, average package value
- Customer list view: Name, company, contact, status, revenue
- Filtering: By month, status, region
- Search functionality
- Export: CSV/Excel export for reporting

**Lead Management:**
- Licensees can create leads (if business model allows active acquisition)
- Leads automatically assigned to creating licensee (if no region conflicts)
- Leads visible to admins in lead pool for review/assignment
- Same workflow as public site leads (from initial contact → workshop → order status)
- Admin ability to reassign/redirect leads

**Permissions:**
- View-only access to customer data (no editing of core customer data like status, contract terms)
- Optional: Lead creation capability for licensees
- No cross-licensee visibility

**Data Sync:**
- Real-time or near real-time data (15-60 minute sync acceptable if real-time not feasible)
- Integration with existing lead management and customer database
- Use same database tables (extend existing entities, don't create new structure)

### Reusability Opportunities

**Components to Reuse:**
- Lead list components from `/admin/leads`
- Customer list components from `/admin/customers`
- Filter/search functionality from existing admin dashboard
- Export functionality (CSV/Excel) from existing admin system
- Authentication components (extend with Licensee role)

**Backend Patterns to Investigate:**
- Existing lead management logic
- Customer management logic
- Role-based access control patterns
- Region/customer assignment logic

**Database Entities to Extend:**
- Users table: Add "Licensee" role
- Leads table: Add licensee assignment field
- Customers table: Add licensee assignment field
- New Regions table: Store region definitions and assignments
- Extend existing relationships rather than creating new structure

### Scope Boundaries

**In Scope (V1):**
- Licensee user role and authentication
- Separate login area for licensees
- Region management (admin-defined, one region per licensee)
- Customer visibility (only assigned customers)
- Dashboard with metrics, customer list, filters, search, export
- Lead creation by licensees (optional, if business model allows)
- Automatic and manual customer assignment
- Real-time or near real-time data sync
- Integration with existing admin dashboard and lead management

**Out of Scope (V1):**
- Cross-licensee visibility (Licensee A cannot see Licensee B's customers)
- Licensee-to-licensee communication/chat
- Complex commission/royalty calculation
- Full onboarding/training LMS for licensees
- Multi-region management per licensee (one region per licensee in V1)
- Native/mobile app (web portal only)
- Custom geographic territories (polygons) - keep simple in V1
- Offline functionality

### Technical Considerations

**Integration Points:**
- Extend existing `/admin` dashboard structure
- Integrate with existing lead management system
- Use existing customer database structure
- Extend authentication system with Licensee role
- Reuse existing filter/search/export components

**Existing System Constraints:**
- Must work with existing Supabase database structure
- Must integrate with existing authentication (Supabase Auth or NextAuth.js)
- Should follow existing admin dashboard patterns
- Must maintain data consistency with existing lead/customer management

**Technology Preferences:**
- Next.js 14+ (App Router)
- TypeScript
- Supabase (database and auth)
- Tailwind CSS with existing design system
- shadcn/ui components
- Extend existing entities rather than creating new structure

**Similar Code Patterns to Follow:**
- Admin dashboard structure (`/admin`)
- Lead management patterns (`/admin/leads`)
- Customer management patterns (`/admin/customers`)
- Role-based access control patterns
- Filter/search/export patterns from existing admin system

