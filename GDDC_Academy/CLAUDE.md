# GDDC Academy — Public-Site Projekt-Master

> **Projektname:** GDDC Academy — Public Site (Teilnehmer-Site)
> **Repo-Pfad:** `/Users/densen/Dropbox/sen_dev/GDDC_Academy/`
> **Deployment:** Vercel → `academy.gddc-sh.de` (zivil) + `bw-portal.gddc-sh.de` (BW-Variante, gleiche Codebase, Middleware-Skin-Override)
> **Backend-Quelle:** GDDC LINK (`/Users/densen/Dropbox/sen_dev/GDDC_Link/`)
> **Datenbank:** geteilt mit LINK — Supabase `GDDC_Tasks` (`qiovdfmqkvosccohrsxa`)
> **Owner:** Denis (`masterstudiosen@gmail.com`) · **Head of Academy:** Axel Rose
> **Stand:** 2026-05-12

---

## 0. Wozu dieses Projekt?

Die GDDC Academy braucht eine eigene, öffentlich erreichbare Lernplattform für zivile Teilnehmer (STS-01, STS-02, A2, KRITIS-Spezialist, Operator, C0–C4) und für Bundeswehr-Personal in einer geschützten Variante. Diese Codebase ist **das Public-Frontend** — Backend-Administration läuft komplett in LINK (`/apps/academy-admin`).

Konkret:
- **academy.gddc-sh.de** — zivile Marketing-Site + Lernumgebung. Anmeldung, Lernen, Tests, Zertifikate, FAQ, Glossar, LBA-Hinweis.
- **bw-portal.gddc-sh.de** — BW-Variante derselben Codebase mit MFA-Pflicht und striktem Audit-Log. Wird via Middleware-Domain-Override aktiviert.
- **Single-Sign-On gegen LINK** — selbe Supabase-Auth-Instanz, kein zweites User-Verzeichnis.
- **Eigene Teilnehmer-Tabelle** `academy_participant` — getrennt von `res_partner` (CRM) und `employees` (HR) für saubere DSGVO-Pipelines.

**Kein Doppel-Build:** alle Verwaltungs-Flows (Kurse, Dozenten, Feinkonzepte, Mail-Templates, Zertifikats-Audit) leben in LINK. Diese Site liest und schreibt nur, was Teilnehmer und Dozenten direkt brauchen.

---

## 1. Verzeichnis-Layout

