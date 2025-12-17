# Task Breakdown: OS Shell + Screen Layouts

## Overview
Total Tasks: 48 (across 7 task groups)

This spec establishes the foundational OS Shell and horizontal screen navigation system for BrandOS (Phase 1). It includes the app-like interface metaphor with swipe navigation, persistent chrome (Top Bar, Bottom Dock, Right Sidebar), modal editor framework, and all 7 screens.

## Task List

### Project Setup

#### Task Group 1: Project Initialization & Design System
**Dependencies:** None
**Estimated Time:** M (Medium)

- [ ] 1.0 Complete project setup and design system foundation
  - [ ] 1.1 Write 4-6 focused tests for design system foundation
    - Test CSS custom properties are defined correctly (primary, secondary, accent colors)
    - Test theme switching (light/dark) applies correct variables
    - Test glass utility classes render with backdrop-filter
    - Test responsive breakpoints match spec (320px, 768px, 1024px)
  - [ ] 1.2 Initialize Next.js 14+ project with TypeScript strict mode
    - Create new Next.js app at `/Users/densen/Dropbox/sen_dev/BrandOS/`
    - Configure `tsconfig.json` with strict mode enabled
    - Set up path aliases: `@/components`, `@/lib`, `@/hooks`, `@/contexts`
    - Configure `next.config.ts` for Vercel deployment (brandos.sen.studio)
  - [ ] 1.3 Configure Tailwind CSS with design tokens
    - Install Tailwind CSS with CSS-first configuration
    - Create `app/globals.css` importing design tokens from SenDev
    - Port CSS variables from `/Users/densen/Dropbox/sen_dev/sen_dev/src/app/globals.css`:
      - Colors: `--primary: #6B3E52`, `--secondary: #0F0520`, `--accent: #F97316`
      - Glass: `--glass-primary`, `--glass-secondary`, `--glass-accent`, `--glass-border`
      - Theme variants: light, dark, code
    - Configure glass utilities: `.glass-primary`, `.glass-secondary`, `.glass-accent`
    - Set up font families: Inter (sans), Fira Code (mono)
    - Define animation keyframes: slide-up, slide-down, fade-blur
    - Add timing scale: `--duration-instant: 100ms` through `--duration-slower: 500ms`
    - Add easing functions: `--ease-standard`, `--ease-decelerate`, `--ease-accelerate`
  - [ ] 1.4 Set up shadcn/ui component library
    - Initialize shadcn/ui with New York style
    - Install base components: Dialog, Tooltip, Avatar, Badge, Button, Sheet
    - Configure `components.json` with CSS variables approach
    - Create `components/ui/` directory structure
  - [ ] 1.5 Install and configure Framer Motion
    - Install framer-motion package
    - Create `lib/motion.ts` with spring configurations:
      - snappy: `{ stiffness: 400, damping: 30 }` (buttons, toggles)
      - smooth: `{ stiffness: 280, damping: 60 }` (modals, sidebar)
      - gentle: `{ stiffness: 120, damping: 14 }` (page transitions)
    - Export reusable motion variants
  - [ ] 1.6 Set up project structure and routing
    - Create route structure:
      - `/` (Screen 0 - Hero)
      - `/home` (Screen 1 - Home)
      - `/intelligence` (Screen 2 - Brand Intelligence)
      - `/translation` (Screen 3 - Translation Layer)
      - `/apps` (Screen 4 - Connected Apps)
      - `/governance` (Screen 5 - Governance)
      - `/insights` (Screen 6 - Insights)
    - Set up `app/layout.tsx` with font loading and providers
    - Create `lib/`, `hooks/`, `contexts/`, `types/` directories
  - [ ] 1.7 Configure Vitest for testing
    - Install vitest, @testing-library/react, jsdom
    - Create `vitest.config.ts` with React support
    - Add test script to package.json
  - [ ] 1.8 Ensure design system tests pass
    - Run ONLY the 4-6 tests written in 1.1
    - Verify CSS variables load correctly
    - Verify Tailwind utilities compile

**Acceptance Criteria:**
- The 4-6 tests written in 1.1 pass
- Next.js app starts without errors (`npm run dev`)
- Build succeeds (`npm run build`)
- Design tokens match SenDev source
- shadcn/ui components render with correct styling
- Framer Motion spring configs are accessible


