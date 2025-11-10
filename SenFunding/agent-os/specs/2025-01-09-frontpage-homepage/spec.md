# Specification: SenFunding Frontpage Implementation

## Goal
Create a minimal, gold-accent marketing frontpage for SenFunding that introduces the funding consulting service, explains the value proposition for startups and SMEs, and drives users to the Förder-Check tool.

## User Stories
- As a startup founder, I want to quickly understand if SenFunding can help me get funding so that I can decide whether to use the Förder-Check tool
- As an SME owner, I want to see how digital transformation funding works so that I can evaluate if this service fits my business needs

## Specific Requirements

**Hero Section with Primary CTA**
- Full-width section with centered content, max-width 1440px
- H1 headline "Förderung trifft Flow." using Major Mono Display font
- Subline text (Option A preferred): "Wir verbinden Förderberatung mit Umsetzungskraft. Von der Idee bis zur digitalen Lösung – klar, effizient und förderfähig."
- Primary CTA button "Jetzt Förder-Check starten" linking to /check with gold accent background
- Subtle fade-in animation on page load using Framer Motion
- Minimum height 80vh on desktop, auto-height on mobile
- Background should be white with optional subtle texture or minimal graphic element

**Three Feature Blocks Section**
- Grid layout: 3 columns on desktop, 1 column stacked on mobile
- Each block contains icon (Material Icons thin style), heading, description text, and link
- Block 1 - Für Gründer:innen: Icon, heading, description text, links to /gruender
- Block 2 - Für KMU: Icon, heading, description text, links to /kmu
- Block 3 - Unsere Tools: Icon, heading, description text, links to /tools
- Cards should have thin border (1px #E0E0E0), subtle hover state with border color change to gold
- Fade-in on scroll animation for each card
- Generous whitespace between blocks (48px minimum)

**Trust/Partner Logos Section**
- Heading: "Wir sind Ihre Brücke zur Förderung" centered, using Major Mono Display
- Horizontal row of partner logos: KfW, BAFA, Hessen Trade & Invest, KMU.Digital, Stripe, Supabase/Vercel
- All logos converted to grayscale SVG format for visual consistency
- Desktop: flex row with equal spacing, Mobile: horizontal auto-scroll carousel with 1s delay infinite loop
- Each logo max-width 120px desktop, 80px mobile
- Light gray background (#F5F5F5) section with padding 80px top/bottom

**How We Work - Process Steps**
- Three-step horizontal timeline on desktop, vertical stacked on mobile
- Step 1 - Check: Icon, "Check" heading, description text about Förder-Check analysis
- Step 2 - Antrag: Icon, "Antrag" heading, description text about application support
- Step 3 - Umsetzung: Icon, "Umsetzung" heading, description text about implementation
- Connecting horizontal line between steps on desktop (thin 1px gold accent)
- Line reveal animation on scroll using Framer Motion
- Each step should have number badge (1, 2, 3) in gold circle

**Sticky Navigation Header**
- Top-positioned sticky navigation with white background and thin bottom border (#E0E0E0)
- Logo/brand name "SenFunding" or "Förderwerk" on left, links to /
- Navigation links: Für Gründer:innen (/gruender), Für KMU (/kmu), Projekte (/projekte), Über uns (/about), Blog (/blog)
- Primary CTA button "Förder-Check starten" on right, always visible
- Desktop: horizontal inline links, Mobile: hamburger menu with full-screen overlay
- Smooth scroll behavior when clicking anchor links
- Z-index 50 to stay above content, subtle shadow appears on scroll

**Footer with Three Columns**
- Dark background option OR continue white background with top border
- Column 1 - Kontakt: Email, phone number, address (Frankfurt/Main)
- Column 2 - Navigation: Impressum, Datenschutz, Blog, Über uns links
- Column 3 - Follow: LinkedIn and YouTube links with icons
- Bottom copyright line: "© 2025 Förderwerk | Ein Projekt von Studio Sen | Alle Rechte vorbehalten"
- Desktop: 3-column grid, Mobile: stacked single column
- All links should have hover state with gold accent color

**Framer Motion Animations**
- Hero section: Fade-in with slight upward slide (duration 0.8s, ease-out)
- Feature blocks: Fade-in on scroll trigger with stagger effect (0.2s delay between each)
- Process section line: Horizontal reveal from left to right on scroll
- Button hover: Subtle scale (1.02) and gold underline slide effect
- All animations should respect prefers-reduced-motion user preference
- No parallax, 3D transforms, or blur effects

**Responsive Breakpoints and Behavior**
- Mobile: < 768px - single column, full-width elements, hamburger menu
- Tablet: 768px - 1024px - 2-column grid for feature blocks, condensed navigation
- Desktop: > 1024px - full 3-column layout, horizontal navigation, max-width 1440px centered
- Touch targets minimum 44x44px on mobile for accessibility
- Font sizes: H1 48px desktop / 32px mobile, H2 32px desktop / 24px mobile, body 16px all breakpoints
- Images and logos should be optimized and use next/image component for automatic optimization

**Typography Implementation**
- Body text: Inter Regular 16px, line-height 1.6
- Headlines: Major Mono Display for H1, H2; Inter Bold for H3, H4
- Button text: Inter Medium 14px uppercase with letter-spacing 0.05em
- Color: Black (#000000) text on white, sufficient contrast for WCAG 2.1 AA
- Use CSS variables already defined in globals.css for font-family

**Accessibility Requirements**
- All interactive elements keyboard navigable with visible focus indicators (gold outline)
- Semantic HTML5 elements: nav, main, section, footer, button, a
- Alt text for all decorative images and partner logos
- ARIA labels for icon-only buttons and navigation toggle
- Skip-to-content link for keyboard users (visually hidden, appears on focus)
- Color contrast ratio minimum 4.5:1 for all text
- Heading hierarchy follows logical structure (single H1, proper H2-H3 nesting)

## Visual Design

No visual assets provided in planning/visuals/ directory. Implementation should follow design-notes.md specifications strictly.

## Existing Code to Leverage

**Typography and Font Configuration (app/layout.tsx)**
- Inter and Major Mono Display already imported from next/font/google with CSS variables
- Font variables --font-inter and --font-major-mono ready to use
- globals.css already applies Inter as default body font and Major Mono to headings

**Tailwind Configuration (tailwind.config.ts)**
- Gold accent color already defined as accent.DEFAULT: #D7A94B
- Font families configured: font-sans (Inter), font-mono (Major Mono Display)
- Can use existing Tailwind utilities like text-accent, bg-accent, border-accent

**CSS Variables and Theme (app/globals.css)**
- HSL color variables already defined for light and dark modes
- --accent, --background, --foreground, --border variables ready
- --radius set to 0.75rem for consistent border radius
- Can leverage existing theme tokens for consistent design

**Dashboard Layout Patterns (app/partner-login/dashboard/page.tsx)**
- Navigation pattern with sticky header, logo, links, and logout
- Card grid pattern with shadow and rounded corners
- Responsive max-w-7xl container with proper padding
- Button hover states with text-accent color
- Can reuse navigation structure and card styling patterns

**Package Dependencies (package.json)**
- Framer Motion already installed (v12.23.24) for animations
- Next.js 16 with App Router for routing and image optimization
- Tailwind CSS 4.1.17 for styling with tailwindcss-animate plugin
- TypeScript for type safety, React 19 for components

## Out of Scope
- Testimonials section (reserved for V2)
- Video backgrounds or embedded video content
- Live chat widget or customer support popup
- Multi-language toggle or internationalization
- Case studies carousel or dynamic project showcase
- Newsletter signup popup or modal
- Blog post preview section
- Cookie consent banner (separate implementation)
- Search functionality in navigation
- User authentication or login on frontpage