```
sen_dev/GDDC_Academy/                          ← Public-Site Repo
├── CLAUDE.md                                  ← (diese Datei — Projekt-Master)
├── README.md                                  ← Setup + Deployment-Guide
├── package.json                               ← pnpm, Next.js 15 + React 19
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts                         ← Brand-Tokens (Schengen-Gold)
├── postcss.config.js
├── vercel.json                                ← fra1, Security-Header, Redirects
├── middleware.ts                              ← Domain-Skin-Override (BW vs. zivil)
├── .env.example                               ← Supabase + Resend + Stripe Keys
├── .gitignore
│
├── app/                                       ← Next.js App Router
│   ├── layout.tsx                             ← RootLayout + SiteHeader/Footer
│   ├── page.tsx                               ← Landing (Hero + Programme + Trust + CTA)
│   │
│   ├── (marketing)/                           ← Public Marketing Routes (Gruppen-Folder, keine URL)
│   ├── (auth)/                                ← Auth-Flow Routes
│   ├── (participant)/                         ← Eingeloggte Teilnehmer-Routes
│   │
│   ├── programme/
│   │   ├── page.tsx                           ← Programm-Katalog
│   │   └── [code]/page.tsx                    ← Programm-Detail (TODO)
│   ├── termine/
│   │   └── page.tsx                           ← Termin-Übersicht (live aus academy_channel)
│   ├── anmelden/
│   │   └── [channel-slug]/page.tsx            ← Anmeldeformular (TODO)
│   ├── login/
│   │   └── page.tsx                           ← Magic-Link-Login
│   ├── dashboard/                             ← Lerner-Hub (TODO)
│   ├── lernen/[channel]/[slide]/              ← Slide-Player (TODO)
│   ├── tests/[channel]/[slide]/               ← Test-View (TODO)
│   ├── pruefungstrainer/[code]/               ← STS-Prüfungstrainer V2 iframe (TODO)
│   ├── zertifikate/                           ← Eigene Zertifikate (TODO)
│   ├── dozent/                                ← Dozenten-Self-Service (TODO)
│   ├── verify/[code]/page.tsx                 ← Public-Zertifikats-Verifikation
│   │
│   ├── help/
│   │   ├── page.tsx                           ← Help-Hub
│   │   ├── faq/page.tsx                       ← Häufige Fragen
│   │   ├── glossar/page.tsx                   ← Fachbegriffe
│   │   ├── lba-vs-a2/page.tsx                 ← LBA-Abgrenzung (Pflicht!)
│   │   ├── datenschutz/page.tsx               ← DSGVO-Hinweise
│   │   ├── impressum/page.tsx                 ← TMG §5
│   │   ├── agb/page.tsx                       ← Allgemeine Geschäftsbedingungen
│   │   └── kontakt/page.tsx                   ← Kontakt-Anlaufstellen
│   │
│   └── api/                                   ← Route Handlers
│       ├── health/route.ts                    ← /healthz
│       ├── verify/                            ← Public-Verify-Proxy zu Supabase Edge (TODO)
│       └── auth/magic/                        ← Magic-Link-Auslöser (TODO)
│
├── components/
│   ├── ui/                                    ← Atomare UI-Bausteine (Button, Card, …) (TODO)
│   ├── marketing/
│   │   ├── SiteHeader.tsx                     ← Brand-Pill + Nav + CTA-Buttons
│   │   └── SiteFooter.tsx                     ← Footer mit Help-/Rechts-/Kontakt-Links
│   └── participant/                           ← Player, Quiz, Progress, etc. (TODO)
│
├── lib/
│   ├── supabase.ts                            ← Browser + Server Clients (SSR-konform)
│   └── mail.ts                                ← Resend-Wrapper + gebrandetes Template
│
├── content/
│   ├── programme/                             ← MDX-Beschreibungen je Programm (TODO)
│   └── help/                                  ← MDX für Help-Inhalte (TODO)
│
├── public/
│   ├── brand/                                 ← Schengen_C.svg, OG-Bilder, Favicons
│   └── images/                                ← Hero-Fotos, Kurs-Cover
│
└── styles/
    └── globals.css                            ← Tailwind-Layer + GDDC-Token-CSS-Vars
```

**Wichtig:** Folder-Gruppen in Klammern `(marketing)`, `(auth)`, `(participant)` sind **Next.js Route Groups** — sie erscheinen nicht in der URL, sondern dienen nur der Code-Organisation und der Layout-Aufteilung.

---

## 2. Boundary zu GDDC LINK

