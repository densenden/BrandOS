# Task Breakdown: Tech-Zen Brutalism Website Redesign

## Overview

Complete website redesign following "Tech-Zen Brutalism" design philosophy - massive typography, dark surfaces, sophisticated grey gradations, and generous whitespace. Transform all 7 pages with extensive German content.

**Total Estimated Time:** 35-45 hours
**Total Estimated Tests:** 40-56 tests (approximately 5-7 tests per group, max 10 in final gap analysis)

## Design Philosophy

> "Clarity is luxury. Silence is our loudest statement."

- Massive headlines (96-120px) in Major Mono Display
- Dark color system (#0E0E0E base, #141414 surfaces, #F5F5F5 text, #D7A94B gold accent)
- No borders/shadows/gradients - only horizontal lines
- Generous whitespace as breathing room
- 90% Black → 70% Grey → 20% White, with 5-10% gold accents

---

## Task List

### Task Group 1: Design System Foundation

**Dependencies:** None
**Estimated Time:** 4-5 hours
**File Locations:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/tailwind.config.ts`
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/layout.tsx`
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/globals.css`
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/hero-section.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/section-card.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/quote-section.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/content-grid.tsx` (new)

#### Subtasks

- [ ] 1.0 Complete design system foundation
  - [ ] 1.1 Write 2-8 focused tests for design system components
    - Test HeroSection renders with correct typography classes
    - Test SectionCard applies hover states correctly
    - Test QuoteSection renders gold line and centered text
    - Test ContentGrid responsive column behavior
    - Test dark theme color tokens are applied
    - Skip exhaustive prop testing and edge cases
  - [ ] 1.2 Update tailwind.config.ts with Tech-Zen Brutalism design tokens
    - Add Major Mono Display and Inter Variable to fontFamily
    - Add fontSize scale: hero (7.5rem), display (5rem), section (3rem), xl (2rem), lg (1.375rem)
    - Add letterSpacing: wide (0.15em), tight (-0.01em), tighter (-0.02em)
    - Add colors: base-dark (#0E0E0E), surface (#141414), surface-hover (#222222), line (#2A2A2A)
    - Add text colors: primary (#F5F5F5), secondary (#BFBFBF), muted (#888888), accent (#D7A94B)
    - Add spacing scale: 18 (4.5rem), 20 (5rem), 24 (6rem), 28-64 (7-16rem)
    - Add screens breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
  - [ ] 1.3 Update app/layout.tsx with new fonts
    - Import Major_Mono_Display and Inter from next/font/google
    - Configure Major Mono Display: weight 400, subsets ['latin'], variable '--font-major-mono'
    - Configure Inter Variable: subsets ['latin'], variable '--font-inter'
    - Apply font variables to html element className
    - Set default body styles: bg-base-dark, text-primary, font-sans
    - Set lang="de" on html element
  - [ ] 1.4 Update app/globals.css with new base styles and design tokens
    - Define CSS custom properties for all color tokens in :root
    - Add base styles: body { @apply bg-base-dark text-primary font-sans }
    - Add typography utilities: .text-hero, .text-display, .text-section with responsive scaling
    - Add smooth transitions for theme changes (0.8s cubic-bezier)
    - Remove any existing rounded corners, shadows, or gradient styles
    - Add utility classes for 1px horizontal lines: .border-line-top, .border-line-bottom
  - [ ] 1.5 Create HeroSection component (app/_components/hero-section.tsx)
    - Props: title (string), subtitle (string), ctaText (optional string), ctaLink (optional string)
    - Min-height: 100vh on desktop, auto on mobile
    - Background: bg-base-dark
    - Typography: H1 with font-display text-hero (responsive: 3rem mobile → 5rem tablet → 7.5rem desktop)
    - Letter spacing: tracking-tighter on H1
    - Subtitle: max-w-3xl, text-xl md:text-2xl, text-secondary, mt-12
    - Padding: py-20 px-8 md:px-20 lg:px-40
    - Fade-in animation with translateY (respect prefers-reduced-motion)
    - TypeScript interface for props
  - [ ] 1.6 Create SectionCard component (app/_components/section-card.tsx)
    - Props: title (string), description (string), children (optional ReactNode), className (optional)
    - Background: bg-surface with border-t border-line (1px top line)
    - Hover state: hover:bg-surface-hover transition-colors duration-300
    - Typography: H3 with font-display text-section mb-8
    - Body text: font-sans text-lg text-secondary leading-relaxed max-w-2xl
    - Padding: p-12 md:p-16 lg:p-24
    - TypeScript interface for props
  - [ ] 1.7 Create QuoteSection component (app/_components/quote-section.tsx)
    - Props: quote (string), author (optional string)
    - Layout: centered text with gold line above
    - Border-top: 2px solid accent (gold #D7A94B)
    - Typography: font-display text-5xl md:text-6xl lg:text-7xl tracking-tight text-center
    - Padding: py-24 md:py-32 lg:py-40, px-8
    - Max-width: max-w-5xl mx-auto
    - Author text: text-sm uppercase tracking-wide text-muted mt-8
    - TypeScript interface for props
  - [ ] 1.8 Create ContentGrid component (app/_components/content-grid.tsx)
    - Props: leftContent (ReactNode), rightContent (optional ReactNode), columns (1 or 2)
    - Background: bg-surface
    - Grid: grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24
    - Padding: py-20 md:py-28 lg:py-40, px-8 md:px-20 lg:px-40
    - Support asymmetric layouts (left text, right empty space/visual)
    - Responsive: single column on mobile, 2 columns on desktop
    - TypeScript interface for props
  - [ ] 1.9 Ensure design system component tests pass
    - Run ONLY the 2-8 tests written in 1.1
    - Verify all components render with correct classes
    - Verify responsive behavior works
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 1.1 pass
- Tailwind config includes all Tech-Zen Brutalism design tokens
- Major Mono Display and Inter Variable fonts load correctly
- All 4 reusable components render with correct dark theme styling
- Typography scales properly across breakpoints
- No rounded corners, shadows, or gradients in base styles

---

### Task Group 2: Navigation & Footer Redesign

**Dependencies:** Task Group 1 (design system)
**Estimated Time:** 3-4 hours
**File Locations:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/navigation.tsx`
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/_components/footer.tsx`
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/impressum/page.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/datenschutz/page.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/agb/page.tsx` (new)

#### Subtasks

- [ ] 2.0 Complete navigation and footer redesign
  - [ ] 2.1 Write 2-8 focused tests for navigation and footer
    - Test navigation renders all menu items correctly
    - Test mobile hamburger menu toggles open/close
    - Test navigation sticky positioning works
    - Test footer renders contact info and legal links
    - Test footer layout is 2-column on desktop, stacked on mobile
    - Test CTA button has gold accent styling
    - Skip exhaustive link testing and animation testing
  - [ ] 2.2 Redesign navigation component (app/_components/navigation.tsx)
    - Background: bg-base-dark with border-b border-line (1px bottom border)
    - Position: sticky top-0 z-50
    - Logo: "FÖRDERWERK" in font-display uppercase tracking-wide text-primary
    - Navigation links: Für Gründer:innen, Für KMU, Projekte, Über uns, Blog
    - Link styling: text-secondary hover:text-primary transition-colors
    - CTA button: "Förder-Check" with bg-accent text-base-dark hover:bg-accent-dark
    - Padding: py-6 px-8 md:px-20 lg:px-40
    - Flex layout: justify-between items-center
    - TypeScript with Next.js Link components
  - [ ] 2.3 Create mobile hamburger menu in navigation
    - Hamburger icon: 3 horizontal lines (border-line) visible only on mobile (< md breakpoint)
    - Click toggles full-screen overlay
    - Overlay: fixed inset-0 bg-base-dark z-40, fade-in animation
    - Navigation links: stacked vertically, font-display text-3xl lg:text-4xl
    - Close button: X icon in top-right
    - Animate menu items: stagger fade-in with slight translateY
    - Respect prefers-reduced-motion
    - Prevent body scroll when menu is open
  - [ ] 2.4 Redesign footer component (app/_components/footer.tsx)
    - Border-top: 2px solid accent (gold line)
    - Background: bg-base-dark
    - Padding: py-16 md:py-20 lg:py-24, px-8 md:px-20 lg:px-40
    - Layout: 2 columns on desktop (lg:grid-cols-2), stacked on mobile
    - Column 1 - Kontakt:
      - Heading: "KONTAKT" (font-display uppercase text-sm tracking-wide text-muted)
      - Email: kontakt@foerderwerk.de
      - Phone: +49 (0) XXX XXXXXXX
      - Address: (placeholder)
      - All text: text-secondary
    - Column 2 - Navigation:
      - Heading: "NAVIGATION"
      - Links: Für Gründer:innen, Für KMU, Förder-Check, Projekte, Über uns, Blog
      - Legal links: Impressum, Datenschutz, AGB (smaller text)
    - Copyright section:
      - Border-top: border-t border-line mt-16 pt-8
      - Text: "© 2025 Förderwerk | Ein Projekt von Studio Sen | Alle Rechte vorbehalten"
      - Centered, text-sm text-muted
  - [ ] 2.5 Create legal placeholder pages
    - Create /impressum/page.tsx with basic structure:
      - Hero: H1 "Impressum"
      - Placeholder content: Company info sections
      - Use HeroSection and ContentGrid components
    - Create /datenschutz/page.tsx:
      - Hero: H1 "Datenschutzerklärung"
      - Placeholder sections: Data collection, usage, rights
      - Use HeroSection and ContentGrid components
    - Create /agb/page.tsx:
      - Hero: H1 "Allgemeine Geschäftsbedingungen"
      - Placeholder sections: Terms sections
      - Use HeroSection and ContentGrid components
    - All pages: dark theme, consistent typography, minimal content for now
  - [ ] 2.6 Ensure navigation and footer tests pass
    - Run ONLY the 2-8 tests written in 2.1
    - Verify navigation renders and hamburger menu toggles
    - Verify footer has correct layout and links
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 2.1 pass
- Navigation is sticky with dark theme and gold CTA button
- Mobile hamburger menu opens full-screen overlay with smooth animations
- Footer has 2-column layout with gold top border
- Legal placeholder pages exist and are linked in footer
- All typography uses Major Mono Display for headings

---

### Task Group 3: Homepage Redesign

**Dependencies:** Task Groups 1-2 (design system, navigation, footer)
**Estimated Time:** 5-6 hours
**File Location:** `/Users/densen/Dropbox/sen_dev/SenFunding/app/page.tsx`

#### Subtasks

- [ ] 3.0 Complete homepage redesign
  - [ ] 3.1 Write 2-8 focused tests for homepage sections
    - Test hero section renders with massive headline
    - Test About Grid section has 2-column layout
    - Test Case-Module section renders 3 dark panels
    - Test Quote section displays centered quote with gold line
    - Test all sections use correct typography classes
    - Test CTA button links to /check page
    - Skip exhaustive content testing and scroll animation testing
  - [ ] 3.2 Create massive hero section
    - Use HeroSection component
    - H1: "Förderung trifft Innovation" (96-120px desktop, scales down for mobile)
    - Subline: "Wir verbinden Förderberatung mit digitaler Umsetzungskraft. Von der ersten Idee bis zur förderfähigen Lösung – klar, effizient und zukunftssicher."
    - CTA: "Jetzt Förder-Check starten" button linking to /check
    - Button: bg-accent text-base-dark hover:bg-accent-dark px-8 py-4 text-lg font-medium
    - Min-height: 100vh on desktop
    - Background: bg-base-dark
    - Add fade-in animation on mount (respect prefers-reduced-motion)
  - [ ] 3.3 Create About Grid section with extensive German content
    - Use ContentGrid component with 2 columns
    - Background: bg-surface
    - Left column - "Was wir machen":
      - H2: "Was wir machen" (font-display text-display)
      - 3-4 paragraphs of extensive German content (600-800 words total):
        - Paragraph 1: Mission - combining funding consultation with technical implementation
        - Paragraph 2: Unique approach - from idea to funded solution
        - Paragraph 3: Who we serve - Gründer:innen, Startups, KMU, established companies
        - Paragraph 4: Why it matters - digital transformation requires strategic funding
      - Typography: text-lg md:text-xl leading-relaxed text-secondary
      - Line-height: 1.6
    - Right column: Empty space or minimal line graphic (optional visual element)
    - Padding: py-28 lg:py-40
  - [ ] 3.4 Create Case-Module section
    - Section heading: "Erfolgreiche Projekte" (H2 with font-display text-display mb-16)
    - 3 dark panels using SectionCard component
    - Each panel:
      - Title: Project name (font-display text-section)
      - Description: 2-3 sentences about project (text-lg text-secondary)
      - Funding info: "Fördersumme: XX.000€" (text-sm text-muted uppercase tracking-wide)
      - Link: "Mehr erfahren →" (text-accent hover:underline)
    - Panel 1 example: "E-Commerce Plattform für nachhaltige Mode"
      - Description: "Entwicklung einer förderfähigen E-Commerce-Lösung mit KI-gestützter Produktempfehlung. Finanziert durch Digital Jetzt."
      - Funding: "Fördersumme: 45.000€"
    - Panel 2 example: "CRM-System für Beratungsunternehmen"
    - Panel 3 example: "KI-gestützte Automatisierung für Produktion"
    - Grid layout: grid grid-cols-1 md:grid-cols-3 gap-8
    - Hover: Each panel lightens (bg-surface-hover)
  - [ ] 3.5 Create Quote section
    - Use QuoteSection component
    - Quote: "Digitale Transformation braucht mehr als Technik. Sie braucht Strategie, Finanzierung und Umsetzung aus einer Hand."
    - Typography: font-display text-5xl md:text-6xl lg:text-7xl
    - Gold line above: border-t-2 border-accent
    - Centered layout
    - No author attribution for this quote
  - [ ] 3.6 Add final CTA section
    - Background: bg-base-dark
    - Centered content
    - H2: "Bereit für den nächsten Schritt?" (font-display text-display)
    - Subtext: "Finden Sie in 3 Minuten heraus, welche Förderprogramme zu Ihrem Projekt passen."
    - Button: "Jetzt Förder-Check starten" (same styling as hero CTA)
    - Padding: py-32 lg:py-40
  - [ ] 3.7 Ensure homepage tests pass
    - Run ONLY the 2-8 tests written in 3.1
    - Verify all sections render with correct content
    - Verify responsive layout works on mobile and desktop
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 3.1 pass
- Hero section has massive 96-120px headline on desktop
- About Grid has extensive German content (600-800 words)
- Case-Module displays 3 dark panels with hover effects
- Quote section has centered text with gold line
- All typography follows Tech-Zen Brutalism principles
- Page is fully responsive (mobile, tablet, desktop)

---

### Task Group 4: Content Pages - Gründer & KMU

**Dependencies:** Task Groups 1-2 (design system, navigation, footer)
**Estimated Time:** 6-7 hours
**File Locations:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/gruender/page.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/kmu/page.tsx` (new)

#### Subtasks

- [ ] 4.0 Complete Gründer and KMU content pages
  - [ ] 4.1 Write 2-8 focused tests for content pages
    - Test /gruender page renders hero and all content sections
    - Test /kmu page renders hero and all content sections
    - Test both pages display extensive German content (1,200+ words)
    - Test Förderprogramme sections list correct programs
    - Test CTA sections link to /check page
    - Test responsive layout works on both pages
    - Skip exhaustive section order testing and content validation
  - [ ] 4.2 Create /gruender page with extensive German content (1,200-1,500 words)
    - Use HeroSection component:
      - H1: "Für Gründer:innen & Startups"
      - Subline: "Von der ersten Idee bis zur erfolgreichen Finanzierung. Wir begleiten Gründer:innen durch den gesamten Förderprozess – strategisch, effizient und zukunftssicher."
    - Section 1: "Warum Förderung für Startups?" (ContentGrid component)
      - 3-4 detailed paragraphs (300-400 words):
        - Startup challenges: limited capital, high burn rate, need for quick validation
        - Benefits of funding: reduced financial risk, extended runway, credibility
        - Statistics: "Über 60% der geförderten Startups erreichen ihre Meilensteine schneller"
        - Why now: increasing digitalization, favorable funding landscape in 2025
      - Typography: text-lg leading-relaxed text-secondary
    - Section 2: "Unsere Leistungen für Gründer" (SectionCard component)
      - Bulleted list of services (each 2-3 sentences):
        - Beratung zur richtigen Förderstrategie
        - Antragsunterstützung und -erstellung
        - Technische Umsetzung förderfähiger Projekte
        - Projektbegleitung und Reporting
      - Each bullet: 50-80 words of detailed explanation
    - Section 3: "Förderprogramme im Überblick" (multiple SectionCard components)
      - EXIST-Gründerstipendium:
        - Description: Who it's for, what it covers (2-3 paragraphs, 150-200 words)
        - Funding amount: "Bis zu 150.000€"
        - Timeline: "12-24 Monate"
      - INVEST – Zuschuss für Wagniskapital:
        - Description, conditions, benefits (150-200 words)
      - ERP-Gründerkredit:
        - Description, terms, typical use cases (150-200 words)
      - Digital Jetzt:
        - Description, digitalization focus, requirements (150-200 words)
      - Each program in its own dark panel (SectionCard)
    - Section 4: "Erfolgsgeschichten" (ContentGrid with case studies)
      - 2-3 detailed case studies (each 100-150 words):
        - Case 1: "HealthTech Startup" - EXIST funding, €120k, AI diagnostics
        - Case 2: "SaaS Platform" - INVEST + ERP, €200k, B2B automation
        - Case 3: "E-Commerce Innovation" - Digital Jetzt, €50k, sustainable fashion
      - Each with: Company, Industry, Challenge, Solution, Funding, Results
    - Section 5: "Der Weg zur Förderung" (ContentGrid with timeline)
      - Step-by-step process (5-7 steps, 30-50 words each):
        1. Erstgespräch & Analyse
        2. Förderstrategie entwickeln
        3. Antragsvorbereitung
        4. Einreichung
        5. Bewilligung & Start
        6. Projektdurchführung
        7. Abschluss & Reporting
      - Timeline expectations: "Typische Gesamtdauer: 3-9 Monate"
      - Requirements checklist
    - Final CTA Section:
      - H2: "Bereit für den nächsten Schritt?"
      - Button: "Jetzt Förder-Check starten" → /check
      - Background: bg-surface, centered
  - [ ] 4.3 Create /kmu page with extensive German content (1,200-1,500 words)
    - Use HeroSection component:
      - H1: "Digitale Transformation fördern lassen"
      - Subline: "Für etablierte Unternehmen und KMU. Nutzen Sie Förderprogramme, um Ihre Digitalisierungsstrategie wirtschaftlich umzusetzen."
    - Section 1: "Digitalisierung strategisch finanzieren" (ContentGrid)
      - 3-4 paragraphs (300-400 words):
        - Why digital transformation needs funding
        - Benefits for established companies: reduced investment risk, improved ROI
        - Risk mitigation through strategic funding
        - Competitive advantages of early digitalization
    - Section 2: "Förderprogramme für KMU" (multiple SectionCard components)
      - go-digital:
        - Description: digitalization consulting and implementation (150-200 words)
        - Funding: "Bis zu 16.500€"
        - Focus areas: digitale Markterschließung, IT-Sicherheit, digitalisierte Geschäftsprozesse
      - Digital Jetzt:
        - Description: comprehensive digitalization projects (150-200 words)
        - Funding: "Bis zu 100.000€"
        - Requirements: employee count, investment volume
      - Investitionsförderung:
        - Description: regional investment programs (150-200 words)
        - Varies by Bundesland
      - Innovationsgutscheine:
        - Description: smaller innovation projects (150-200 words)
        - Funding: "5.000€ - 15.000€"
      - Each program in dark panel (SectionCard)
    - Section 3: "Typische Anwendungsfälle" (ContentGrid with detailed scenarios)
      - E-Commerce-Plattformen:
        - Description: Building funded online shops (2-3 paragraphs, 120-150 words)
        - Typical costs: €40k - €120k
        - Funding potential: 30-50%
        - Technologies: Next.js, Medusa.js, Stripe
      - CRM & ERP-Systeme:
        - Description, costs, funding (120-150 words)
      - Automatisierung & KI:
        - Description, costs, funding (120-150 words)
      - Cloud-Migration:
        - Description, costs, funding (120-150 words)
    - Section 4: "Unser Prozess" (ContentGrid with detailed steps)
      - 6-8 detailed steps from consultation to implementation (50-70 words each):
        1. Bedarfsanalyse & Strategieentwicklung
        2. Fördermittelrecherche
        3. Antragserstellung
        4. Projektplanung
        5. Technische Umsetzung
        6. Qualitätssicherung
        7. Abnahme & Dokumentation
        8. Nachbetreuung
    - Section 5: "ROI & Wirtschaftlichkeit" (ContentGrid)
      - How funding improves ROI (2-3 paragraphs, 200-250 words)
      - Example calculations: Investment €80k, Funding €30k, Net cost €50k, ROI improvement
      - Long-term benefits: efficiency gains, competitive advantage
    - Final CTA Section (same as Gründer page)
  - [ ] 4.4 Ensure content page tests pass
    - Run ONLY the 2-8 tests written in 4.1
    - Verify both pages render with extensive German content
    - Verify all Förderprogramme sections display correctly
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 4.1 pass
- /gruender page has 1,200-1,500 words of detailed German content
- /kmu page has 1,200-1,500 words of detailed German content
- All Förderprogramme have detailed descriptions (150-200 words each)
- Case studies and examples are specific and realistic
- Both pages follow Tech-Zen Brutalism design principles
- Pages are fully responsive and accessible

---

### Task Group 5: Interactive & Showcase Pages

**Dependencies:** Task Groups 1-2 (design system, navigation, footer)
**Estimated Time:** 5-6 hours
**File Locations:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/check/page.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/projekte/page.tsx` (new)

#### Subtasks

- [ ] 5.0 Complete interactive Förder-Check and project showcase pages
  - [ ] 5.1 Write 2-8 focused tests for interactive pages
    - Test /check page renders hero and multi-step form
    - Test form progresses through steps on user input
    - Test form displays results after completion
    - Test /projekte page renders hero and case study grid
    - Test project cards display correctly
    - Test partner section renders logos
    - Skip exhaustive form validation testing and results calculation testing
  - [ ] 5.2 Create /check page with interactive Förder-Check tool
    - Use HeroSection component:
      - H1: "Förder-Check"
      - Subline: "In 3 Minuten zur Förderempfehlung. Beantworten Sie wenige Fragen und erhalten Sie eine erste Einschätzung, welche Förderprogramme zu Ihrem Projekt passen."
    - Interactive Form Section (dark design):
      - Background: bg-surface, max-w-3xl mx-auto
      - Multi-step form with progress indicator
      - Step 1: "Unternehmenstyp"
        - Radio buttons: Startup / Gründung, KMU (< 50 Mitarbeiter), Etabliertes Unternehmen
        - Button styling: border border-line hover:bg-surface-hover
      - Step 2: "Projekttyp"
        - Radio buttons: Digitalisierung, Innovation/F&E, Expansion/Wachstum, Beratung/Consulting
      - Step 3: "Projektumfang"
        - Radio buttons: < 25.000€, 25.000€ - 100.000€, > 100.000€
      - Step 4: "Region"
        - Select dropdown: Bundesland selection
        - Styling: dark dropdown with border-line
      - Step 5: "Zeithorizont"
        - Radio buttons: Sofort starten, In 3-6 Monaten, In 6-12 Monaten
      - Navigation: "Zurück" and "Weiter" buttons, progress bar (accent color)
      - Form state management: React useState for current step and answers
    - Results Section:
      - Conditional render after form completion
      - Display 2-4 matching Förderprogramme based on answers
      - Each result in SectionCard:
        - Program name (H3)
        - Match percentage: "95% Übereinstimmung" (text-accent)
        - Estimated funding amount: "Geschätzte Fördersumme: XX.000€ - XX.000€"
        - Key requirements (bulleted list)
        - CTA: "Mehr erfahren" button
      - Simple matching logic (can be basic, no backend needed yet):
        - Startup → EXIST, INVEST, ERP
        - KMU + Digitalisierung → go-digital, Digital Jetzt
        - > 100k → Digital Jetzt, Investitionsförderung
    - Final CTA:
      - H3: "Persönliche Beratung gewünscht?"
      - Button: "Beratungsgespräch vereinbaren" → /about#kontakt
      - Email link: kontakt@foerderwerk.de
  - [ ] 5.3 Create /projekte page with project showcase
    - Use HeroSection component:
      - H1: "Projekte & Partner"
      - Subline: "Erfolgreiche Förderungen in der Praxis. Einblicke in realisierte Projekte und unser Partnernetzwerk."
    - Project Showcase Section:
      - Section heading: "Realisierte Projekte" (H2)
      - 6-8 detailed project case studies in grid (grid grid-cols-1 md:grid-cols-2 gap-8)
      - Each project in SectionCard component:
        - Image placeholder or colored accent bar (optional)
        - Company name (anonymized or real): e.g., "Fashion-E-Commerce Startup Berlin"
        - Industry tag: text-sm uppercase tracking-wide text-accent
        - Challenge section (H4 + 2-3 paragraphs, 100-150 words):
          - What was the business problem?
          - What were the requirements?
        - Solution section (H4 + 2-3 paragraphs, 100-150 words):
          - How did we approach it?
          - What technologies were used?
        - Funding info:
          - Program: "Digital Jetzt"
          - Amount: "Fördersumme: 45.000€"
          - Timeline: "Projektdauer: 8 Monate"
        - Results section (H4 + list):
          - "50% schnellere Time-to-Market"
          - "3x höhere Conversion Rate"
          - "ROI nach 14 Monaten"
        - Technologies: Next.js, Tailwind, Supabase, Stripe (badge styling)
      - Project examples:
        - Fashion E-Commerce Platform (Digital Jetzt, €45k)
        - B2B SaaS CRM System (go-digital, €16.5k)
        - Manufacturing Automation (Investitionsförderung, €80k)
        - HealthTech MVP (EXIST, €120k)
        - EdTech Platform (Digital Jetzt, €65k)
        - Logistics Optimization (Innovationsgutschein, €15k)
    - Partner Network Section (ContentGrid):
      - Section heading: "Partnernetzwerk" (H2)
      - Two columns:
        - Left: Fördergeber
          - KfW (logo placeholder)
          - BAFA (logo placeholder)
          - Hessen Trade & Invest (logo placeholder)
          - EXIST (logo placeholder)
          - Each with 1-2 sentence description
        - Right: Technologie-Partner
          - Vercel (logo placeholder)
          - Supabase (logo placeholder)
          - Stripe (logo placeholder)
          - Each with 1-2 sentence description
      - Logo styling: grayscale filter hover:filter-none transition
    - Statistics Section (dark panel):
      - Background: bg-base-dark
      - 4 stats in grid (grid grid-cols-2 lg:grid-cols-4):
        - "12,5 Mio. €" - Gesamtfördersumme vermittelt
        - "120+" - Erfolgreich bewilligte Anträge
        - "95%" - Bewilligungsquote
        - "4,8/5" - Kundenzufriedenheit
      - Typography: Numbers in font-display text-5xl text-accent, labels in text-sm text-muted
  - [ ] 5.4 Ensure interactive page tests pass
    - Run ONLY the 2-8 tests written in 5.1
    - Verify /check form progresses through steps
    - Verify /projekte displays all case studies
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 5.1 pass
- /check page has functional multi-step form with dark design
- Form displays relevant Förderprogramme results based on answers
- /projekte page showcases 6-8 detailed project case studies
- Partner network section displays logos and descriptions
- Statistics section shows impressive numbers
- Both pages follow Tech-Zen Brutalism design principles

---

### Task Group 6: About & Blog Pages

**Dependencies:** Task Groups 1-2 (design system, navigation, footer)
**Estimated Time:** 4-5 hours
**File Locations:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/about/page.tsx` (new)
- `/Users/densen/Dropbox/sen_dev/SenFunding/app/blog/page.tsx` (new)

#### Subtasks

- [ ] 6.0 Complete About and Blog pages
  - [ ] 6.1 Write 2-8 focused tests for about and blog pages
    - Test /about page renders hero and all content sections
    - Test /about page displays mission, approach, team sections
    - Test contact form renders with correct fields
    - Test /blog page renders hero and article grid
    - Test blog articles display with correct metadata
    - Test featured article displays prominently
    - Skip exhaustive form validation and article content testing
  - [ ] 6.2 Create /about page with extensive German content (600-800 words)
    - Use HeroSection component:
      - H1: "Über Förderwerk"
      - Subline: "Ein Projekt von Studio Sen. Wir verbinden Förderberatung mit digitaler Umsetzungskraft."
    - Section 1: "Unsere Mission" (ContentGrid)
      - 4-5 detailed paragraphs (400-500 words):
        - Paragraph 1: Why Förderwerk exists - gap in market between funding consultation and implementation
        - Paragraph 2: Our vision - make funding accessible and efficient for all innovators
        - Paragraph 3: What makes us different - end-to-end service from application to deployment
        - Paragraph 4: Our values - transparency, efficiency, technical excellence
        - Paragraph 5: Long-term goal - democratize access to funding for digital transformation
      - Typography: text-lg leading-relaxed text-secondary
    - Section 2: "Unser Ansatz" (ContentGrid, 2 columns)
      - Left column - How we work:
        - Combining funding expertise with technical implementation (2-3 paragraphs, 150-200 words)
        - Strategic approach to funding applications
        - Technical excellence in project delivery
      - Right column - Our positioning:
        - Why we're unique in the market (2-3 paragraphs, 150-200 words)
        - Values and principles
        - Commitment to client success
    - Section 3: "Team" (SectionCard or ContentGrid)
      - Founder/Team profiles (2-3 profiles):
        - Name, Role (e.g., "Gründer & Förderberater")
        - Photo placeholder or initial circle
        - Bio: 100-150 words covering:
          - Background and experience
          - Expertise areas (funding, tech, industry)
          - Why they care about this work
        - Example: "Denis Sen, Gründer & Digitalisierungsexperte"
          - Background in software development and startup consulting
          - 10+ Jahre Erfahrung in Fördermittelberatung
          - Leidenschaft für innovative Technologien
      - Typography: Each profile in dark panel (SectionCard)
    - Section 4: "Studio Sen" (ContentGrid with link)
      - Brief description of parent company (2-3 paragraphs, 100-150 words):
        - Studio Sen: Design & Development Studio
        - Focus: Digital products, web applications, AI integration
        - Förderwerk as specialized offering for funded projects
      - Link: "Mehr über Studio Sen →" (external link, text-accent)
      - Visual: Optional logo or signature visual element
    - Section 5: "Kontakt" (id="kontakt" for anchor links)
      - Contact information:
        - Email: kontakt@foerderwerk.de (large, clickable)
        - Phone: +49 (0) XXX XXXXXXX
        - Address: (placeholder)
      - Contact form (dark design):
        - Fields: Name, Email, Unternehmen, Nachricht
        - Input styling: bg-surface border border-line focus:border-accent
        - Submit button: bg-accent text-base-dark hover:bg-accent-dark
        - Form grid: 2 columns on desktop, stacked on mobile
        - Labels: text-sm uppercase tracking-wide text-muted
      - Note: Form can be client-side only for now (no backend submission required in this phase)
  - [ ] 6.3 Create /blog page with article listing
    - Use HeroSection component:
      - H1: "Förderbibliothek"
      - Subline: "Wissen, Insights und Updates zu Förderprogrammen, Digitalisierung und Innovation."
    - Featured Article Section (full-width):
      - Large card with border-t-2 border-accent
      - Background: bg-surface
      - Image placeholder (aspect-ratio 16:9)
      - Category badge: "FÖRDERUNG" (text-xs uppercase tracking-wide bg-accent text-base-dark px-3 py-1)
      - Title: "Digital Jetzt 2025: Alle Förderdetails im Überblick" (font-display text-4xl lg:text-5xl)
      - Excerpt: 2-3 sentences (text-lg text-secondary)
      - Meta: Read time "8 Min. Lesezeit" + Date "15. November 2024"
      - Link: "Artikel lesen →"
    - Article Grid Section:
      - Grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
      - At least 5 article cards in SectionCard component:
        - Category badge (FÖRDERUNG, DIGITALISIERUNG, STARTUP-WISSEN, etc.)
        - Title: font-display text-section (Major Mono Display, 1.5-2rem)
        - Excerpt: 2-3 lines (text-secondary)
        - Meta: Read time + Date
        - Link: "Lesen →" (text-accent hover:underline)
      - Article examples:
        1. "EXIST-Gründerstipendium: Der komplette Leitfaden"
           - Category: FÖRDERUNG
           - Excerpt: "Alles, was Gründer:innen über das EXIST-Programm wissen müssen. Von Voraussetzungen bis zur Antragsstellung."
           - Read time: 12 Min.
        2. "Förderfähige Kosten: Was wird finanziert?"
           - Category: FÖRDERUNG
           - Excerpt: "Ein detaillierter Überblick über förderfähige Kostenarten bei Digitalisierungsprojekten."
           - Read time: 6 Min.
        3. "Von der Idee zum Antrag: Timeline und Meilensteine"
           - Category: STARTUP-WISSEN
           - Excerpt: "Schritt-für-Schritt: Wie lange dauert der Weg von der ersten Idee bis zur Förderbewilligung?"
           - Read time: 10 Min.
        4. "KI-Projekte fördern lassen: Programme und Strategien"
           - Category: DIGITALISIERUNG
           - Excerpt: "Künstliche Intelligenz strategisch finanzieren. Welche Förderprogramme eignen sich für KI-Vorhaben?"
           - Read time: 9 Min.
        5. "go-digital vs. Digital Jetzt: Der Vergleich"
           - Category: FÖRDERUNG
           - Excerpt: "Beide Programme fördern Digitalisierung. Welches passt zu Ihrem Unternehmen?"
           - Read time: 7 Min.
    - Note: Blog articles are placeholders - no need to create full article pages in this task group
  - [ ] 6.4 Ensure about and blog page tests pass
    - Run ONLY the 2-8 tests written in 6.1
    - Verify /about page displays all sections with content
    - Verify /blog page renders featured article and grid
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 6.1 pass
- /about page has extensive mission content (400-500 words in Mission section)
- Team section displays founder/team profiles
- Contact section has functional form with dark styling
- /blog page displays featured article prominently
- Blog grid shows at least 5 articles with category badges
- Both pages follow Tech-Zen Brutalism design principles
- All typography uses Major Mono Display for headlines

---

### Task Group 7: Responsive Design & Polish

**Dependencies:** Task Groups 1-6 (all pages implemented)
**Estimated Time:** 3-4 hours

#### Subtasks

- [ ] 7.0 Complete responsive design refinement and polish
  - [ ] 7.1 Write 2-8 focused tests for responsive behavior
    - Test hero headlines scale properly across breakpoints (48px → 80px → 120px)
    - Test navigation switches to hamburger menu on mobile
    - Test all grid layouts become single-column on mobile
    - Test touch targets meet 44x44px minimum on mobile
    - Test footer stacks correctly on mobile
    - Test content is readable without horizontal scrolling on all devices
    - Skip exhaustive viewport size testing and pixel-perfect testing
  - [ ] 7.2 Test and refine responsive breakpoints across all pages
    - Test on actual devices or browser DevTools:
      - Mobile: 375px (iPhone SE), 390px (iPhone 12/13), 428px (iPhone Pro Max)
      - Tablet: 768px (iPad), 820px (iPad Air), 1024px (iPad Pro)
      - Desktop: 1280px, 1440px, 1920px
    - Verify all pages from Task Groups 3-6:
      - Homepage (/)
      - /gruender
      - /kmu
      - /check
      - /projekte
      - /about
      - /blog
    - Check for layout issues:
      - Content overflow
      - Broken grids
      - Misaligned elements
      - Unreadable text sizes
  - [ ] 7.3 Ensure typography scales properly across breakpoints
    - Mobile (<768px):
      - H1 Hero: 3rem (48px)
      - H2 Display: 2.25rem (36px)
      - H3 Section: 1.75rem (28px)
      - Body L: 1.125rem (18px)
      - Body M: 1rem (16px)
    - Tablet (768-1024px):
      - H1 Hero: 5rem (80px)
      - H2 Display: 3.5rem (56px)
      - H3 Section: 2.5rem (40px)
      - Body L: 1.25rem (20px)
      - Body M: 1.125rem (18px)
    - Desktop (>1024px):
      - H1 Hero: 7.5rem (120px)
      - H2 Display: 5rem (80px)
      - H3 Section: 3rem (48px)
      - Body L: 1.375rem (22px)
      - Body M: 1.125rem (18px)
    - Update components if needed to use responsive text classes:
      - e.g., `className="text-3xl md:text-5xl lg:text-hero"`
  - [ ] 7.4 Verify touch targets on mobile (44x44px minimum)
    - Check all interactive elements:
      - Navigation links
      - Buttons (CTAs, form buttons, hamburger menu)
      - Form inputs
      - Radio buttons and checkboxes in /check form
      - Article cards and links
    - Add padding/min-height where needed to meet 44x44px minimum
    - Test on actual touch devices if possible
  - [ ] 7.5 Refine animations and transitions
    - Review all animations on all pages:
      - Hero fade-in animations
      - Navigation menu transitions
      - Card hover effects (bg-surface → bg-surface-hover)
      - Button hover effects
      - Form step transitions
    - Ensure all animations respect `prefers-reduced-motion`:
      - Add media query: `@media (prefers-reduced-motion: reduce)`
      - Disable animations for users who prefer reduced motion
      - Provide instant transitions as fallback
    - Verify animation durations are appropriate:
      - Micro-interactions: 200-300ms
      - Component transitions: 300-500ms
      - Page-level transitions: 600-800ms
  - [ ] 7.6 Ensure all hover states work properly
    - Desktop hover states:
      - Navigation links: text-secondary → text-primary
      - Buttons: bg-accent → bg-accent-dark
      - Cards: bg-surface → bg-surface-hover
      - Links: add underline or color change
    - Mobile: Ensure hover states don't cause issues
      - Consider using @media (hover: hover) for hover-only styles
      - Tap states should be instant, not hover-dependent
    - Focus states for keyboard navigation:
      - All interactive elements: outline-2 outline-offset-2 outline-accent
      - Visible and consistent across all pages
  - [ ] 7.7 Polish spacing and alignment
    - Review vertical rhythm on all pages:
      - Section padding: py-20 md:py-28 lg:py-40 (consistent)
      - Content spacing: mb-8, mb-12, mb-16 (based on hierarchy)
      - Grid gaps: gap-8 md:gap-12 lg:gap-16
    - Review horizontal padding:
      - Container padding: px-8 md:px-20 lg:px-40 (consistent)
      - Max-width: max-w-7xl mx-auto (1440px)
    - Ensure alignment is consistent:
      - Headings, body text, buttons all aligned to same grid
      - No misaligned elements or awkward spacing
  - [ ] 7.8 Ensure responsive design tests pass
    - Run ONLY the 2-8 tests written in 7.1
    - Verify typography scales correctly
    - Verify touch targets meet minimum size
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 7.1 pass
- All pages tested on mobile (375px), tablet (768px), and desktop (1440px)
- Typography scales properly: 48px → 80px → 120px for hero headlines
- Touch targets are at least 44x44px on mobile
- All animations respect `prefers-reduced-motion`
- Hover states work on desktop, tap states work on mobile
- Focus indicators are visible for keyboard navigation
- Spacing and alignment are consistent across all pages

---

### Task Group 8: Accessibility & Performance

**Dependencies:** Task Groups 1-7 (all pages complete and polished)
**Estimated Time:** 3-4 hours

#### Subtasks

- [ ] 8.0 Complete accessibility and performance optimization
  - [ ] 8.1 Write 2-8 focused tests for accessibility
    - Test all pages have proper heading hierarchy (H1 → H2 → H3)
    - Test all interactive elements are keyboard accessible
    - Test focus indicators are visible
    - Test color contrast meets WCAG 2.1 AA (4.5:1 minimum)
    - Test all images have alt text
    - Test forms have proper labels
    - Skip exhaustive screen reader testing and ARIA validation
  - [ ] 8.2 Verify color contrast ratios (WCAG 2.1 AA)
    - Test all color combinations:
      - #F5F5F5 on #0E0E0E: should be ≥15:1 (excellent)
      - #BFBFBF on #0E0E0E: should be ≥10:1 (excellent)
      - #D7A94B on #0E0E0E: should be ≥6:1 (good)
      - #BFBFBF on #141414: verify ≥4.5:1
      - #888888 on #0E0E0E: verify ≥4.5:1 (may need adjustment for small text)
    - Use browser extensions or online tools:
      - Chrome: Lighthouse accessibility audit
      - WebAIM Contrast Checker
      - axe DevTools
    - Fix any contrast issues by adjusting colors in tailwind.config.ts
    - Ensure body text (text-secondary) meets 4.5:1 minimum
    - Small text (< 18px) must meet 4.5:1, large text can be 3:1
  - [ ] 8.3 Add proper ARIA labels and semantic HTML
    - Review all pages for semantic HTML:
      - Use <nav> for navigation
      - Use <main> for main content
      - Use <section> for content sections
      - Use <article> for blog articles
      - Use <aside> for sidebars (if any)
      - Use <footer> for footer
    - Add ARIA labels where needed:
      - Hamburger menu button: aria-label="Menü öffnen" aria-expanded="false"
      - Close menu button: aria-label="Menü schließen"
      - Form inputs: proper <label> elements (not just aria-label)
      - Icon-only buttons: aria-label descriptive text
      - Navigation: aria-current="page" on current page link
    - Ensure landmark regions:
      - <nav aria-label="Hauptnavigation">
      - <main id="main-content">
      - <footer aria-label="Seiten-Fußzeile">
  - [ ] 8.4 Implement keyboard navigation support
    - Test keyboard navigation on all pages:
      - Tab through all interactive elements in logical order
      - Shift+Tab to navigate backwards
      - Enter/Space to activate buttons and links
      - Escape to close modals/menus
    - Fix tab order issues:
      - Ensure no keyboard traps
      - Hidden elements (mobile menu when closed) should have tabindex="-1" or be removed from DOM
      - Modal/menu focus should trap focus within component
    - Test hamburger menu:
      - Focus should move to menu when opened
      - Escape should close menu and return focus to hamburger button
      - Tab should cycle through menu items
  - [ ] 8.5 Add visible focus indicators (gold outline)
    - Global focus styles in globals.css:
      ```css
      *:focus-visible {
        @apply outline-2 outline-offset-2 outline-accent;
      }
      ```
    - Test focus indicators on:
      - Navigation links
      - Buttons
      - Form inputs
      - Radio buttons and checkboxes
      - Article cards and links
    - Ensure focus indicators are visible on all backgrounds (dark and light)
    - Use `focus-visible` instead of `focus` to avoid showing on mouse clicks
  - [ ] 8.6 Respect prefers-reduced-motion
    - Review all animations and transitions
    - Wrap motion-based animations in media query:
      ```css
      @media (prefers-reduced-motion: no-preference) {
        /* animations here */
      }
      ```
    - Add reduced-motion alternatives in globals.css:
      ```css
      @media (prefers-reduced-motion: reduce) {
        * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
      ```
    - Test with browser settings (enable "Reduce motion" in OS accessibility settings)
    - Ensure site is still functional without animations
  - [ ] 8.7 Run Lighthouse audits on all pages
    - Run Lighthouse in Chrome DevTools for each page:
      - Homepage (/)
      - /gruender
      - /kmu
      - /check
      - /projekte
      - /about
      - /blog
    - Target scores (minimum):
      - Performance: ≥90
      - Accessibility: ≥95
      - Best Practices: ≥90
      - SEO: ≥95
    - Fix any issues flagged by Lighthouse:
      - Performance: image optimization, code splitting
      - Accessibility: contrast, ARIA, semantic HTML
      - Best Practices: HTTPS, console errors
      - SEO: meta tags, heading hierarchy
  - [ ] 8.8 Optimize images and fonts
    - Fonts (already using next/font):
      - Verify Major Mono Display and Inter are loading with `display: 'swap'`
      - Check font files are being cached
      - Preload critical fonts if needed
    - Images (if any):
      - Use next/image for all images
      - Add proper width and height attributes
      - Use appropriate formats (WebP with fallback)
      - Lazy load images below the fold
      - Add descriptive alt text
    - Icons:
      - Inline small SVG icons (< 1KB)
      - Use SVG sprites for repeated icons
      - Consider icon fonts (Material Icons) only if already imported
  - [ ] 8.9 Optimize bundle size and performance
    - Check bundle size:
      - Run `npm run build` and review output
      - Check for large dependencies (> 100KB)
      - Remove unused dependencies
    - Code splitting:
      - Verify Next.js automatic code splitting
      - Use dynamic imports for heavy components if needed
    - Reduce JavaScript:
      - Minimize client-side JavaScript
      - Use server components where possible (Next.js 14 App Router)
    - Check Core Web Vitals:
      - First Contentful Paint (FCP): < 1.5s
      - Largest Contentful Paint (LCP): < 2.5s
      - Cumulative Layout Shift (CLS): < 0.1
      - First Input Delay (FID): < 100ms
  - [ ] 8.10 Ensure accessibility tests pass
    - Run ONLY the 2-8 tests written in 8.1
    - Verify all pages meet WCAG 2.1 AA standards
    - Verify keyboard navigation works
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 8.1 pass
- All color combinations meet WCAG 2.1 AA contrast ratios (≥4.5:1)
- All pages use semantic HTML and proper ARIA labels
- All interactive elements are keyboard accessible
- Focus indicators are visible (gold outline)
- All animations respect `prefers-reduced-motion`
- Lighthouse scores: Performance ≥90, Accessibility ≥95, Best Practices ≥90, SEO ≥95
- Fonts and images are optimized
- First Contentful Paint < 1.5s, Largest Contentful Paint < 2.5s

---

### Task Group 9: Final Testing & Quality Assurance

**Dependencies:** Task Groups 1-8 (all development complete)
**Estimated Time:** 2-3 hours

#### Subtasks

- [ ] 9.0 Complete final testing and quality assurance
  - [ ] 9.1 Review existing tests and fill critical gaps only
    - Review tests from Task Groups 1-8:
      - Task 1.1: Design system component tests (2-8 tests)
      - Task 2.1: Navigation and footer tests (2-8 tests)
      - Task 3.1: Homepage tests (2-8 tests)
      - Task 4.1: Content page tests (2-8 tests)
      - Task 5.1: Interactive page tests (2-8 tests)
      - Task 6.1: About and blog tests (2-8 tests)
      - Task 7.1: Responsive behavior tests (2-8 tests)
      - Task 8.1: Accessibility tests (2-8 tests)
    - Total existing tests: approximately 16-64 tests (varies by group)
  - [ ] 9.2 Analyze test coverage gaps for this feature only
    - Identify critical user workflows that lack test coverage:
      - End-to-end flow: Homepage → Förder-Check → Results
      - Navigation flow: All pages accessible from navigation
      - Content flow: All sections render on all pages
      - Responsive flow: Layout adapts correctly on all breakpoints
      - Accessibility flow: Keyboard navigation through entire site
    - Focus ONLY on gaps related to Tech-Zen Brutalism redesign requirements
    - Do NOT assess entire application test coverage beyond this feature
    - Prioritize end-to-end workflows over unit test gaps
  - [ ] 9.3 Write up to 10 additional strategic tests maximum
    - Add maximum of 10 new tests to fill identified critical gaps:
      - End-to-end test: Complete Förder-Check flow from homepage to results
      - Navigation test: All pages linked correctly in navigation and footer
      - Typography test: All pages use correct fonts (Major Mono Display, Inter)
      - Color test: All pages use dark theme colors correctly
      - SEO test: All pages have unique meta titles and descriptions
      - Form test: Contact form on /about page submits correctly
      - Mobile test: Hamburger menu works on mobile across all pages
      - Performance test: All pages load within performance budget (< 2.5s LCP)
      - Accessibility test: All pages have proper heading hierarchy
      - Responsive test: All pages render correctly on 375px, 768px, 1440px
    - Focus on integration points and end-to-end workflows
    - Do NOT write comprehensive coverage for all scenarios
    - Skip edge cases, performance tests, and accessibility tests unless business-critical
  - [ ] 9.4 Run feature-specific tests only
    - Run ONLY tests related to Tech-Zen Brutalism redesign feature
    - Expected total: approximately 26-74 tests (16-64 from groups 1-8 + up to 10 new)
    - Do NOT run the entire application test suite
    - Test command: `npm run test` (or specific test pattern if available)
    - Verify all tests pass
    - Fix any failing tests
  - [ ] 9.5 Manual cross-browser testing
    - Test all 7 pages on major browsers:
      - Chrome (latest)
      - Firefox (latest)
      - Safari (latest, macOS/iOS)
      - Edge (latest)
    - Check for browser-specific issues:
      - Layout rendering differences
      - Font rendering (Major Mono Display, Inter)
      - Animation/transition support
      - Form functionality
      - CSS feature support (backdrop-filter, grid, flexbox)
    - Document any browser-specific bugs
    - Apply fixes using feature detection or progressive enhancement
  - [ ] 9.6 Test on actual mobile devices
    - Test on real devices if available:
      - iOS: iPhone (Safari)
      - Android: Pixel or Samsung (Chrome)
    - Test critical flows:
      - Homepage → Navigation → Förder-Check
      - Hamburger menu open/close
      - Form input and submission
      - Article browsing on /blog
    - Check for mobile-specific issues:
      - Touch interactions
      - Viewport rendering
      - Fixed positioning (navigation)
      - Input focus/keyboard behavior
      - Performance on slower devices
  - [ ] 9.7 Screen reader testing (basic)
    - Test with at least one screen reader:
      - macOS: VoiceOver (CMD+F5)
      - Windows: NVDA (free) or JAWS
    - Test critical flows with screen reader:
      - Navigate through homepage
      - Use navigation menu
      - Fill out Förder-Check form
      - Browse blog articles
    - Verify:
      - Headings are announced correctly
      - Landmarks are announced (nav, main, footer)
      - Links are descriptive
      - Form labels are associated with inputs
      - Interactive elements are announced with correct role
    - Document any issues and fix critical ones
  - [ ] 9.8 Performance testing
    - Test page load times on 3G network (Chrome DevTools):
      - Homepage: target < 2s
      - /gruender, /kmu: target < 2.5s (more content)
      - /check: target < 2s
      - /projekte: target < 2.5s (images)
      - /about: target < 2s
      - /blog: target < 2s
    - Check Core Web Vitals on all pages:
      - First Contentful Paint (FCP): < 1.5s
      - Largest Contentful Paint (LCP): < 2.5s
      - Cumulative Layout Shift (CLS): < 0.1
      - First Input Delay (FID): < 100ms
    - Optimize if any page exceeds targets:
      - Reduce JavaScript bundle size
      - Optimize images
      - Defer non-critical CSS
      - Use font-display: swap
  - [ ] 9.9 Final code cleanup and documentation
    - Code cleanup:
      - Remove console.logs and debug code
      - Remove commented-out code
      - Remove unused imports
      - Fix linting errors (run `npm run lint`)
      - Format code (run `npx prettier --write .`)
    - Update README.md:
      - Add Tech-Zen Brutalism redesign to feature list
      - Update setup instructions if needed
      - Document new design system tokens
      - Add screenshots or links to new pages
    - Update environment variables if needed:
      - Add any new environment variables to .env.example
      - Document required variables in README
    - Add inline code comments for complex logic:
      - Förder-Check matching algorithm
      - Form state management
      - Animation implementations
  - [ ] 9.10 Final review and sign-off
    - Review all 7 pages one final time:
      - Homepage (/)
      - /gruender
      - /kmu
      - /check
      - /projekte
      - /about
      - /blog
      - Legal pages: /impressum, /datenschutz, /agb
    - Checklist:
      - All pages follow Tech-Zen Brutalism design principles
      - Massive typography (96-120px headlines) on all hero sections
      - Dark color system (#0E0E0E, #141414) used consistently
      - Gold accent (#D7A94B) used sparingly and effectively
      - No borders/shadows/gradients (only horizontal lines)
      - Generous whitespace throughout
      - Extensive German content on all pages (1,200+ words on Gründer/KMU)
      - All pages fully responsive (mobile, tablet, desktop)
      - All pages accessible (WCAG 2.1 AA)
      - All pages performant (Lighthouse ≥90)
    - Get stakeholder approval if needed
    - Mark feature as complete

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 26-74 tests total)
- No more than 10 additional tests added when filling in testing gaps
- Testing focused exclusively on Tech-Zen Brutalism redesign feature requirements
- All 7 pages tested on Chrome, Firefox, Safari, Edge
- All pages tested on actual mobile devices (iOS and Android)
- Basic screen reader testing completed on critical flows
- All pages meet performance targets (FCP < 1.5s, LCP < 2.5s)
- Code is clean, linted, and formatted
- README.md updated with redesign information
- All acceptance criteria from previous task groups verified

---

## Execution Order

Recommended implementation sequence:

1. **Task Group 1: Design System Foundation** (4-5 hours)
   - Establishes all design tokens, fonts, and reusable components
   - No dependencies, can start immediately
   - Foundation for all other groups

2. **Task Group 2: Navigation & Footer Redesign** (3-4 hours)
   - Requires design system from Group 1
   - Creates global navigation and footer used on all pages
   - Creates legal placeholder pages

3. **Task Groups 3-6: Page Development** (20-23 hours total, can be parallelized)
   - Task Group 3: Homepage Redesign (5-6 hours)
   - Task Group 4: Content Pages - Gründer & KMU (6-7 hours)
   - Task Group 5: Interactive & Showcase Pages (5-6 hours)
   - Task Group 6: About & Blog Pages (4-5 hours)
   - All require Groups 1-2 as dependencies
   - Can be worked on in parallel by different engineers if needed
   - Or sequentially in any order

4. **Task Group 7: Responsive Design & Polish** (3-4 hours)
   - Requires all pages from Groups 3-6 to be complete
   - Refines responsive behavior and animations across all pages
   - Tests on multiple devices and breakpoints

5. **Task Group 8: Accessibility & Performance** (3-4 hours)
   - Requires all pages from Groups 3-6 and polish from Group 7
   - Final accessibility and performance optimization
   - Lighthouse audits and fixes

6. **Task Group 9: Final Testing & Quality Assurance** (2-3 hours)
   - Requires all development from Groups 1-8 to be complete
   - Final testing, gap analysis, and sign-off
   - Runs all tests and performs final verification

---

## Summary

**Total Estimated Time:** 35-45 hours
**Total Pages:** 7 main pages + 3 legal pages = 10 pages total
**Total Estimated Tests:** 16-64 from development groups + up to 10 gap-filling tests = 26-74 tests maximum
**Total German Content:** 6,000+ words across all pages

**Key Deliverables:**
- Complete design system with Tech-Zen Brutalism principles
- Dark theme with massive typography (96-120px headlines)
- 7 fully responsive pages with extensive German content
- Interactive Förder-Check tool
- Accessible (WCAG 2.1 AA) and performant (Lighthouse ≥90)
- Clean, maintainable codebase with TypeScript types

**Design Philosophy:**
> "Clarity is luxury. Silence is our loudest statement."
- 90% Black → 70% Grey → 20% White, with 5-10% gold accents
- Massive headlines in Major Mono Display
- Generous whitespace as breathing room
- No borders/shadows/gradients - only horizontal lines
- Focus on content, hierarchy, and clarity

---

**Document Version:** 1.0
**Created:** 2025-11-09
**Based on Spec:** `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/specs/2025-11-09-tech-zen-brutalism-redesign/spec.md`