### Core Shell Components

#### Task Group 2: Persistent Chrome (Top Bar, Dock, Sidebar)
**Dependencies:** Task Group 1
**Estimated Time:** L (Large)

- [ ] 2.0 Complete persistent chrome components
  - [ ] 2.1 Write 6-8 focused tests for shell components
    - Test TopBar renders at correct heights (48px mobile, 56px desktop)
    - Test TopBar glass effect applies (`backdrop-filter: blur(16px)`)
    - Test Dock shows 6 icons with correct active state styling
    - Test Dock icon active state: scale(1.1), accent color
    - Test Sidebar toggles between 0px and 280px width
    - Test Sidebar push behavior shrinks content area (not overlay)
    - Test keyboard accessibility for dock navigation
  - [ ] 2.2 Create TopBar component
    - File: `components/shell/TopBar.tsx`
    - Fixed positioning at top, z-index: 50
    - Height: 48px (mobile), 56px (desktop) via Tailwind responsive
    - Left section: "Brand OS" title + Studio Sen logo mark (placeholder SVG)
    - Center section: Current screen title with AnimatePresence for transitions
    - Right section: Sync status dot (placeholder), sidebar toggle button, user Avatar
    - Glass effect: `backdrop-filter: blur(16px)`, semi-transparent bg
    - Safe area padding: `env(safe-area-inset-top)`
  - [ ] 2.3 Create BottomDock component
    - File: `components/shell/BottomDock.tsx`
    - Fixed positioning at bottom, z-index: 50
    - Height: 64px (mobile), 72px (desktop)
    - 6 dock icons for Screens 1-6 (Home, Intelligence, Translation, Apps, Governance, Insights)
    - Use Lucide icons as placeholders
    - Glass effect matching TopBar
    - Safe area padding: `env(safe-area-inset-bottom)`
  - [ ] 2.4 Create DockIcon sub-component
    - File: `components/shell/DockIcon.tsx`
    - Props: icon, label, isActive, onClick, screenIndex
    - Icon containers: 44x44px minimum touch targets
    - Active state: scale(1.1), filled icon, accent color highlight
    - Inactive state: outline icon, muted color
    - Framer Motion scale animation on active state
    - Tooltip on hover (desktop) using shadcn Tooltip
    - Long-press gesture detection (300ms) for overview trigger (mobile)
  - [ ] 2.5 Create RightSidebar component
    - File: `components/shell/RightSidebar.tsx`
    - Width: 280px when open, 0px when closed
    - Push behavior: content area shrinks left when sidebar opens
    - Spring animation: `{ stiffness: 280, damping: 60 }`
    - Contents placeholder: Brand Changelog feed (last 5 changes)
    - Contents placeholder: Impact Widget (affected apps list)
    - Hidden by default on mobile (width < 768px)
    - Glass effect consistent with TopBar
  - [ ] 2.6 Create useSidebar hook
    - File: `hooks/useSidebar.ts`
    - Manage sidebar open/close state
    - Provide toggle, open, close functions
    - Persist preference to localStorage
    - Auto-close on mobile viewport resize
  - [ ] 2.7 Create ShellLayout wrapper component
    - File: `components/shell/ShellLayout.tsx`
    - Compose TopBar, BottomDock, RightSidebar
    - Main content area with dynamic padding/margin for sidebar push
    - Account for safe areas (notch, home indicator)
    - Full viewport container (100vh, 100vw)
  - [ ] 2.8 Create NavigationProvider context
    - File: `contexts/NavigationContext.tsx`
    - Track current screen index (0-6)
    - Provide navigation functions: goToScreen, goNext, goPrevious
    - Screen titles array: ["", "Home", "Brand Intelligence", "Translation Layer", "Apps", "Governance", "Insights"]
    - Sync with URL routing (shallow routing)
  - [ ] 2.9 Ensure shell component tests pass
    - Run ONLY the 6-8 tests written in 2.1
    - Verify components render correctly
    - Verify responsive behaviors

**Acceptance Criteria:**
- The 6-8 tests written in 2.1 pass
- TopBar displays correctly at both breakpoints with glass effect
- Dock icons show active/inactive states with correct animations
- Sidebar pushes content (not overlay) with spring animation
- Navigation context syncs with URL


### Navigation System