| Bereich | Lebt in **LINK** (`sen_dev/GDDC_Link/`) | Lebt in **Academy** (`sen_dev/GDDC_Academy/`, hier) |
|---|---|---|
| Datenbankschema (Migrationen) | ✅ `migrations/0120…0124_*.sql` | ❌ keine eigenen Migrationen |
| Backend-Admin-UI (`/apps/academy-admin`) | ✅ Kurs-/Dozenten-/Konzept-/Mail-Verwaltung | ❌ |
| Edge-Functions (Supabase) | ✅ `functions/academy_*` (Cert-Generate, Verify, Concept-Diff, Mail-Trigger, …) | ❌ — wird via HTTP konsumiert |
| Public-Site-UI (`academy.gddc-sh.de`) | ❌ | ✅ Diese Codebase |
| Brand-Tokens (`gddc-tokens.css`) | ✅ Source-of-Truth in `prds/50_brand_manual.md` | ✅ in `tailwind.config.ts` + `styles/globals.css` synchron gehalten |
| Mail-Templates | ✅ master gepflegt in `academy_mail_template` (DB) | ✅ Render-Wrapper in `lib/mail.ts` (bricht zum Brand-konformen HTML) |
| Auth-User-Store | ✅ Supabase Auth + `employees`-Bridge | ✅ Supabase Auth-Client (gleiche Instanz) |
| Teilnehmer-Stammdaten | ✅ Migration `0124_academy_participant_init.sql` | ✅ Liest/Schreibt via RLS (own-row-only) |
| Dozenten-Stammdaten | ✅ `academy_instructor` (Migration `0120`) | ✅ Read-only Self-Service-Sicht |
| Kursdaten (`academy_program`, `academy_channel`, `academy_slide`) | ✅ Pflege durch Cluster `academy` in LINK | ✅ Read für Katalog, Lerner liest abonnierte Slides |
| Zertifikats-PDFs (`link/academy/certificates/...`) | ✅ Generierung via Edge `academy_certificate_generate` | ✅ Download über signierte Storage-URLs |
| BW-Schutzraum (`gddc_segment='BW'`) | ✅ Bucket `link_bw` + strenge RLS | ✅ nur über `bw-portal.gddc-sh.de`-Domain erreichbar, MFA-Pflicht |
| Dozentenhandbuch | ✅ Source in `docs/handbook/dozentenhandbuch_v1.0.md` + PDF-Versionen in `academy_handbook_version` | ✅ Anzeige + Ack-Button (Edge `academy_public_handbook_ack`) |

**Regel:** Wenn eine Funktion irgendwie nach „Verwaltung" oder „Audit" riecht, gehört sie nach LINK. Wenn sie ein Endnutzer (Teilnehmer, Dozent, anonymer Besucher) direkt anfasst, gehört sie hierher.

---

## 3. Tech-Stack

- **Framework:** Next.js 15 (App Router), TypeScript 5
- **UI:** Tailwind CSS 3 + `@gddc/ui` (perspektivisch — siehe PRD 59), Light Theme verbindlich
- **Auth:** `@supabase/ssr` + `@supabase/supabase-js`, Magic-Link Standard; MFA für BW-Routen (Phase B)
- **DB-Client:** `lib/supabase.ts` — `getBrowserSupabase()` für Client-Components, `getServerSupabase()` für Server-Components / Route-Handler
- **Mail:** Resend (`lib/mail.ts`), Domain `link.gddc-sh.de`, Sender `academy@link.gddc-sh.de`, Reply-To `academy-support@gddc-sh.de`
- **Bezahlung:** Stripe Checkout (Phase B; vorerst manuell per Rechnung)
- **Video:** Bunny.net Stream (EU-Region) — signierte Stream-URLs mit 24h-TTL
- **PDF:** PDF.js inline (für Zertifikat-Vorschau)
- **Analytics:** Plausible (cookieless, EU-gehostet)
- **Hosting:** Vercel, Region `fra1`
- **Node:** `>=20.0.0`, Paketmanager **pnpm**

### Environment-Variablen

Alle in `.env.example` aufgeführt. Wichtige:

```
NEXT_PUBLIC_SUPABASE_URL=https://qiovdfmqkvosccohrsxa.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<wert>
SUPABASE_SERVICE_ROLE_KEY=<nur in API-Routen, NIE an den Client geben>
RESEND_API_KEY=<wert>
RESEND_DEFAULT_FROM="GDDC Academy <academy@link.gddc-sh.de>"
NEXT_PUBLIC_SITE_URL=https://academy.gddc-sh.de
NEXT_PUBLIC_BW_SITE_URL=https://bw-portal.gddc-sh.de
```

---

## 4. Routen-Karte

### 4.1 Zivile Variante `academy.gddc-sh.de`

