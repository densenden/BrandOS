# Specification: Tech-Zen Brutalism Website Redesign

## Goal
Transform the Förderwerk website into a minimal, powerful digital experience following "Tech-Zen Brutalism" design philosophy - maximale Klarheit + Ruhe, dabei kraftvoll und technologisch. Create extensive German content for all 7 pages with massive typography, dark surfaces, and sophisticated grey gradations.

## Design Philosophy

> "Clarity is luxury. Silence is our loudest statement."

**Core Principles:**
- Nicht dekorieren, sondern ordnen (Don't decorate, organize)
- Keine unnötigen Rahmen. Nur dort, wo Logik entsteht (No unnecessary borders)
- Große Flächen als Atemraum (Large surfaces as breathing room)
- Farbe = Fokus. Nur Gold oder Weiß heben etwas hervor (Color = Focus)
- Keine Schatten, keine Rundungen, keine Farbverläufe (No shadows, no rounded corners, no gradients)
- Alles basiert auf Fläche, Licht und Tiefe durch Tonwert (Everything based on surface, light, and depth through tone)

## User Stories
- Als Besucher möchte ich sofort die Kernbotschaft verstehen durch massive, klare Headlines
- Als Gründer möchte ich umfassende Informationen über Fördermöglichkeiten in einer ruhigen, fokussierten Umgebung lesen
- Als KMU möchte ich konkrete Lösungsansätze für digitale Transformation und Förderung finden
- Als Partner möchte ich Vertrauen durch professionelle, technologische Ästhetik aufbauen

## Typography System

### Primary Typeface: Major Mono Display
**Usage:** Headlines, Statements, Navigationsanker

| Einsatz | Größe | Gewicht | Farbe | Letter Spacing |
|---------|-------|---------|-------|----------------|
| H1 Hero | 96-120px (7.5rem) | Regular | #F5F5F5 on dark / #111 on light | -0.02em |
| H2 Display | 64-80px (5rem) | Regular | #EAEAEA | -0.01em |
| H3 Section | 48px (3rem) | Regular | #E0E0E0 | 0 |
| Label/Meta | 14-16px | Regular | #888888 | 0.15em (uppercase) |

### Secondary Typeface: Inter Variable
**Usage:** Fließtext, UI, Buttons, Captions

| Einsatz | Größe | Gewicht | Farbe |
|---------|-------|---------|-------|
| Body L | 20-22px | Regular (400) | #E0E0E0 (on dark) |
| Body M | 18px | Regular (400) | #222 (on light) |
| Small | 14px | Medium (500) | #999 |
| Button | 16px | Medium (500) | #F5F5F5 |

### Tailwind Typography Tokens

```typescript
fontFamily: {
  display: ['"Major Mono Display"', 'monospace'],
  sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
}

fontSize: {
  'hero': '7.5rem',      // 120px - Hero headlines
  'display': '5rem',     // 80px - Display headlines
  'section': '3rem',     // 48px - Section headlines
  'xl': '2rem',          // 32px - Large body
  'lg': '1.375rem',      // 22px - Body large
  'base': '1.125rem',    // 18px - Body medium
  'sm': '0.875rem',      // 14px - Small text
}

letterSpacing: {
  wide: '0.15em',
  normal: '0',
  tight: '-0.01em',
  tighter: '-0.02em',
}
```

## Color System: Tonwert-Logik

**Philosophy:** 90% Schwarz → 70% Grau → 20% Weiß
Gold (#D7A94B) nur sparsam einsetzen – 5–10% des Viewports

### Dark Mode (Primary/Recommended)

| Name | Hex | Tailwind Token | Anwendung |
|------|-----|----------------|-----------|
| base-dark | #0E0E0E | bg-base-dark | Haupt-Hintergrund |
| surface | #141414 | bg-surface | Sektionen / Panels |
| surface-hover | #222222 | bg-surface-hover | Button hover, Card hover |
| line | #2A2A2A | border-line | Linien, Trenner (1px, opacity 0.2) |
| text-primary | #F5F5F5 | text-primary | Headlines |
| text-secondary | #BFBFBF | text-secondary | Subtext, Body |
| text-muted | #888888 | text-muted | Labels, Meta |
| accent | #D7A94B | text-accent / bg-accent | Sen-Gold |

### Light Mode (Secondary)

| Name | Hex | Tailwind Token | Anwendung |
|------|-----|----------------|-----------|
| base-light | #FFFFFF | bg-white | Hintergrund |
| surface-light | #FAFAFA | bg-surface-light | Sektionen leicht abgesetzt |
| line-light | #E0E0E0 | border-line-light | Linien, Trenner |
| text-dark | #0E0E0E | text-dark | Headlines |
| text-gray | #666666 | text-gray | Body text |
| accent | #D7A94B | text-accent / bg-accent | Sen-Gold |

### Tailwind Color Tokens

```typescript
colors: {
  'base-dark': '#0E0E0E',
  'surface': {
    DEFAULT: '#141414',
    hover: '#222222',
    light: '#FAFAFA',
  },
  'line': {
    DEFAULT: '#2A2A2A',
    light: '#E0E0E0',
  },
  'text': {
    primary: '#F5F5F5',
    secondary: '#BFBFBF',
    muted: '#888888',
    dark: '#0E0E0E',
    gray: '#666666',
  },
  'accent': {
    DEFAULT: '#D7A94B',
    dark: '#C29840',
  },
}
```

## Layout & Grid Structure

### Spacing Scale
Based on 8px base unit: 8, 16, 32, 64, 128, 256px

| Bereich | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Max-Width | 1440px | 100% | 100% |
| Column-Grid | 12 Spalten / 80px Gutter | 8 Spalten / 40px | 4 Spalten / 16px |
| Outer Padding | 160px (10rem) | 80px (5rem) | 32px (2rem) |
| Section Padding Top/Bottom | 160-240px (10-15rem) | 120px (7.5rem) | 80px (5rem) |
| Line-Height | 1.4–1.6 | 1.5 | 1.6 |
| Vertical Rhythm | 8, 16, 32, 64, 128, 256px | Same | Same |

### Best Practices
- Große Texte immer zentriert oder linksbündig mit enormem Abstand
- Asymmetrische Layouts: links Text, rechts leerer Raum / Grafik
- Lass Flächen atmen, lieber zu viel als zu wenig Weißraum
- Verwende dunkle Panels mit hellen Linien als „Flächenraster"

### Tailwind Spacing Tokens

```typescript
spacing: {
  '18': '4.5rem',   // 72px
  '20': '5rem',     // 80px
  '24': '6rem',     // 96px
  '28': '7rem',     // 112px
  '32': '8rem',     // 128px
  '40': '10rem',    // 160px
  '48': '12rem',    // 192px
  '56': '14rem',    // 224px
  '64': '16rem',    // 256px
}
```

## Component Design Patterns

### Hero Blocks
```jsx
<section className="bg-base-dark text-primary min-h-screen flex flex-col justify-center py-48 px-8 md:px-24">
  <h1 className="font-display text-hero leading-tight tracking-tighter">
    Building <span className="text-accent">AI-powered</span> Systems for Human Flow
  </h1>
  <p className="mt-12 max-w-3xl font-sans text-xl text-secondary leading-relaxed">
    Our software connects design, code, and consciousness.
  </p>
</section>
```

**Requirements:**
- 100vh Höhe minimum
- Zentrale Headline in Major Mono Display
- Subline in Inter mit max-width 60ch
- Leichte Bewegung (Fade-In, Parallax optional)

### Section Cards / Produktmodule
```jsx
<div className="bg-surface border-t border-line hover:bg-surface-hover transition-colors duration-300 p-24">
  <h3 className="font-display text-section text-primary mb-8">Module Title</h3>
  <p className="font-sans text-lg text-secondary leading-relaxed max-w-2xl">
    Content description with generous spacing and breathing room.
  </p>
</div>
```

**Requirements:**
- Dark Panels: #141414 mit 1px Linie oben/unten
- Hover: leicht heller (bg-surface-hover) + subtile Translation
- Textausrichtung: links, viel Innenabstand (p-24)
- Trenner: feine horizontale Linie in #2A2A2A

### Typical Screen Rhythm
1. **Massiver Einstieg** – 1 Claim, 1 Subline
2. **Whitespace** – 200px vertical spacing
3. **Zweite Ebene** – 2 Spalten / Text links, Visual rechts
4. **Module** – dunkle Kacheln mit 1px Rahmen
5. **Outro / CTA** – volle Breite, goldener Button

## Interaction & Motion Principles

### Hover States
- Farbe bleibt gleich, aber Helligkeit +5%
- Buttons: Outline → Filled (0.3s ease-in-out)
- Cards: bg-surface → bg-surface-hover

### Scroll Motion
- Text fade-in + TranslateY(20px → 0)
- Duration: 0.6-0.8s
- Easing: ease-out
- Respect `prefers-reduced-motion`

### Section Transitions
- Dunkel zu hell mit sanftem Fade-Overlay
- No page transitions, focus on scroll-triggered animations

**Important:** Keine Schatten, keine Rundungen, keine Farbverläufe

## Layering of Depth System

| Ebene | Inhalt | Farbe | Motion |
|-------|--------|-------|--------|
| Background | Vollfläche, dunkles Grau | #0E0E0E | fixiert |
| Surface | Panels, Textblocks | #141414 | leicht parallax (optional) |
| Content | Text, Bild | Weiß, Gold | fade-in on scroll |
| UI Overlay | Linien, Icons | #2A2A2A | scroll-fixed |

## Page Structure & German Content Requirements

### 1. Home Page (/)

**Intro-Hero Section**
- Massive H1: "Förderung trifft Innovation" (96-120px)
- Subline: "Wir verbinden Förderberatung mit digitaler Umsetzungskraft. Von der ersten Idee bis zur förderfähigen Lösung – klar, effizient und zukunftssicher."
- CTA: "Jetzt Förder-Check starten"
- Background: #0E0E0E
- Text: #F5F5F5

**About Grid Section**
- 2 Spalten mit Linienraster
- Left: "Was wir machen"
  - Content: Extensive description of Förderwerk mission (3-4 paragraphs)
  - Typography: Inter 20px, line-height 1.6
- Right: Empty space or subtle line graphic
- Background: #141414

**Case-Module Section**
- 3 schwarze Panels mit 1px Border
- Each panel: Projekt-Teaser mit Titel, Kurzbeschreibung, Link
- Hover hellt auf: bg-surface-hover
- Border: #2A2A2A 1px top

**Quote Section**
- Zentrierter Text in Major Mono Display 72px
- Goldlinie oben (2px, #D7A94B)
- Quote: "Digitale Transformation braucht mehr als Technik. Sie braucht Strategie, Finanzierung und Umsetzung aus einer Hand."

### 2. Für Gründer:innen (/gruender)

**Hero**
- H1: "Für Gründer:innen & Startups"
- Subline: Extensive explanation of startup funding opportunities

**Content Sections (extensive German):**
1. **Warum Förderung für Startups?**
   - 3-4 detailed paragraphs
   - Statistics, benefits, opportunities

2. **Unsere Leistungen für Gründer**
   - Beratung zur richtigen Förderstrategie
   - Antragsunterstützung
   - Technische Umsetzung
   - Projektbegleitung

3. **Förderprogramme im Überblick**
   - EXIST-Gründerstipendium
   - INVEST – Zuschuss für Wagniskapital
   - ERP-Gründerkredit
   - Digital Jetzt
   - Each with detailed description (2-3 paragraphs)

4. **Erfolgsgeschichten**
   - 2-3 case studies mit Namen, Branche, Fördersumme, Ergebnis

5. **Der Weg zur Förderung**
   - Step-by-step process
   - Timeline expectations
   - Requirements

**CTA Section**
- "Bereit für den nächsten Schritt?"
- Button: "Jetzt Förder-Check starten"

### 3. Für KMU & Unternehmen (/kmu)

**Hero**
- H1: "Digitale Transformation fördern lassen"
- Subline: Für etablierte Unternehmen und KMU

**Content Sections (extensive German):**
1. **Digitalisierung strategisch finanzieren**
   - Why digital transformation needs funding
   - Benefits for established companies
   - Risk mitigation through funding

2. **Förderprogramme für KMU**
   - go-digital
   - Digital Jetzt
   - Investitionsförderung
   - Innovationsgutscheine
   - Each with extensive details

3. **Typische Anwendungsfälle**
   - E-Commerce-Plattformen
   - CRM & ERP-Systeme
   - Automatisierung & KI
   - Cloud-Migration
   - Each with 2-3 paragraphs, costs, funding amounts

4. **Unser Prozess**
   - Detailed step-by-step from consultation to implementation

5. **ROI & Wirtschaftlichkeit**
   - How funding improves ROI
   - Example calculations
   - Long-term benefits

### 4. Förder-Tool / Digital-Check (/check)

**Hero**
- H1: "Förder-Check"
- Subline: "In 3 Minuten zur Förderempfehlung"

**Interactive Tool Section**
- Multi-step form (dark design)
- Questions about:
  - Company type (Startup, KMU, Unternehmen)
  - Project type (Digitalisierung, Innovation, Expansion)
  - Project scope (< 50k, 50-250k, > 250k)
  - Region
  - Timeline

**Results Section**
- Show matching Förderprogramme
- Estimated funding amount
- Next steps
- CTA: "Beratungsgespräch vereinbaren"

### 5. Projekte & Partner (/projekte)

**Hero**
- H1: "Projekte & Partner"
- Subline: "Erfolgreiche Förderungen in der Praxis"

**Content Sections:**
1. **Projekt-Showcase**
   - 6-8 detailed project case studies
   - Each with:
     - Company name & industry
     - Challenge description (2-3 paragraphs)
     - Solution approach
     - Funding program used
     - Funding amount
     - Results & impact
     - Technologies used

2. **Partner-Netzwerk**
   - Fördergeber: KfW, BAFA, Hessen Trade & Invest
   - Technologie-Partner: Stripe, Supabase, Vercel
   - Each with logo and description

3. **Statistiken**
   - Total funding secured
   - Number of successful applications
   - Average funding amount
   - Client satisfaction

### 6. Über uns / Team / Kontakt (/about)

**Hero**
- H1: "Über Förderwerk"
- Subline: "Ein Projekt von Studio Sen"

**Content Sections:**
1. **Unsere Mission**
   - Extensive description of vision and mission (4-5 paragraphs)
   - Philosophy behind Förderwerk
   - Why we exist

2. **Unser Ansatz**
   - How we combine funding consultation with technical implementation
   - Our unique positioning
   - Values and principles

3. **Team**
   - Founder/Team profiles
   - Expertise areas
   - Background and experience

4. **Studio Sen**
   - Link to Studio Sen portfolio
   - Brief description of parent company

5. **Kontakt**
   - Email: kontakt@foerderwerk.de
   - Phone: +49 (0) XXX XXXXXXX
   - Address
   - Contact form

### 7. Blog / Förderbibliothek (/blog)

**Hero**
- H1: "Förderbibliothek"
- Subline: "Wissen, Insights und Updates zu Förderprogrammen"

**Content Structure:**
1. **Featured Article**
   - Latest/most important article
   - Large image or graphic
   - Full-width layout

2. **Article Grid**
   - Dark cards with 1px border
   - Each article:
     - Category label (Förderung, Digitalisierung, Innovation)
     - Title (Major Mono Display)
     - Excerpt (2-3 lines)
     - Read time
     - Date

**Article Categories:**
- Förderprogramme im Detail
- Digitalisierung
- Startup-Wissen
- Case Studies
- Rechtliches & Compliance

**Sample Articles (titles):**
1. "Digital Jetzt: Alle Förderdetails für 2025"
2. "EXIST-Gründerstipendium: Der komplette Leitfaden"
3. "Förderfähige Kosten: Was wird finanziert?"
4. "Von der Idee zum Antrag: Timeline und Meilensteine"
5. "KI-Projekte fördern lassen: Programme und Strategien"

## Navigation Design

### Desktop Navigation
- Logo: "FÖRDERWERK" (Major Mono Display, uppercase, tracking-wide)
- Links: Für Gründer:innen, Für KMU, Projekte, Über uns, Blog
- CTA: "Förder-Check" (gold button)
- Background: bg-base-dark with border-b border-line
- Sticky positioning

### Mobile Navigation
- Hamburger menu (3 horizontal lines)
- Full-screen overlay: bg-base-dark
- Large navigation links (Major Mono Display, 32px)
- Fade-in animation

## Footer Design

**Layout:** 2 columns on desktop, stacked on mobile

**Column 1 - Kontakt**
- Heading: "Kontakt" (Major Mono Display, uppercase, 14px, tracking-wide, #888)
- Email: kontakt@foerderwerk.de
- Phone: +49 (0) XXX XXXXXXX
- Address

**Column 2 - Navigation**
- Heading: "Navigation"
- Links: Für Gründer:innen, Für KMU, Förder-Check, Projekte, Über uns, Blog
- Legal: Impressum, Datenschutz, AGB

**Legal Links:**
- Impressum: Link to separate /impressum page (create basic legal page)
- Datenschutz: Link to /datenschutz page
- AGB: Link to /agb page

**Copyright Line:**
- Border-top: #2A2A2A 2px
- Text: "© 2025 Förderwerk | Ein Projekt von Studio Sen | Alle Rechte vorbehalten"
- Text color: #888888
- Centered

**Goldlinie oben:** 2px solid #D7A94B above footer

## Signature Visual Modules

| Modul | Beschreibung | Stil |
|-------|--------------|------|
| Intro-Hero | Text + weicher Scrollfade | Schwarz/Gold, 100vh |
| About Grid | 2 Spalten mit Linienraster | Dunkelgrau, asymmetrisch |
| Case-Module | Schwarze Panels mit 1px Border | Hover hellt auf |
| Quote Section | Zentrierter Text + Goldlinie | Monospace, 72px |
| Footer | Goldlinie oben, 2 Spalten | Text #BFBFBF |

## Accessibility Requirements

### WCAG 2.1 AA Compliance
- **Color Contrast:**
  - #F5F5F5 on #0E0E0E: ≥ 15:1 (excellent)
  - #BFBFBF on #0E0E0E: ≥ 10:1 (excellent)
  - #D7A94B on #0E0E0E: ≥ 6:1 (good)
  - All combinations must meet 4.5:1 minimum

- **Keyboard Navigation:**
  - All interactive elements focusable
  - Visible focus indicators (gold outline 2px)
  - Tab order follows logical reading order

- **Semantic HTML:**
  - Proper heading hierarchy (H1 → H2 → H3)
  - Semantic elements: nav, main, section, article, footer
  - ARIA labels for icon-only buttons

- **Motion:**
  - Respect `prefers-reduced-motion`
  - Provide alternatives to motion-based interactions

## Responsive Breakpoints

```typescript
screens: {
  'sm': '640px',   // Mobile landscape
  'md': '768px',   // Tablet
  'lg': '1024px',  // Desktop
  'xl': '1280px',  // Large desktop
  '2xl': '1536px', // Extra large
}
```

### Typography Scaling

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| H1 Hero | 48px (3rem) | 80px (5rem) | 120px (7.5rem) |
| H2 Display | 36px (2.25rem) | 56px (3.5rem) | 80px (5rem) |
| H3 Section | 28px (1.75rem) | 40px (2.5rem) | 48px (3rem) |
| Body L | 18px | 20px | 22px |
| Body M | 16px | 18px | 18px |

### Layout Adjustments

**Mobile (<768px):**
- Single column layouts
- Reduced outer padding (32px)
- Reduced section padding (80px top/bottom)
- Hero height: auto (not 100vh)
- Navigation: hamburger menu

**Tablet (768-1024px):**
- 2 column grids where appropriate
- Medium padding (80px outer)
- Section padding: 120px top/bottom

**Desktop (>1024px):**
- Full layout with max-width 1440px
- Large padding (160px outer)
- Section padding: 160-240px top/bottom
- Multi-column grids (up to 3 columns)

## Technical Implementation

### Technology Stack
- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Fonts:** Major Mono Display (Google Fonts), Inter Variable (Google Fonts)
- **Animation:** Framer Motion
- **Components:** shadcn/ui (customized for dark theme)
- **Icons:** Material Icons (thin style, minimal use)

### File Structure

```
app/
  layout.tsx (update with new fonts and dark theme)
  page.tsx (homepage - complete redesign)
  globals.css (update with new design tokens)

  gruender/
    page.tsx (extensive German content)

  kmu/
    page.tsx (extensive German content)

  check/
    page.tsx (interactive tool)

  projekte/
    page.tsx (project showcase)

  about/
    page.tsx (about, team, contact)

  blog/
    page.tsx (article listing)

  impressum/
    page.tsx (legal - impressum)

  datenschutz/
    page.tsx (legal - privacy)

  agb/
    page.tsx (legal - terms)

  _components/
    navigation.tsx (update with new design)
    footer.tsx (update with new design)
    hero-section.tsx (new massive hero component)
    section-card.tsx (dark panel component)
    quote-section.tsx (centered quote component)
    content-grid.tsx (2-column grid component)

tailwind.config.ts (update with all design tokens)
```

### Google Fonts Integration

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google'
import { Major_Mono_Display } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const majorMono = Major_Mono_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-major-mono',
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${inter.variable} ${majorMono.variable}`}>
      <body className="bg-base-dark text-primary font-sans">
        {children}
      </body>
    </html>
  )
}
```

## Performance Requirements

- **Lighthouse Scores:**
  - Performance: ≥ 90
  - Accessibility: ≥ 95
  - Best Practices: ≥ 90
  - SEO: ≥ 95

- **Loading Times:**
  - First Contentful Paint: < 1.5s
  - Largest Contentful Paint: < 2.5s
  - Total page load: < 2s on 3G

- **Optimization:**
  - Use `next/font` for font optimization
  - Use `next/image` for all images
  - Lazy load below-fold content
  - Minimize JavaScript bundle
  - Server-side rendering for content pages

## SEO Requirements

- **Meta Tags:**
  - Unique title and description for each page
  - Open Graph tags for social sharing
  - Canonical URLs

- **Structured Data:**
  - Organization schema
  - Article schema for blog posts
  - Service schema for main pages

- **Language:**
  - `lang="de"` on html element
  - German content throughout
  - Hreflang tags if multi-language in future

## Content Strategy

### Tone of Voice (German)
- **Professionell aber zugänglich:** Clear, confident, but not corporate
- **Technologisch kompetent:** Show expertise without jargon
- **Handlungsorientiert:** Focus on action and results
- **Klar und präzise:** No fluff, direct communication
- **Vertrauenswürdig:** Build credibility through substance

### Content Length Guidelines
- **Homepage:** 600-800 words total
- **Für Gründer:** 1,200-1,500 words
- **Für KMU:** 1,200-1,500 words
- **Förder-Check:** 400-600 words + tool
- **Projekte:** 800-1,000 words + case studies
- **Über uns:** 600-800 words
- **Blog articles:** 800-1,200 words each

## Out of Scope

The following are explicitly NOT included in this specification:

- Backend API changes (except for /check tool if needed)
- Database schema changes
- Partner-Dashboard functionality (separate feature)
- Admin dashboard redesign
- User authentication beyond existing
- E-commerce/payment functionality
- Multi-language support (German only for now)
- Native mobile apps
- PDF generation for funding applications
- CRM integration
- Email marketing automation
- Analytics dashboard

## Success Metrics

### Visual Quality
- Massive headlines create immediate impact
- Dark surfaces provide calm, focused reading experience
- Gold accents draw attention to key CTAs
- Generous whitespace creates breathing room
- No unnecessary visual elements

### User Experience
- Clear information hierarchy on all pages
- Smooth, subtle animations enhance experience
- Fast page loads (< 2s)
- Perfect responsive behavior
- Excellent accessibility scores

### Content Quality
- Comprehensive German content on all pages
- Clear value proposition for Gründer and KMU
- Helpful, actionable information
- Professional tone throughout
- SEO-optimized content

### Technical Excellence
- Clean, maintainable code
- TypeScript types throughout
- Reusable component architecture
- Optimized performance
- WCAG 2.1 AA compliant

---

**Document Version:** 1.0
**Created:** 2025-11-09
**Philosophy:** Tech-Zen Brutalism - "Clarity is luxury. Silence is our loudest statement."
