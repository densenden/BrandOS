# GDDC Academy — Public Site

Öffentliche Lernplattform der GDDC Academy. Frischer Next.js 15 / React 19 / TypeScript-Aufsatz, Brand-konform mit dem GDDC Design-System (`@gddc/ui`), Single-Sign-On gegen die LINK-Suite (Supabase Auth), Mail-Versand über Resend.

> **Source-of-Truth:** [PRD 81 — Academy Public](../GDDC_Link/prds/81_academy_public.md) (Frontend) und [PRD 80 — Academy Admin](../GDDC_Link/prds/80_academy_admin.md) (Backend in LINK). Beide nutzen dieselbe Supabase-DB.

**Status:** Scaffolding 2026-05-12 · **Owner:** Denis · **Deploy:** Vercel → `academy.gddc-sh.de`

---

## Architektur in einem Satz

Next.js 15 App Router auf Vercel, SSO gegen LINK via Supabase Auth, gemeinsame Datenbank, **eigene Teilnehmer-Tabelle** `academy_participant` (getrennt von `res_partner`/`employees`), Mails über Resend, Video-Streaming Bunny.net (EU), Brand aus `@gddc/ui`.

---

## Routen-Übersicht

```
/                          Landing (Hero + Kurs-Cards + Termine + Testimonials + FAQ-Teaser)
/programme                 Kurskatalog (Filter: Kategorie, Niveau, Zertifikat)
/programme/<code>          Programm-Detail (Curriculum, Termine, Dozenten, Preise)
/termine                   Termin-Slider mit Filter
/anmelden/<channel-slug>   Anmeldeformular
/login                     Magic-Link
/dashboard                 Lerner-Hub (eingeloggt)
/lernen/<channel>/<slide>  Slide-Player (eingeloggt)
/tests/<channel>/<slide>   Test-View (eingeloggt)
/pruefungstrainer/<code>   STS-Prüfungstrainer V2 Embed
/zertifikate               Eigene Zertifikate (eingeloggt)
/verify/<code>             Public-Verify-Endpoint (kein Auth)
/dozent                    Dozenten-Self-Service
/help                      Help-Hub
/help/faq                  Häufige Fragen
/help/glossar              Glossar (A2, STS, LUC, SORA, …)
/help/lba-vs-a2            LBA-Abgrenzung
/help/datenschutz          Datenschutz
/help/impressum            Impressum
/help/agb                  AGB
/help/kontakt              Kontaktformular
```

---

## Tech-Stack

- **Framework:** Next.js 15 (App Router), TypeScript 5
- **UI:** Tailwind CSS + `@gddc/ui` (Brand-Manual)
- **Auth:** Supabase Auth (Magic-Link, optional Passwort, MFA für BW-Routen)
- **Datenbank:** Supabase Postgres `GDDC_Tasks` (geteilt mit LINK; Tabelle `academy_participant` ist Public-Site-eigen)
- **Mail:** Resend (Domain `link.gddc-sh.de`, gebrandete Templates)
- **Bezahlung:** Stripe (Checkout über PRD 76)
- **Video:** Bunny.net Stream (EU-Region)
- **PDF:** PDF.js inline
- **Analytics:** Plausible (cookieless, EU-gehostet)
- **Hosting:** Vercel
- **CI:** GitHub Actions (lint, type-check, e2e Smoke-Test, Lighthouse-Budget)

---

## Lokal starten

```bash
pnpm install
cp .env.example .env.local        # Werte ausfüllen (Supabase, Resend, Stripe)
pnpm dev                          # Default-Port 3000
```

### Wichtige Environment-Variablen

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
RESEND_API_KEY=...
RESEND_DEFAULT_FROM="GDDC Academy <academy@link.gddc-sh.de>"
STRIPE_PUBLISHABLE_KEY=...
STRIPE_SECRET_KEY=...
NEXT_PUBLIC_SITE_URL=https://academy.gddc-sh.de
PLAUSIBLE_DOMAIN=academy.gddc-sh.de
```

---

## Deployment Vercel

1. Vercel-Projekt anlegen (`GDDC Academy Public`), Team `GDDC`.
2. Repository `sen_dev/GDDC_Academy` als Git-Quelle verknüpfen, Branch `main` für Production.
3. Environment-Variablen siehe oben (Vercel UI → Settings → Environment Variables).
4. Custom Domain: `academy.gddc-sh.de` über CNAME auf `cname.vercel-dns.com`.
5. Optional zweite Domain `bw-portal.gddc-sh.de` für die BW-Variante mit derselben Codebase + Middleware-Token-Override.
6. Resend-Domain `link.gddc-sh.de` (bestehend) gemeinsam mit LINK.
7. SPF/DKIM/DMARC-Records bei Strato (Domain-Registrar) — bei Resend dokumentiert.

Siehe `vercel.json` für Build-Settings und `app/middleware.ts` für die Domain-Erkennung.

---

## Help, FAQ und Info-Seiten

- `/help` — Help-Hub mit Karten-Layout, verlinkt FAQ, Glossar, LBA-Abgrenzung, Kontakt.
- `/help/faq` — Strukturierte FAQ in Sektionen (Anmeldung, Lernen, Tests, Zertifikate, BW-Spezial).
- `/help/glossar` — Begriffe aus Drohnen-Regulatorik (A1/A2/A3, STS, BVLOS, LUC, SORA, SAIL, GRB, KRITIS, …).
- `/help/lba-vs-a2` — verbindliche LBA-Abgrenzungs-Hinweisseite (Pflicht aus PRD 81 Section 3.5).
- `/help/datenschutz` — DSGVO-Hinweise, Verantwortlicher, Betroffenenrechte.
- `/help/impressum` — TMG §5.
- `/help/agb` — AGB.
- `/help/kontakt` — Kontaktformular + Anlaufstellen.

---

## Sicherheits-Notizen

- BW-Inhalte (`gddc_segment='BW'`) sind **nicht** auf der zivilen Site erreichbar.
- BW-Variante `bw-portal.gddc-sh.de` ist eine eigene Vercel-Deployment-Spalte mit MFA-Pflicht und striktem Audit-Log.
- Verify-Endpoint `/verify/<code>` ist anonym aufrufbar, gibt aber nur datenminimierte Felder zurück.
- Magic-Links sind HMAC-signiert (Resend + Custom-Token) mit 30-Minuten-TTL.

---

## Verlinkte Quellen

- [PRD 80 — Academy Admin (Backend in LINK)](../GDDC_Link/prds/80_academy_admin.md)
- [PRD 81 — Academy Public (diese Site)](../GDDC_Link/prds/81_academy_public.md)
- [Dozentenhandbuch v1.0](../GDDC_Link/docs/handbook/dozentenhandbuch_v1.0.md)
- [Brand-Manual (PRD 50)](../GDDC_Link/prds/50_brand_manual.md)