| Route | Datei | Status | Zweck |
|---|---|---|---|
| `/` | `app/page.tsx` | ✅ | Landing (Hero + Programme + Trust-Strip + CTA) |
| `/programme` | `app/programme/page.tsx` | ✅ | Programm-Katalog |
| `/programme/[code]` | `app/programme/[code]/page.tsx` | TODO | Programm-Detail |
| `/termine` | `app/termine/page.tsx` | ✅ Stub | Termin-Liste |
| `/anmelden/[slug]` | `app/anmelden/[channel-slug]/page.tsx` | TODO | Anmeldeformular |
| `/login` | `app/login/page.tsx` | ✅ Stub | Magic-Link-Login |
| `/dashboard` | `app/dashboard/page.tsx` | TODO | Lerner-Hub |
| `/lernen/[channel]/[slide]` | … | TODO | Slide-Player |
| `/tests/[channel]/[slide]` | … | TODO | Test-View |
| `/pruefungstrainer/[code]` | … | TODO | STS-Prüfungstrainer iframe |
| `/zertifikate` | … | TODO | Eigene Zertifikate |
| `/dozent` | … | TODO | Dozenten-Self-Service |
| `/verify/[code]` | `app/verify/[code]/page.tsx` | ✅ | Public-Zertifikats-Verifikation |
| `/help` | `app/help/page.tsx` | ✅ | Help-Hub |
| `/help/faq` | `app/help/faq/page.tsx` | ✅ | FAQ |
| `/help/glossar` | `app/help/glossar/page.tsx` | ✅ | Glossar |
| `/help/lba-vs-a2` | `app/help/lba-vs-a2/page.tsx` | ✅ | LBA-Abgrenzung |
| `/help/datenschutz` | `app/help/datenschutz/page.tsx` | ✅ | DSGVO |
| `/help/impressum` | `app/help/impressum/page.tsx` | ✅ | TMG §5 |
| `/help/agb` | `app/help/agb/page.tsx` | ✅ | AGB |
| `/help/kontakt` | `app/help/kontakt/page.tsx` | ✅ | Kontakt |
| `/healthz` | `app/api/health/route.ts` | ✅ | Liveness-Check |

### 4.2 BW-Variante `bw-portal.gddc-sh.de`

Gleiche Codebase. Aktiviert durch `middleware.ts` per Host-Lookup. Zusätzliche Routen:

| Route | Status | Zweck |
|---|---|---|
| `/supervisor` | TODO | Aggregierte KPI-Sicht (Rolle `inspector`) |
| `/dozent/clearance-status` | TODO | Sicherheitsüberprüfungs-Status |

Auf der BW-Variante erscheint die zivile Programm-Liste **nicht**, die Skin-Akzentfarbe wechselt von Schengen-Gold (`#C4A418`) zu BW-Blau (`#1F4FBF`), das `gddc-pill`-Element nutzt die BW-Tokens.

---

## 5. Brand & Design

### 5.1 Tokens

Light Theme verbindlich. Tokens in `tailwind.config.ts` + `styles/globals.css` als CSS-Variablen. Quelle: PRD 50 (Brand-Manual) in LINK.

Hauptakzent zivil: `#C4A418` (Schengen-Gold).
Hauptakzent BW (auf `bw-portal.gddc-sh.de`): `#1F4FBF`.
Schrift: ABC Schengen (Variable + Mono), lokal eingebettet — kein Google-Fonts-CDN.
Logo: Schengen-C-Pill in Header, Footer und Mail-Templates.

### 5.2 Layout-Regeln

- Max-Content-Width: `max-w-7xl` (1280 px)
- Section-Padding: `px-6 py-16`
- Card-Radius: `rounded-xl` (16 px)
- Schatten dezent: `shadow-card`
- Keine Glassmorphism-/Blur-Effekte
- Hover-Animationen ≤ 150 ms

### 5.3 Komponenten-Konventionen

- Server-Components als Default (für SEO und Performance).
- `"use client"` nur wo wirklich nötig (Auth-Forms, Player, Quiz).
- Keine `useEffect`-Datenladung — Daten kommen aus Server-Components per Supabase-SSR-Client.
- Keine `any`-Typen.
- Tailwind-Klassen direkt, kein CSS-in-JS.

---

## 6. Daten und Authentifizierung

### 6.1 Geteilte Datenbank