#### Task Group 3: Horizontal Screen Navigation
**Dependencies:** Task Group 2
**Estimated Time:** L (Large)

- [ ] 3.0 Complete horizontal navigation system
  - [ ] 3.1 Write 6-8 focused tests for navigation
    - Test swipe gesture navigates between screens
    - Test swipe has momentum and snap-to-screen physics
    - Test keyboard arrows (Left/Right) change active screen
    - Test dock icon click navigates to correct screen
    - Test URL updates on screen change
    - Test edge indicators appear for adjacent screens
    - Test layered depth effect (active screen pops forward)
  - [ ] 3.2 Create ScreenContainer component
    - File: `components/navigation/ScreenContainer.tsx`
    - Wraps all 7 screens in horizontal layout
    - Uses Framer Motion useDrag for swipe gestures
    - Implements snap constraints for screen boundaries
    - dragElastic: 0.1 for resistance at edges
    - Handles momentum and velocity for natural feel
  - [ ] 3.3 Implement swipe gesture handler
    - File: `hooks/useSwipeNavigation.ts`
    - Touch swipe detection with momentum
    - Trackpad horizontal scroll support
    - Velocity threshold for screen change vs. rubber-band
    - Snap-to-screen physics using spring config `{ stiffness: 280, damping: 60 }`
    - Threshold: 50px drag distance to trigger transition
  - [ ] 3.4 Implement keyboard navigation
    - File: `hooks/useKeyboardNavigation.ts`
    - Left arrow: navigate to previous screen (if not at Screen 0)
    - Right arrow: navigate to next screen (if not at Screen 6)
    - Only active when no modal is open
    - Focus management to prevent conflicts with form inputs
    - Register/unregister on mount/unmount
  - [ ] 3.5 Create screen transition animations
    - Active screen: scale(1.02), z-index: 10, opacity: 1
    - Adjacent screens: scale(0.98), z-index: 5, opacity: 0.7
    - Far screens: scale(0.95), z-index: 1, opacity: 0.5
    - Transition: spring `{ stiffness: 280, damping: 60 }`
    - Inactive screens slide smoothly below active
  - [ ] 3.6 Create EdgeIndicators component
    - File: `components/navigation/EdgeIndicators.tsx`
    - Subtle shadows or dots at screen edges to hint at adjacent content
    - Visibility based on current screen position
    - Hide left indicator on Screen 0, right on Screen 6
  - [ ] 3.7 Implement URL routing sync
    - File: `lib/routeSync.ts`
    - Map screen indices to routes: 0 -> `/`, 1 -> `/home`, etc.
    - Update URL on screen change using `router.push()` with `scroll: false`
    - Initialize screen from URL on page load
    - Handle browser back/forward buttons
  - [ ] 3.8 Create Screen wrapper component
    - File: `components/navigation/Screen.tsx`
    - Props: index, children, title
    - Applies transition styles based on active state
    - Provides content area with proper padding
    - Handles safe area insets
  - [ ] 3.9 Ensure navigation tests pass
    - Run ONLY the 6-8 tests written in 3.1
    - Verify swipe navigation works with snap physics
    - Verify keyboard navigation works
    - Verify URL sync works

**Acceptance Criteria:**
- The 6-8 tests written in 3.1 pass
- Swipe navigates between screens with momentum and snap
- Keyboard arrows work on desktop
- URL reflects current screen and syncs on back/forward
- Layered depth effect visible during transitions


### Screen Components

#### Task Group 4: Screen Content Implementation
**Dependencies:** Task Group 3
**Estimated Time:** L (Large)

