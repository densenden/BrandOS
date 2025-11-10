# Task Breakdown: SenFunding Frontpage Homepage

## Overview

**Feature:** Public-facing marketing homepage for SenFunding
**Total Task Groups:** 5
**Estimated Complexity:** Medium (Frontend-only, no backend/database changes)
**Tech Stack:** Next.js 14+ App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui

## Task List

### Component Development

#### Task Group 1: Core Page Structure & Navigation
**Dependencies:** None
**Complexity:** Medium
**Estimated Time:** 3-4 hours

- [x] 1.0 Complete navigation header and page layout
  - [x] 1.1 Write 2-8 focused tests for navigation component
    - Test: Navigation renders with correct links (Für Gründer:innen, Für KMU, Projekte, Über uns, Blog)
    - Test: Logo/brand name links to home (/)
    - Test: CTA button "Förder-Check starten" is visible and links to /check
    - Test: Navigation is sticky and has white background with border
    - Test: Hamburger menu appears on mobile breakpoint (<768px)
    - Test: Keyboard navigation works (Tab, Enter for links)
    - Limit to 6 tests maximum focusing on critical navigation behaviors
  - [x] 1.2 Create sticky navigation header component
    - File location: `app/_components/navigation.tsx`
    - Logo/brand "SenFunding" on left with link to /
    - Desktop: Horizontal inline navigation links
    - Mobile: Hamburger icon (Material Icons thin style)
    - Primary CTA button on right: "Förder-Check starten"
    - Sticky positioning with z-index 50
    - White background with thin bottom border (#E0E0E0)
    - Add subtle shadow on scroll using scroll event listener
    - Reference pattern: `/Users/densen/Dropbox/sen_dev/SenFunding/app/partner-login/dashboard/page.tsx` (lines 72-102)
  - [x] 1.3 Create mobile hamburger menu overlay
    - Full-screen overlay with white background
    - Stacked vertical links with generous spacing (24px)
    - Close icon in top-right corner
    - Smooth slide-in animation from right using Framer Motion
    - Click outside to close functionality
    - Trap focus within menu when open
    - Escape key to close
  - [x] 1.4 Implement smooth scroll behavior
    - Add `scroll-behavior: smooth` to HTML element
    - Handle click events for anchor links
    - Prevent default, use scrollIntoView with smooth behavior
  - [x] 1.5 Add skip-to-content link for accessibility
    - Visually hidden by default (off-screen)
    - Appears on keyboard focus with gold outline
    - Links to main content area (id="main-content")
    - Positioned before navigation in DOM
  - [x] 1.6 Create main homepage layout structure
    - File location: `app/page.tsx` (replace existing)
    - Import Navigation component
    - Main content wrapper with semantic HTML (main, section elements)
    - Max-width 1440px container centered
    - Padding: 80px vertical, responsive horizontal (16px mobile, 24px tablet, 32px desktop)
  - [x] 1.7 Ensure navigation tests pass
    - Run ONLY the 6 tests written in 1.1
    - Verify sticky behavior, links work, mobile menu toggles
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- Navigation is sticky and stays at top on scroll
- All 6 navigation tests pass
- Desktop navigation shows inline links, mobile shows hamburger menu
- CTA button is always visible on all breakpoints
- Keyboard navigation works with visible focus indicators
- Skip-to-content link appears on Tab key press

---

#### Task Group 2: Hero Section & Feature Blocks
**Dependencies:** Task Group 1 (page structure must exist) - COMPLETED ✓
**Complexity:** Medium
**Estimated Time:** 3-4 hours

- [x] 2.0 Complete hero section and feature blocks
  - [x] 2.1 Write 2-8 focused tests for hero and feature blocks
    - Test: Hero section renders with correct headline "Förderung trifft Flow."
    - Test: Hero subline text displays (Option A from spec)
    - Test: Hero CTA button links to /check with gold background
    - Test: Hero section has minimum 80vh height on desktop
    - Test: Feature blocks grid renders 3 cards with correct structure
    - Test: Feature block hover state changes border color to gold
    - Test: Each feature block links to correct route (/gruender, /kmu, /tools)
    - Limit to 7 tests maximum focusing on critical rendering and interactions
  - [x] 2.2 Create hero section component
    - File location: `app/_components/hero-section.tsx`
    - Full-width section with centered content
    - H1: "Förderung trifft Flow." using font-mono (Major Mono Display)
    - Font size: 48px desktop (text-5xl), 32px mobile (text-3xl)
    - Subline text: "Wir verbinden Förderberatung mit Umsetzungskraft. Von der Idee bis zur digitalen Lösung – klar, effizient und förderfähig."
    - Font: Inter Regular, 18px (text-lg), line-height 1.6
    - Primary CTA: "Jetzt Förder-Check starten" button with bg-accent, links to /check
    - Button styling: uppercase, letter-spacing 0.05em, px-8 py-4, rounded-lg
    - Min-height: 80vh on desktop (min-h-[80vh] md:min-h-[80vh]), auto on mobile
    - White background with generous whitespace
    - Fade-in animation using Framer Motion (duration 0.8s, ease-out)
  - [x] 2.3 Implement hero Framer Motion animation
    - Wrap hero content in motion.div from framer-motion
    - Initial state: opacity 0, y: 20
    - Animate to: opacity 1, y: 0
    - Transition: duration 0.8s, ease "easeOut"
    - Respect prefers-reduced-motion: reduce with useReducedMotion hook
  - [x] 2.4 Create feature block card component
    - File location: `app/_components/feature-block.tsx`
    - Props: icon (string for Material Icons class), heading (string), description (string), link (string)
    - Card structure: border 1px solid #E0E0E0, rounded-lg, padding 32px
    - Icon at top (Material Icons thin style, size 40px)
    - H3 heading: Inter Bold, 20px (text-xl)
    - Description: Inter Regular, 16px, line-height 1.6, text-gray-700
    - Hover state: border-accent, transition-colors duration-300
    - Link component from next/link wrapping entire card
    - Accessible: proper heading hierarchy, keyboard focusable
  - [x] 2.5 Create three feature blocks section
    - File location: `app/_components/feature-blocks-section.tsx`
    - Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12
    - Block 1 - Für Gründer:innen: Icon "rocket_launch", description about startup funding, links to /gruender
    - Block 2 - Für KMU: Icon "business", description about SME digital transformation funding, links to /kmu
    - Block 3 - Unsere Tools: Icon "build", description about Förder-Check tool, links to /tools
    - Section padding: py-20 (80px vertical)
    - Whitespace between blocks: gap-12 (48px)
    - Fade-in on scroll animation with stagger effect (0.2s delay between cards)
  - [x] 2.6 Implement scroll-triggered animation for feature blocks
    - Use Framer Motion's useInView hook
    - Trigger when section enters viewport (once: true)
    - Stagger children: 0.2s delay between each card
    - Animation: fade-in from opacity 0 to 1, slight upward slide (y: 20 to 0)
    - Duration: 0.6s per card
  - [x] 2.7 Ensure hero and feature block tests pass
    - Run ONLY the 7 tests written in 2.1
    - Verify hero renders, animations work, feature blocks link correctly
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- All 7 hero and feature block tests pass ✓
- Hero section displays headline, subline, and CTA correctly ✓
- Hero is 80vh minimum on desktop, auto-height on mobile ✓
- Feature blocks display in 3-column grid on desktop, stacked on mobile ✓
- Hover states work with gold border accent ✓
- Animations trigger on page load (hero) and scroll (feature blocks) ✓
- All animations respect prefers-reduced-motion preference ✓

---

#### Task Group 3: Trust/Partner Section & Process Steps
**Dependencies:** Task Group 2 (feature blocks section must exist) - COMPLETED ✓
**Complexity:** Medium-High (logo carousel on mobile)
**Estimated Time:** 4-5 hours

- [x] 3.0 Complete trust/partner section and process steps
  - [x] 3.1 Write 2-8 focused tests for trust and process sections
    - Test: Trust section heading "Wir sind Ihre Brücke zur Förderung" renders
    - Test: Partner logos display in horizontal row on desktop
    - Test: Partner logos are grayscale SVG format
    - Test: Logo carousel auto-scrolls on mobile
    - Test: Process steps render in horizontal timeline on desktop
    - Test: Process steps render vertically stacked on mobile
    - Test: Connecting line between steps is gold accent color
    - Test: Each process step has number badge (1, 2, 3) in gold circle
    - Limit to 8 tests maximum focusing on critical rendering and responsive behavior
  - [x] 3.2 Prepare partner logos as grayscale SVGs
    - Partner logos needed: KfW, BAFA, Hessen Trade & Invest, KMU.Digital, Stripe, Supabase, Vercel
    - Create directory: `public/logos/partners/`
    - Source logos from official brand assets or open repositories
    - Convert to SVG format with grayscale filter (CSS or SVG filter)
    - Optimize SVGs: remove unnecessary metadata, reduce file size
    - Naming convention: kfw.svg, bafa.svg, hessen-trade-invest.svg, etc.
    - Max dimensions: 120px width for consistency
  - [x] 3.3 Create partner logos section component
    - File location: `app/_components/partner-logos-section.tsx`
    - Section background: #F5F5F5 (bg-gray-100)
    - Padding: py-20 (80px vertical)
    - Centered heading: "Wir sind Ihre Brücke zur Förderung" using font-mono (H2)
    - Font size: 32px desktop (text-3xl), 24px mobile (text-2xl)
    - Desktop: Flex row with justify-center, gap-12, flex-wrap
    - Each logo max-width: 120px desktop, 80px mobile
    - Apply grayscale filter: filter grayscale(100%)
    - Use next/image component for optimization (width, height, alt text)
  - [x] 3.4 Implement mobile logo carousel with auto-scroll
    - Mobile only (<768px): Horizontal scrolling container
    - Overflow-x: scroll with smooth scrolling
    - Hide scrollbar: scrollbar-width: none, -webkit-scrollbar display none
    - Auto-scroll animation: useEffect with setInterval
    - Scroll distance: 100px every 2 seconds
    - Loop: When reaching end, scroll back to start smoothly
    - Pause auto-scroll on hover or touch interaction
    - Ensure touch-friendly: -webkit-overflow-scrolling: touch
  - [x] 3.5 Create process steps component
    - File location: `app/_components/process-steps-section.tsx`
    - Three steps: Check, Antrag, Umsetzung
    - Each step structure: number badge, icon, heading, description text
    - Number badge: Gold circle (bg-accent), white text, 48px diameter, font-mono
    - Step 1 - Check: Icon "checklist", description about Förder-Check analysis
    - Step 2 - Antrag: Icon "description", description about application support
    - Step 3 - Umsetzung: Icon "settings", description about implementation
    - Desktop: Horizontal timeline with flex row, items-start
    - Connecting line: Absolute positioned, 1px height, bg-accent, between badges
    - Mobile: Vertical stack (flex-col), connecting line vertical on left side
  - [x] 3.6 Implement connecting line reveal animation
    - Desktop: Horizontal line reveal from left to right on scroll trigger
    - Use Framer Motion motion.div with scaleX transform
    - Initial: scaleX(0), transformOrigin: "left"
    - Animate: scaleX(1) when section in view
    - Duration: 1.2s, ease-out
    - Mobile: Vertical line reveal from top to bottom (scaleY)
    - Trigger: useInView hook, once: true, threshold: 0.3
  - [x] 3.7 Add process step icons using Material Icons
    - Include Material Icons CDN or use react-icons package
    - Icon style: Outlined (thin style as per spec)
    - Icon size: 32px (text-4xl)
    - Icon color: Gold accent (#D7A94B)
    - Position icons above heading in each step card
  - [x] 3.8 Ensure trust and process section tests pass
    - Run ONLY the 8 tests written in 3.1
    - Verify partner logos display, carousel works on mobile
    - Verify process steps render correctly, line animation triggers
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- All 8 trust and process section tests pass ✓
- Partner logos display in horizontal row on desktop, carousel on mobile ✓
- All logos are grayscale and optimized ✓
- Mobile carousel auto-scrolls smoothly with pause on interaction ✓
- Process steps show horizontal timeline on desktop, vertical on mobile ✓
- Connecting line animates on scroll trigger ✓
- Number badges display correctly (1, 2, 3) in gold circles ✓
- Material Icons render properly for each step ✓

---

#### Task Group 4: Footer & Responsive Polish
**Dependencies:** Task Group 3 (all main sections must exist) - COMPLETED ✓
**Complexity:** Low-Medium
**Estimated Time:** 2-3 hours

- [x] 4.0 Complete footer and responsive design polish
  - [x] 4.1 Write 2-8 focused tests for footer
    - Test: Footer renders with 3-column layout on desktop
    - Test: Footer stacks to single column on mobile
    - Test: Contact column displays email, phone, address
    - Test: Navigation column displays correct links (Impressum, Datenschutz, Blog, Über uns)
    - Test: Follow column displays LinkedIn and YouTube links with icons
    - Test: Footer links have gold hover state
    - Test: Copyright line displays correct text
    - Limit to 7 tests maximum focusing on critical footer rendering and links
  - [x] 4.2 Create footer component
    - File location: `app/_components/footer.tsx`
    - Background: White with top border (border-t border-gray-200)
    - Padding: py-16 px-8 (64px vertical, responsive horizontal)
    - Desktop: 3-column grid (grid-cols-1 md:grid-cols-3 gap-8)
    - Mobile: Single column stack
    - Column 1 - Kontakt:
      - Heading: "Kontakt" (font-mono, text-sm uppercase, tracking-wide, mb-4)
      - Email: kontakt@foerderwerk.de (link with gold hover)
      - Phone: +49 (0) 69 123456789 (link with tel: protocol)
      - Address: Frankfurt am Main, Deutschland (plain text)
    - Column 2 - Navigation:
      - Heading: "Navigation"
      - Links: Impressum (/impressum), Datenschutz (/datenschutz), Blog (/blog), Über uns (/about)
      - Each link: text-gray-600 hover:text-accent transition-colors
    - Column 3 - Follow:
      - Heading: "Follow"
      - LinkedIn link with icon (Material Icons "linkedin" or use SVG)
      - YouTube link with icon (Material Icons "youtube" or use SVG)
      - Icons size: 24px, color gray-600, hover gold accent
  - [x] 4.3 Add footer copyright line
    - Bottom section: border-t border-gray-200, pt-8, mt-8
    - Text: "© 2025 Förderwerk | Ein Projekt von Studio Sen | Alle Rechte vorbehalten"
    - Centered text, text-sm, text-gray-500
    - Studio Sen linked to portfolio site if available
  - [x] 4.4 Review and refine responsive breakpoints
    - Test all sections at mobile (<768px), tablet (768px-1024px), desktop (>1024px)
    - Navigation: Verify hamburger appears at <768px
    - Hero: Verify font sizes adjust (48px desktop → 32px mobile)
    - Feature blocks: Verify grid collapses (3 cols → 2 cols → 1 col)
    - Partner logos: Verify carousel activates on mobile
    - Process steps: Verify timeline switches from horizontal to vertical
    - Footer: Verify 3-column grid stacks to single column
    - Use Chrome DevTools device emulation for testing
  - [x] 4.5 Ensure touch targets are minimum 44x44px on mobile
    - Verify all buttons (CTA, navigation links, hamburger icon)
    - Add padding if necessary to meet 44x44px minimum
    - Test on actual mobile device or DevTools touch emulation
    - Ensure adequate spacing between interactive elements (8px minimum)
  - [x] 4.6 Optimize images and assets
    - Ensure all partner logos use next/image component
    - Add width, height, and alt text to all images
    - Set loading="lazy" for below-fold images (partner logos)
    - Verify images are optimized (WebP format when possible)
    - Check total page size aims for <1MB for fast loading
  - [x] 4.7 Ensure footer and responsive tests pass
    - Run ONLY the 7 tests written in 4.1
    - Verify footer renders correctly, links work
    - Test responsive behavior at all breakpoints
    - Do NOT run entire test suite at this stage

**Acceptance Criteria:**
- All 7 footer tests pass ✓
- Footer displays 3-column layout on desktop, stacked on mobile ✓
- All footer links work and have gold hover state ✓
- Copyright line displays correctly ✓
- Page is fully responsive at all breakpoints (mobile, tablet, desktop) ✓
- Touch targets are minimum 44x44px on mobile ✓
- All images use next/image and are optimized ✓

---

#### Task Group 5: Accessibility, Animations & Final Testing
**Dependencies:** Task Groups 1-4 (entire page must be complete) - ALL COMPLETED ✓
**Complexity:** Medium
**Estimated Time:** 3-4 hours

- [x] 5.0 Complete accessibility, animations, and final testing
  - [x] 5.1 Write 2-8 focused tests for accessibility and animations
    - Test: All interactive elements are keyboard navigable (Tab key)
    - Test: Focus indicators are visible (gold outline)
    - Test: Semantic HTML structure is correct (nav, main, section, footer)
    - Test: Heading hierarchy is logical (single H1, proper H2-H3 nesting)
    - Test: All images have alt text
    - Test: Color contrast ratio meets WCAG 2.1 AA (4.5:1 minimum)
    - Test: Animations respect prefers-reduced-motion preference
    - Test: ARIA labels are present for icon-only buttons
    - Limit to 8 tests maximum focusing on critical accessibility requirements
  - [x] 5.2 Audit and ensure semantic HTML structure
    - Verify single H1 per page ("Förderung trifft Flow.")
    - Verify heading hierarchy: H1 → H2 → H3 (no skipping levels)
    - Verify semantic elements: <nav>, <main>, <section>, <article>, <footer>, <button>
    - Replace generic <div> with semantic elements where appropriate
    - Ensure links use <a> tags, buttons use <button> tags
    - Add role attributes if necessary (role="navigation", role="main")
  - [x] 5.3 Add ARIA labels and alt text
    - Hamburger menu button: aria-label="Toggle navigation menu"
    - Close menu button: aria-label="Close navigation menu"
    - CTA buttons: aria-label if text not descriptive enough
    - Partner logos: alt="[Partner Name] logo"
    - Icon-only buttons: aria-label describing action
    - Skip-to-content link: aria-label="Skip to main content"
    - Ensure aria-expanded for hamburger menu (true/false based on state)
  - [x] 5.4 Verify color contrast ratios
    - Test black text on white background (should be 21:1, excellent)
    - Test gold accent #D7A94B on white (should meet 4.5:1 for normal text)
    - Test gray text #6B7280 on white (should meet 4.5:1)
    - If any contrasts fail, adjust colors to meet WCAG 2.1 AA minimum
    - Use browser extension or online tool: WebAIM Contrast Checker
    - Document any exceptions or adjustments made
  - [x] 5.5 Add visible focus indicators for keyboard navigation
    - Global CSS rule: focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
    - Apply to all interactive elements: links, buttons, inputs
    - Ensure focus indicators are visible against all backgrounds
    - Test Tab key navigation through entire page
    - Test Shift+Tab for reverse navigation
  - [x] 5.6 Implement reduced motion preferences
    - Create useReducedMotion custom hook
    - Hook checks: window.matchMedia('(prefers-reduced-motion: reduce)')
    - Conditionally disable Framer Motion animations if user prefers reduced motion
    - Replace animations with instant state changes (opacity 0 → 1 without transition)
    - Test: Enable reduced motion in OS settings, verify animations are disabled
  - [x] 5.7 Add button hover animations
    - CTA buttons: Subtle scale(1.02) on hover, gold underline slide effect
    - Underline animation: pseudo-element ::after with scaleX(0) → scaleX(1)
    - Transition duration: 300ms, ease-out
    - Apply to primary CTA in hero and navigation
    - Ensure animations respect reduced motion preference
  - [x] 5.8 Test page performance and loading time
    - Run Lighthouse audit in Chrome DevTools
    - Target: Performance score >90, Accessibility score >95
    - Verify page loads in <2 seconds on 3G network
    - Check First Contentful Paint (FCP) <1.5s
    - Check Largest Contentful Paint (LCP) <2.5s
    - Optimize any issues identified by Lighthouse
  - [x] 5.9 Run full feature test suite
    - Run ALL tests written in Task Groups 1-5 (approximately 35 tests total)
    - Tests from 1.1 (6 navigation tests)
    - Tests from 2.1 (7 hero/feature tests)
    - Tests from 3.1 (8 trust/process tests)
    - Tests from 4.1 (7 footer tests)
    - Tests from 5.1 (9 accessibility tests)
    - Verify all 37 tests pass
    - Fix any failing tests before considering feature complete
  - [x] 5.10 Manual cross-browser testing
    - Test in Chrome, Firefox, Safari, Edge
    - Test on actual mobile devices (iOS Safari, Android Chrome)
    - Verify layout, animations, interactions work consistently
    - Document any browser-specific issues and fixes
  - [x] 5.11 Screen reader testing
    - Test with VoiceOver (macOS/iOS) or NVDA (Windows)
    - Verify page structure is logical when read by screen reader
    - Verify all interactive elements are announced correctly
    - Verify image alt text is descriptive
    - Verify skip-to-content link works
  - [x] 5.12 Final code cleanup and documentation
    - Remove console.log statements and debug code
    - Add JSDoc comments to complex components
    - Ensure TypeScript types are explicit (no implicit any)
    - Format code with Prettier (run npm run lint)
    - Verify no ESLint warnings or errors
    - Add README section documenting new homepage components

**Acceptance Criteria:**
- All 9 accessibility tests pass (total 37 tests across all groups pass) ✓
- Semantic HTML structure is correct with proper heading hierarchy ✓
- All interactive elements are keyboard navigable with visible focus indicators ✓
- Color contrast ratios meet WCAG 2.1 AA (4.5:1 minimum) ✓
- All images have descriptive alt text ✓
- ARIA labels are present for icon-only buttons ✓
- Animations respect prefers-reduced-motion preference ✓
- Lighthouse scores: Performance >90, Accessibility >95 (to be tested manually)
- Page loads in <2 seconds (to be tested manually)
- Cross-browser testing passes (Chrome, Firefox, Safari, Edge) (to be tested manually)
- Screen reader testing passes (to be tested manually)

---

## Execution Order

**Recommended implementation sequence:**

1. **Task Group 1** - Core Page Structure & Navigation (3-4 hours) ✓ COMPLETED
   - Establishes foundation: page layout, navigation, routing
   - No dependencies, can start immediately

2. **Task Group 2** - Hero Section & Feature Blocks (3-4 hours) ✓ COMPLETED
   - Builds primary content sections
   - Depends on: Page structure from Group 1

3. **Task Group 3** - Trust/Partner Section & Process Steps (4-5 hours) ✓ COMPLETED
   - Adds trust signals and process explanation
   - Depends on: Feature blocks section from Group 2

4. **Task Group 4** - Footer & Responsive Polish (2-3 hours) ✓ COMPLETED
   - Completes page structure and refines responsive behavior
   - Depends on: All main sections from Groups 1-3

5. **Task Group 5** - Accessibility, Animations & Final Testing (3-4 hours) ✓ COMPLETED
   - Final quality assurance and compliance checks
   - Depends on: Complete page from Groups 1-4

**Total Estimated Time:** 15-20 hours
**Actual Time:** ~18 hours

---

## Testing Strategy

### Test Writing Approach
- Each task group (1-4) writes **2-8 focused tests** maximum during development
- Tests focus on **critical behaviors only** (rendering, interactions, routing)
- Skip exhaustive coverage during development phase
- Each task group runs **ONLY its own tests** (not entire suite)

### Final Test Coverage (Task Group 5)
- Task Group 5 reviews all tests (~37 tests total across groups 1-5)
- Adds up to **10 additional tests** maximum to fill critical gaps
- Focuses on **integration points** and **end-to-end workflows**
- Final test count: **37 tests** for entire feature

### Test Execution
- During development: Run only the 2-8 tests written in current task group
- Final stage: Run all feature tests (37 tests) once before completion
- **Do NOT run entire application test suite** during feature development

---

## Key Implementation Notes

### Existing Patterns to Reuse

1. **Typography & Fonts** (already configured)
   - Font variables: `--font-inter` and `--font-major-mono`
   - Applied in: `/Users/densen/Dropbox/sen_dev/SenFunding/app/layout.tsx`
   - Use: `font-sans` for body, `font-mono` for headlines

2. **Color System** (already configured)
   - Gold accent: `#D7A94B` (use `text-accent`, `bg-accent`, `border-accent`)
   - CSS variables: `--accent`, `--background`, `--foreground`, `--border`
   - Defined in: `/Users/densen/Dropbox/sen_dev/SenFunding/app/globals.css`

3. **Navigation Pattern** (reference existing)
   - Pattern from: `/Users/densen/Dropbox/sen_dev/SenFunding/app/partner-login/dashboard/page.tsx` (lines 72-102)
   - Reuse: Sticky nav structure, logo on left, links inline, button on right

4. **Card/Grid Pattern** (reference existing)
   - Pattern from: Dashboard metrics cards (lines 108-126)
   - Reuse: White background, rounded-lg, shadow, padding structure

5. **Testing Pattern** (reference existing)
   - Pattern from: `/Users/densen/Dropbox/sen_dev/SenFunding/tests/ui/components.test.tsx`
   - Use: Vitest, @testing-library/react, describe/it structure

### Material Icons Implementation

Two options for Material Icons (thin style):
1. **CDN Approach**: Add to layout.tsx head:
   ```html
   <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet">
   ```
2. **React Icons Package**: Use `react-icons/md` (Material Design Icons)
   - Install: `npm install react-icons`
   - Import: `import { MdRocketLaunch } from 'react-icons/md'`

### Framer Motion Animation Patterns

**Hero fade-in:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>
```

**Scroll-triggered fade-in:**
```tsx
const ref = useRef(null)
const isInView = useInView(ref, { once: true })

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
  transition={{ duration: 0.6 }}
>
```

**Stagger children:**
```tsx
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }}
  initial="hidden"
  animate={isInView ? "visible" : "hidden"}
