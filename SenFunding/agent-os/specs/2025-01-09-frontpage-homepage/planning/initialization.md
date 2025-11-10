# Initial Spec Idea: SenFunding Frontpage (Homepage)

## Raw Idea
Create a comprehensive frontpage (home page) implementation for SenFunding that serves as the public-facing landing page for the funding consulting platform.

## Context Provided
- Website Structure: `/Users/densen/Dropbox/sen_dev/SenFunding/websitestructure.md`
- Design Notes: `/Users/densen/Dropbox/sen_dev/SenFunding/design-notes.md`
- Logo Files: `/Users/densen/Dropbox/sen_dev/SenFunding/logo-white.svg` and `/Users/densen/Dropbox/sen_dev/SenFunding/logo-dark.svg`
- Product Mission: `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/product/mission.md`

## Required Sections (from websitestructure.md)
1. Hero Section with headline + subline "Förderung trifft Flow" and CTA button "Jetzt Förder-Check"
2. Three Feature Blocks: "Für Gründer", "Für KMU", "Unsere Tools"
3. Trust Section with partner logos and text "Wir sind Ihre Brücke zur Förderung"
4. How We Work Section: Check → Antrag → Umsetzung process
5. Footer with links: Impressum, Datenschutz, Kontakt, Newsletter

## Tech Stack Requirements
- Next.js 14+ with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui components (New York style)
- Framer Motion for animations

## Design System Specified
- Colors: White #FFFFFF, Light Gray #F5F5F5, Medium Gray #E0E0E0, Black #000000, Gold Accent #D7A94B
- Typography: Inter (body), Major Mono Display (headlines)
- Layout: 12-column grid, max-width 1440px, centered
- Generous whitespace
- Material Icons (thin style, no emojis)
- Subtle Framer Motion animations (fade/slide)
- Responsive: Mobile single-column, hamburger menu
- WCAG 2.1 AA accessibility