- [ ] 4.0 Complete all 7 screen components
  - [ ] 4.1 Write 6-8 focused tests for screen components
    - Test Screen 0 (Hero) renders headline, subhead, and CTAs
    - Test Screen 1 (Home) AppGrid shows responsive columns (4/3/2)
    - Test Screen 2 (Intelligence) FileCard list renders 5 files
    - Test AppGridItem long-press triggers preview card
    - Test FileCard hover shows translateY(-2px) lift
    - Test screen routing matches correct component
  - [ ] 4.2 Create Screen 0 - Hero/Landing
    - File: `app/page.tsx` (route: `/`)
    - Full viewport height layout
    - Centered content: headline, subhead
    - Primary CTA: "Open OS" button -> navigates to Screen 1 (`/home`)
    - Secondary CTA: "Read the Framework" link
    - Subtle gradient or minimal background treatment
    - Responsive typography scaling
  - [ ] 4.3 Create Screen 1 - Home (OS Desktop)
    - File: `app/home/page.tsx` (route: `/home`)
    - AppGrid component as primary content (3 core apps + system apps)
    - Global Impact Widget: last changed doc, impacted apps badges
    - Quick Actions row: "Edit Tone", "Edit Visual Codes", "Run Drift Check"
    - Microcopy: "Changes to Tone or Codes propagate across every connected app."
  - [ ] 4.4 Create AppGrid component
    - File: `components/home/AppGrid.tsx`
    - Responsive columns: 4 (desktop 1024px+), 3 (tablet 768px-1023px), 2 (mobile <768px)
    - Icon size: 80x80px with 16px gap
    - Max-width: 600px, centered
    - Renders AppGridItem for each app
  - [ ] 4.5 Create AppGridItem component
    - File: `components/home/AppGridItem.tsx`
    - Props: icon, label, status, description, dependencies
    - Icon with 22.37% border-radius
    - Status badge using shadcn Badge: synced (green)/needs-review (orange)/compiling (blue)
    - Long-press (300ms) / hover triggers preview card
    - Click navigates to app (placeholder for Phase 4)
    - Scale to 0.97 during press (tap feedback)
  - [ ] 4.6 Create AppPreviewCard component
    - File: `components/home/AppPreviewCard.tsx`
    - Appears on long-press/hover after 300ms
    - Content: app description, dependencies list
    - Actions: "Open" button, "View Dependencies" link
    - Spring animation: scale 0.8 -> 1, opacity 0 -> 1
    - Spring config: `{ stiffness: 400, damping: 25 }`
  - [ ] 4.7 Create Screen 2 - Brand Intelligence
    - File: `app/intelligence/page.tsx` (route: `/intelligence`)
    - Section header: "The single source of truth. Edit here to affect everything downstream."
    - FileCard list: Values.md, Narrative.md, Tone.md, VisualCodes.md, Governance.md
    - 2-column grid on wider screens (1024px+), single column on mobile
    - Empty state handling placeholder
  - [ ] 4.8 Create FileCard component
    - File: `components/intelligence/FileCard.tsx`
    - Props: icon, filename, description, version, lastUpdated
    - Card layout: icon (40x40px), filename, description (1 line), version badge, last updated
    - Apply `.glass-primary` utility class
    - Hover: translateY(-2px), border highlight (desktop only)
    - Click: triggers modal open (via useModal hook)
    - Long-press: quick preview with "diff since last version" placeholder
    - Version badge using shadcn Badge
  - [ ] 4.9 Create Screen 3 - Translation Layer
    - File: `app/translation/page.tsx` (route: `/translation`)
    - Section header: "Where brand becomes executable rules."
    - Module cards: Tone Ruleset, Visual Ruleset, Prompt Library Specs, Template Tokens
    - Each card shows: ruleset type, source documents, last compiled timestamp
    - Status indicators: compiled (green), stale (yellow), error (red)
  - [ ] 4.10 Create Screen 4 - Connected Apps
    - File: `app/apps/page.tsx` (route: `/apps`)
    - App cards for: Ask Brand, Brand-Safe Writing, Template Studio
    - Card content: app icon, title, status badge (synced/needs review), last update
    - "Affected by last change" indicator
    - Cards larger than AppGridItem with more detail
    - Click placeholder for Phase 4 app launch
  - [ ] 4.11 Create Screen 5 - Governance
    - File: `app/governance/page.tsx` (route: `/governance`)
    - Static content sections (markdown-style text blocks):
      - Guardrails overview
      - Provenance/watermarking policy
      - Audit trail explanation
      - Bias & accessibility checks
    - Accordion or section navigation pattern for organization
  - [ ] 4.12 Create Screen 6 - Insights
    - File: `app/insights/page.tsx` (route: `/insights`)
    - Placeholder sections:
      - Drift signals (empty state)
      - Usage analytics (empty state)
      - Top questions in Ask Brand (list placeholder)
      - Template adoption metrics (placeholder)
      - "What we changed and why" log (recent audit events)
  - [ ] 4.13 Create mock data for screens
    - File: `lib/mockData.ts`
    - Mock apps array for AppGrid (3 core apps: Ask Brand, Brand-Safe Writing, Template Studio)
    - Mock files array for Brand Intelligence (5 files with versions)
    - Mock rulesets for Translation Layer (4 rulesets with status)
    - Mock changelog entries for sidebar
  - [ ] 4.14 Ensure screen component tests pass
    - Run ONLY the 6-8 tests written in 4.1
    - Verify screens render correctly
    - Verify responsive grid layouts
    - Verify interactive elements respond