Diese Site nutzt **die gleiche Supabase-Instanz wie LINK**. Tabellen aus PRDs 80 + 81 (und ggf. PRD 06 Subscription, PRD 34 Survey, PRD 42 Discuss, PRD 76 Stripe) werden über die offiziellen `lib/supabase.ts`-Clients gelesen und beschrieben.

**Wichtig:** Die Migrationen liegen alle in `sen_dev/GDDC_Link/migrations/`. Diese Codebase legt **keine** neuen Tabellen an. Wenn ein Schema-Bedarf entsteht, wandert die Spec in das passende PRD in LINK und die Migration wird dort eingespielt.

### 6.2 Eigene Teilnehmer-Tabelle

Public-Site-Teilnehmer leben in `academy_participant` (Migration `0124_academy_participant_init.sql` in LINK). Diese Tabelle ist getrennt von `res_partner` (CRM) und `employees` (HR), damit:

- DSGVO-Löschpipeline einfacher ist (Soft-Delete + 30-Tage-Anti-Reue-Fenster + harter Delete via Cron).
- Marketing-Cluster keine PII der Teilnehmer sieht, sondern nur anonymisierte Views.
- BW-Teilnehmer technisch in derselben Struktur leben können, aber strikt über RLS und Audit-Log abgesichert sind.

### 6.3 RLS-Regeln (Auszug)

| Tabelle | Read | Write |
|---|---|---|
| `academy_program` | jeder (öffentlich) | Cluster `academy` |
| `academy_channel` | jeder (wenn `visibility ∈ {public,members}`) | Cluster `academy` |
| `academy_slide` | nur eingeschriebene Teilnehmer | Cluster `academy` |
| `academy_enrollment` | own + Dozent-Zuweisung | Self-Insert via Edge, Admin in LINK |
| `academy_test_attempt` | own | Self-Insert via Edge `academy_public_test_submit` |
| `academy_certificate` | own + public via `certificate_code` | Edge mit Service-Role |
| `academy_participant` | own + Cluster `academy`/`admin` | own + Cluster `academy` |

### 6.4 Auth-Flow

1. User trägt E-Mail auf `/login` ein → POST an `app/api/auth/magic/route.ts` (TODO) → Resend sendet Magic-Link via Supabase Auth.
2. Klick auf Magic-Link → Supabase Auth Callback → Cookie wird gesetzt.
3. Bei BW-Routen wird zusätzlich MFA via Microsoft Authenticator gefordert (Phase B).

---

## 7. Mail (Resend, gebrandet)

Alle Mails laufen über **Resend** mit der Domain `link.gddc-sh.de`. Source-of-Truth für Templates ist `academy_mail_template` in der DB (gepflegt im LINK-Backend `/sysadmin/academy/mail-templates`).

In dieser Codebase wird **kein** Template hardcoded — `lib/mail.ts` rendert eine gebrandete Hülle (Schengen-Pill-Logo, ABC-Schengen-Font, DSGVO-Footer, optionaler LBA-Hinweisblock), und der inhaltliche Body kommt aus Supabase oder direkt aus dem Code (z. B. bei Magic-Link).

23 Mail-Events sind in **PRD 80, Section 4.5** als Matrix definiert. Diese Site triggert primär:

- `enrollment_pending` (User meldet sich an)
- Magic-Link-Mail (Auth)
- Optional `course_starts_in_7d` und `certificate_issued` (laufen aber bevorzugt aus den Supabase-Cron-Funktionen)

---

## 8. Deployment (Vercel)

### 8.1 Standard-Setup

1. GitHub-Repo `sen_dev/GDDC_Academy` (Branch `main` für Production).
2. Vercel-Projekt **GDDC Academy Public** im Team `GDDC`.
3. Environment-Variablen aus `.env.example` in Vercel UI → Production + Preview.
4. Custom Domain `academy.gddc-sh.de` → CNAME auf `cname.vercel-dns.com`.
5. Zweite Domain `bw-portal.gddc-sh.de` ebenfalls als CNAME auf dasselbe Vercel-Projekt — `middleware.ts` löst Skin-Wechsel.
6. Resend-Domain `link.gddc-sh.de` ist bereits konfiguriert (gemeinsam mit LINK); keine zusätzlichen DKIM-Schritte für diese Site nötig.
7. Region `fra1` (Frankfurt).