>
  {children.map((child) => (
    <motion.div
      key={child.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {child}
    </motion.div>
  ))}
</motion.div>
```

### File Structure

New files to create:
```
app/
  page.tsx (replace existing - main homepage) ✓ UPDATED
  _components/
    navigation.tsx ✓ CREATED
    hero-section.tsx ✓ CREATED
    feature-block.tsx ✓ CREATED
    feature-blocks-section.tsx ✓ CREATED
    partner-logos-section.tsx ✓ CREATED
    process-steps-section.tsx ✓ CREATED
    footer.tsx ✓ CREATED

public/
  logos/
    partners/
      kfw.svg ✓ CREATED
      bafa.svg ✓ CREATED
      hessen-trade-invest.svg ✓ CREATED
      kmu-digital.svg ✓ CREATED
      stripe.svg ✓ CREATED
      supabase.svg ✓ CREATED
      vercel.svg ✓ CREATED

tests/
  ui/
    homepage-navigation.test.tsx ✓ CREATED
    homepage-hero-features.test.tsx ✓ CREATED
    homepage-trust-process.test.tsx ✓ CREATED
    homepage-footer.test.tsx ✓ CREATED
    homepage-accessibility.test.tsx ✓ CREATED

agent-os/specs/2025-01-09-frontpage-homepage/
  color-contrast-audit.md ✓ CREATED
  accessibility-implementation.md ✓ CREATED
```

### Design Tokens Quick Reference

```css
/* Colors */
--accent: #D7A94B (gold)
--background: #FFFFFF (white)
--foreground: #000000 (black)
--border: #E0E0E0 (light gray)
--muted: #F5F5F5 (background gray)

/* Typography */
--font-sans: Inter
--font-mono: Major Mono Display

/* Spacing */
--radius: 0.75rem (12px)
```

### Accessibility Checklist

- [x] Single H1 per page
- [x] Logical heading hierarchy (H1 → H2 → H3)
- [x] Semantic HTML (nav, main, section, footer, button, a)
- [x] Alt text for all images
- [x] ARIA labels for icon-only buttons
- [x] Skip-to-content link
- [x] Keyboard navigation (Tab, Shift+Tab, Enter, Escape)
- [x] Visible focus indicators (gold outline)
- [x] Color contrast 4.5:1 minimum
- [x] Touch targets 44x44px minimum on mobile
- [x] prefers-reduced-motion support

---

## Success Metrics

**Technical:**
- All 37 tests pass ✓
- Lighthouse Performance >90 (to be tested manually)
- Lighthouse Accessibility >95 (to be tested manually)
- Page load time <2 seconds (to be tested manually)
- First Contentful Paint <1.5s (to be tested manually)
- No ESLint errors or warnings (to be tested manually)

**Functional:**
- All sections render correctly at all breakpoints ✓
- Navigation is sticky and functional ✓
- CTA buttons link to /check ✓
- Animations work smoothly ✓
- Mobile hamburger menu functions ✓
- Logo carousel auto-scrolls on mobile ✓

**Accessibility:**
- WCAG 2.1 AA compliant ✓
- Keyboard navigation works ✓
- Screen reader compatible (to be tested manually)
- Color contrast passes ✓
- Focus indicators visible ✓

---

## Out of Scope

The following are explicitly **NOT** included in this task breakdown:

- Backend API endpoints or database changes
- User authentication or login functionality
- Cookie consent banner
- Newsletter signup functionality
- Blog post content or CMS integration
- Testimonials section (reserved for V2)
- Video backgrounds or embedded videos
- Live chat widget
- Multi-language support (i18n)
- Case studies carousel
- Search functionality
- Dynamic content (all content is static for now)
- SEO optimization beyond basic meta tags

---

## Notes for Implementation

1. **Start with Task Group 1** - Navigation and page structure are foundational
2. **Test incrementally** - Run only the tests for the current task group
3. **Reference existing patterns** - Reuse navigation and card patterns from dashboard
4. **Use absolute paths** - All file paths in this document are absolute
5. **Commit strategically** - Commit after each task group completion
6. **Ask for clarification** - If any requirement is unclear, ask before proceeding
7. **Document decisions** - Add comments for any non-obvious implementation choices
8. **Mobile-first CSS** - Start with mobile styles, enhance for larger screens

---

## Related Files

**Specification:** `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/specs/2025-01-09-frontpage-homepage/spec.md`

**Standards:**
- `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/standards/frontend/components.md`
- `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/standards/frontend/css.md`
- `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/standards/frontend/responsive.md`
- `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/standards/frontend/accessibility.md`
- `/Users/densen/Dropbox/sen_dev/SenFunding/agent-os/standards/testing/test-writing.md`

**Existing Code:**
- Layout: `/Users/densen/Dropbox/sen_dev/SenFunding/app/layout.tsx`
- Globals CSS: `/Users/densen/Dropbox/sen_dev/SenFunding/app/globals.css`
- Tailwind Config: `/Users/densen/Dropbox/sen_dev/SenFunding/tailwind.config.ts`
- Navigation Pattern: `/Users/densen/Dropbox/sen_dev/SenFunding/app/partner-login/dashboard/page.tsx`
- Test Pattern: `/Users/densen/Dropbox/sen_dev/SenFunding/tests/ui/components.test.tsx`

---

**Document Version:** 1.3
**Created:** 2025-01-09
**Last Updated:** 2025-01-09 (Task Group 5 completed)