**Acceptance Criteria:**
- The 6-8 tests written in 4.1 pass
- All 7 screens render with correct content and layouts
- AppGrid shows responsive columns (4/3/2 at breakpoints)
- FileCards show hover states
- Long-press preview works on grid items


### Modal System

#### Task Group 5: Modal Editor Shell
**Dependencies:** Task Group 4
**Estimated Time:** M (Medium)

- [ ] 5.0 Complete modal system
  - [ ] 5.1 Write 4-6 focused tests for modal system
    - Test modal opens with spring animation (scale 0.95 -> 1)
    - Test modal max-width is 800px, centered
    - Test modal closes on backdrop click
    - Test modal closes on Escape key
    - Test focus traps inside modal
    - Test focus returns to trigger element on close
  - [ ] 5.2 Create ModalEditor component
    - File: `components/modal/ModalEditor.tsx`
    - Uses shadcn Dialog as base
    - Max-width: 800px, centered positioning
    - Frosted glass backdrop: `backdrop-filter: blur(16px)`, `rgba(0,0,0,0.6)` overlay
    - Modal content: apply `.glass-light` background
    - Border-radius: rounded-lg (12px)
    - Close button in top-right
  - [ ] 5.3 Implement modal animations
    - Spring animation: scale 0.95 -> 1, opacity 0 -> 1 on open
    - Reverse on close
    - Spring config: `{ stiffness: 280, damping: 60 }`
    - Backdrop fade: 250ms
  - [ ] 5.4 Implement modal dismissal behaviors
    - Click backdrop to close
    - Press Escape key to close
    - Close button click
    - Programmatic close via context/hook
    - Update keyboard navigation hook to disable arrows when modal open
  - [ ] 5.5 Implement focus management
    - Focus trap using radix-ui primitives (via shadcn Dialog)
    - Store trigger element reference
    - Return focus on modal close
    - Handle nested focusable elements
  - [ ] 5.6 Create useModal hook
    - File: `hooks/useModal.ts`
    - Manage modal open state
    - Track modal content type (for future editor types)
    - Provide open/close/toggle functions
    - Support for stacking modals if needed
  - [ ] 5.7 Create ModalContent slots
    - File: `components/modal/ModalContent.tsx`
    - Header area: title, close button
    - Body area: scrollable content slot
    - Footer area: action buttons slot
    - Placeholder content for V1 (actual editors in future phases)
  - [ ] 5.8 Ensure modal tests pass
    - Run ONLY the 4-6 tests written in 5.1
    - Verify modal open/close animations
    - Verify dismissal behaviors
    - Verify focus management

**Acceptance Criteria:**
- The 4-6 tests written in 5.1 pass
- Modal opens with spring animation (scale 0.95 -> 1)
- Modal centered with 800px max-width
- All dismissal methods work (backdrop, Escape, button)
- Focus properly trapped and restored
- Glass backdrop effect renders correctly


### Animations & Polish

#### Task Group 6: Microanimations & Final Polish
**Dependencies:** Task Groups 1-5
**Estimated Time:** M (Medium)