### 8.2 Preview-Deployments

Jeder Branch bekommt ein Preview-Deployment (`<branch>-gddc-academy.vercel.app`). Preview nutzt Supabase-Projekt-Variablen, **aber niemals echte Resend-Versendungen** — in Preview ist `RESEND_API_KEY` leer und `lib/mail.ts` loggt nur.

### 8.3 CI-Pipeline (GitHub Actions, optional)

- `pnpm lint`
- `pnpm type-check`
- `pnpm build`
- Lighthouse-Budget (Performance ≥ 90 mobile + desktop)
- Optional: Playwright-Smoke-Test gegen Preview-URL

---

## 9. Konventionen und Regeln

1. **Light Theme verbindlich.** Kein Dark-Theme-Switch.
2. **Keine eigene DB-Migration in dieser Codebase.** Schema-Änderungen wandern in LINK.
3. **Keine PII in Logs.** Kein `console.log(participantData)` — Audit-relevante Aktionen landen in `academy_audit_log` (LINK).
4. **LBA-Abgrenzung A2 ist Pflicht** auf jeder Test-View und im Mail-Template. Wording exakt: „Diese Lernumgebung bereitet auf die A2-Prüfung vor. Die behördliche A2-Prüfung erfolgt ausschließlich beim Luftfahrt-Bundesamt (LBA). Diese Plattform ersetzt die LBA-Prüfung nicht."
5. **BW-Schutzraum:** keine BW-Inhalte auf zivilen Domains, MFA-Pflicht auf BW-Routen, Audit-Log-Trigger bei jedem Page-View.
6. **Datenminimierung im Verify-Endpoint:** nur Initialen statt vollem Namen, keine Adresse, kein DOB.
7. **Magic-Links 30 Minuten TTL** für sensible Aktionen (Anmelde-Bestätigung, Handbuch-Ack), 24h-TTL für reine Info-Mails.
8. **TypeScript strict.** Keine `any`-Casts ohne Kommentar.
9. **Server-Components zuerst.** `"use client"` nur wo Interaktion zwingend ist.
10. **Brand-Tokens aus PRD 50** — Hex-Werte direkt aus `gddc-tokens.css` übernehmen, nicht improvisieren.
11. **`@gddc/ui`** wird perspektivisch verwendet (PRD 59), bis dahin lokale Components in `components/ui/`.
12. **Keine Übernahme aus BW-Portal-Mockups** (`sen_dev/GDDC_bw-portal/lms/*.html`) — die bleiben unangetastet. Hier wird **frisch implementiert**.
13. **Mockup-Refresh ist tabu.** BW-Mockups sind Vertragsnachweis-Asset und werden nicht angefasst.
14. **Cluster-Aware:** Wenn ein eingeloggter User Cluster `academy` oder `is_admin=true` hat, kann er erweiterte Sichten sehen — diese laufen aber **immer** über LINK-Backend, nicht über diese Site.

---

## 10. Wartung und Ownership

| Bereich | Owner |
|---|---|
| Inhaltliche Verantwortung (Programme, Kurs-Beschreibungen) | Axel Rose (Head of Academy) |
| Code-Architektur, Deployment | Denis Kreuzer (CTPO) |
| Brand-Design, Tokens | Brand-Manual-Owner (PRD 50) |
| DSGVO-Anliegen | `datenschutz@gddc-sh.de` |
| BW-Vertrag | Projektleitung BW |

Bei Änderungen an dieser CLAUDE.md zuerst die entsprechende Stelle in **PRD 80** (Backend) und **PRD 81** (Frontend) updaten — diese sind die Source-of-Truth.

---

## 11. Schnellzugriff auf wichtige Dateien in LINK

> Wenn dieses Repo parallel zu LINK gefahren wird, sind folgende Dateien drüben (`../GDDC_Link/`) relevant:

- `prds/80_academy_admin.md` — Backend-Spec (Tabellen, Edges, Mail-Matrix)
- `prds/81_academy_public.md` — Frontend-Spec (dieses Projekt)
- `prds/50_brand_manual.md` — Brand-Tokens, Logo-Konventionen
- `prds/56_security_bw_dock.md` — BW-Schutzraum-Pattern
- `prds/58_ms_integration_default.md` — Outlook-Sync-Pattern (für Dozenten-Verfügbarkeit)
- `prds/68_link_config.md` — Cluster-Definitionen, App-Catalog, Sysadmin-UI
- `docs/handbook/dozentenhandbuch_v1.0.md` — Erste Version des Dozentenhandbuchs
- `migrations/0120_academy_admin_init.sql` — Kurs-/Dozenten-/Konzept-Tabellen
- `migrations/0124_academy_participant_init.sql` — Eigene Teilnehmer-Tabelle für diese Site

---

## 12. Nächste Schritte (Backlog)

In der Reihenfolge der nächsten produktiven Schritte:

1. **`@gddc/ui` einbinden**, sobald als npm-Package verfügbar (PRD 59).
2. **Programm-Detail-Seite** `/programme/[code]` mit Curriculum, Terminliste, Dozenten-Cards.
3. **Anmeldeformular** `/anmelden/[slug]` inklusive Schreib-Action auf `academy_enrollment` (Edge `academy_public_signup`).
4. **Auth-Magic-Link-Route** `/api/auth/magic`.
5. **Dashboard** `/dashboard` für eingeloggte Teilnehmer.
6. **Slide-Player** `/lernen/[channel]/[slide]` mit Server-side rendering der Slides + Client-side Progress-Tracking.
7. **STS-Prüfungstrainer-V2-Iframe-Wrapper** `/pruefungstrainer/[code]`.
8. **Quiz-Komponente** wiederverwendbar aus PRD 34 (Survey-Engine).
9. **Dozenten-Self-Service** `/dozent` + `/dozent/handbuch` (Ack-Button).
10. **BW-Variante** vollständig: MFA, Supervisor-View, Skin-Override-Tests.
11. **Stripe-Checkout** für zivile Einzelbuchungen (Phase B).
12. **Bunny.net-Video-Stream-Integration** mit signierten URLs.
13. **SEO + OG-Bilder** pro Programm.
14. **Lighthouse-Budget in CI** verdrahten.

---

## 13. KI-Chat-Routing & gddc://-Schema (Cross-Suite)

Die Academy-Public-Site hostet **keine** eigene Konversations-KI. Teilnehmer-Hilfe-Fragen ("wo finde ich Kurs X?", "wo lade ich mein Zertifikat?") werden durch das Help-Hub und die statischen Routen (`/help/faq`, `/help/glossar`, `/help/lba-vs-a2`) beantwortet. Mitarbeiter-Routing-Fragen (Dozenten, Sysadmins) laufen über **Link Voice** in LINK (`../GDDC_Link/prds/71_ai_chat.md`).

Cross-App-Links aus Academy in andere Bereiche der LINK Suite verwenden das `gddc://<app-key>[/<deep-path>]`-Schema (PRD 82, `../GDDC_Link/prds/82_gddc_url_scheme.md`) — z.B. der Dozenten-Self-Service-Link auf das Handbuch heißt `gddc://academy_admin/handbook` (LINK-Backend), nicht eine hartcodierte LINK-Domain. Diese Links rendern in LINK als Pill-Chip mit GDDC-2026-Pill-Logo und überleben Routen-Renames.

**Regel:** Public-URLs der Academy (z.B. `/verify/<code>`, `/programme/<code>`) bleiben echte `https://`-URLs — das sind öffentlich-anonyme Surfaces, die nicht via gddc:// erreichbar sein müssen.

*Ende CLAUDE.md — `sen_dev/GDDC_Academy/`. Bei Konflikt mit den PRDs in LINK haben die PRDs Vorrang.*