- [ ] 6.0 Complete animations and polish
  - [ ] 6.1 Write 4-6 focused tests for animations
    - Test button press scales to 0.97
    - Test dock icon active state animates with scale(1.1)
    - Test screen title animates on change (fade + slide)
    - Test reduced-motion preference disables all animations
  - [ ] 6.2 Add button press animations
    - Scale to 0.97 on press
    - Transition: 100ms with `--ease-standard`
    - Apply to all interactive elements (buttons, cards, icons)
  - [ ] 6.3 Add dock icon animations
    - Active: scale(1.1) with spring `{ stiffness: 400, damping: 30 }`
    - Hover: subtle lift effect
    - Smooth transition between active/inactive states
  - [ ] 6.4 Add screen title transition
    - AnimatePresence for enter/exit in TopBar center section
    - Fade + slide animation
    - Duration: 150ms with `--ease-standard`
  - [ ] 6.5 Add card hover effects
    - FileCard: translateY(-2px), border highlight, transition 150ms
    - AppGridItem: subtle scale(1.02), transition 150ms
    - Desktop only via media query
  - [ ] 6.6 Implement reduced-motion support
    - Respect `prefers-reduced-motion: reduce`
    - CSS: `animation-duration: 0.01ms !important; transition-duration: 0.01ms !important;`
    - Instant state changes instead of animated
    - Test with system preference enabled
  - [ ] 6.7 Add loading states
    - Skeleton loaders for cards
    - Spinner for async operations
    - Subtle pulse animation (respects reduced-motion)
  - [ ] 6.8 Final responsive polish
    - Test all breakpoints: 320px, 768px, 1024px, 1440px
    - Adjust spacing and typography for each breakpoint
    - Verify all touch targets on mobile (44x44px minimum)
    - Test safe area handling on notched devices
    - Verify no layout overflow or broken elements
  - [ ] 6.9 Performance verification
    - Only animate `transform` and `opacity` (GPU-accelerated)
    - Remove unnecessary `will-change` properties
    - Target 60fps on all transitions
    - Test on simulated low-end device
  - [ ] 6.10 Ensure animation tests pass
    - Run ONLY the 4-6 tests written in 6.1
    - Verify animations work correctly
    - Verify reduced-motion is respected

**Acceptance Criteria:**
- The 4-6 tests written in 6.1 pass
- Microanimations feel smooth and purposeful
- Button press, card hover, dock icon animations work
- Reduced-motion is fully supported
- All breakpoints render correctly
- Touch targets meet 44x44px minimum
- Animations run at 60fps


### Testing

#### Task Group 7: Test Review & Gap Analysis
**Dependencies:** Task Groups 1-6

- [ ] 7.0 Review existing tests and fill critical gaps only
  - [ ] 7.1 Review tests from Task Groups 1-6
    - Review the 4-6 tests written by Task Group 1 (design system)
    - Review the 6-8 tests written by Task Group 2 (shell components)
    - Review the 6-8 tests written by Task Group 3 (navigation)
    - Review the 6-8 tests written by Task Group 4 (screens)
    - Review the 4-6 tests written by Task Group 5 (modal)
    - Review the 4-6 tests written by Task Group 6 (animations)
    - Total existing tests: approximately 30-42 tests
  - [ ] 7.2 Analyze test coverage gaps for THIS feature only
    - Identify critical user workflows that lack test coverage
    - Focus ONLY on gaps related to OS Shell + Screen Layouts
    - Do NOT assess entire application test coverage
    - Prioritize end-to-end workflows over unit test gaps
    - Key workflows to verify coverage:
      - Full navigation flow: Hero -> Home -> Intelligence -> Modal -> Close
      - Swipe + keyboard + dock navigation consistency
      - Sidebar toggle with content push
      - Responsive layout changes during viewport resize
  - [ ] 7.3 Write up to 10 additional strategic tests maximum
    - Add maximum of 10 new tests to fill identified critical gaps
    - Focus on integration points and end-to-end workflows
    - Example: Full user journey from Hero (/) through all screens to Insights (/insights)
    - Example: Navigation state persistence across browser refresh
    - Example: Modal open/close cycle with focus management
    - Do NOT write comprehensive coverage for all edge cases
  - [ ] 7.4 Run feature-specific tests only
    - Run ONLY tests related to OS Shell + Screen Layouts feature
    - Expected total: approximately 40-52 tests maximum
    - Do NOT run unrelated application tests
    - Verify all critical workflows pass

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 40-52 tests total)
- Critical user workflows for this feature are covered
- No more than 10 additional tests added when filling gaps
- Testing focused exclusively on this spec's feature requirements


## Execution Order

Recommended implementation sequence:

1. **Task Group 1: Project Setup** - Must complete first (foundation)
2. **Task Group 2: Shell Components** - Depends on design system
3. **Task Group 3: Navigation System** - Depends on shell layout
4. **Task Group 4: Screen Components** - Depends on navigation working
5. **Task Group 5: Modal System** - Can be done parallel with Task Group 4
6. **Task Group 6: Animations & Polish** - Final polish after all components
7. **Task Group 7: Test Review** - After all implementation complete


## File Structure Summary

```
/Users/densen/Dropbox/sen_dev/BrandOS/
├── app/
│   ├── layout.tsx                  # Root layout with ShellLayout
│   ├── globals.css                 # Design tokens, glass utilities
│   ├── page.tsx                    # Screen 0 - Hero (/)
│   ├── home/page.tsx               # Screen 1 - Home (/home)
│   ├── intelligence/page.tsx       # Screen 2 - Brand Intelligence (/intelligence)
│   ├── translation/page.tsx        # Screen 3 - Translation Layer (/translation)
│   ├── apps/page.tsx               # Screen 4 - Connected Apps (/apps)
│   ├── governance/page.tsx         # Screen 5 - Governance (/governance)
│   └── insights/page.tsx           # Screen 6 - Insights (/insights)
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── shell/
│   │   ├── TopBar.tsx
│   │   ├── BottomDock.tsx
│   │   ├── DockIcon.tsx
│   │   ├── RightSidebar.tsx
│   │   └── ShellLayout.tsx
│   ├── navigation/
│   │   ├── ScreenContainer.tsx
│   │   ├── Screen.tsx
│   │   └── EdgeIndicators.tsx
│   ├── home/
│   │   ├── AppGrid.tsx
│   │   ├── AppGridItem.tsx
│   │   └── AppPreviewCard.tsx
│   ├── intelligence/
│   │   └── FileCard.tsx
│   └── modal/
│       ├── ModalEditor.tsx
│       └── ModalContent.tsx
├── contexts/
│   └── NavigationContext.tsx
├── hooks/
│   ├── useSidebar.ts
│   ├── useSwipeNavigation.ts
│   ├── useKeyboardNavigation.ts
│   └── useModal.ts
├── lib/
│   ├── motion.ts                   # Framer Motion spring configs
│   ├── routeSync.ts                # URL <-> screen sync utilities
│   └── mockData.ts                 # Mock data for V1
├── types/
│   └── index.ts                    # TypeScript interfaces
└── tests/
    ├── components/                 # Component unit tests
    └── integration/                # Integration tests
```


## Technical Reference

### Design Token Source
Import from: `/Users/densen/Dropbox/sen_dev/sen_dev/src/app/globals.css`
- CSS custom properties for colors, glass effects, animations
- Light, dark, and code theme variants
- Glass utility classes (`.glass-primary`, `.glass-secondary`, `.glass-accent`)

### Spring Configurations (Framer Motion)
```typescript
// lib/motion.ts
export const springs = {
  snappy: { stiffness: 400, damping: 30 },   // buttons, toggles, preview cards
  smooth: { stiffness: 280, damping: 60 },   // modals, sidebar, screen transitions
  gentle: { stiffness: 120, damping: 14 },   // page transitions
};
```

### Timing Scale
```css
--duration-instant: 100ms;   /* Button press feedback */
--duration-fast: 150ms;      /* Hover states, card interactions */
--duration-normal: 250ms;    /* Modal/screen transitions */
--duration-slow: 350ms;      /* Complex sequences */
--duration-slower: 500ms;    /* Dramatic emphasis */
```

### Breakpoints
| Breakpoint | Grid Columns | TopBar | Dock | Notes |
|------------|--------------|--------|------|-------|
| < 768px    | 2 columns    | 48px   | 64px | Mobile, touch navigation |
| 768px-1023px | 3 columns  | 48px   | 64px | Tablet |
| >= 1024px  | 4 columns    | 56px   | 72px | Desktop, keyboard navigation |

### Key Dependencies
- Next.js 14+
- React 18+
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui (New York style)
- Framer Motion
- Lucide React (icons)


## Out of Scope (per spec.md)
- Actual file editing functionality (modal shell only)
- App functionality for Ask Brand, Brand-Safe Writing, Template Studio (Phase 4)
- User authentication and permissions
- Real API integration (use mock data)
- Dependency graph visualization (V2)
- Multi-tenant onboarding
- Custom icon system (use Lucide)
- Audit trail implementation beyond UI placeholders
- Real-time sync functionality (visual indicators only)
- Mobile app wrapper or PWA configuration
