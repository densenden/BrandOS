# Specification: OS Shell + Screen Layouts

## Goal
Build the foundational OS Shell and horizontal screen navigation system for BrandOS (Phase 1), establishing the app-like interface metaphor with swipe navigation, persistent chrome (Top Bar, Bottom Dock, Right Sidebar), and modal editor framework that will power all downstream features.

## User Stories
- As a brand manager, I want to navigate between Brand Intelligence, Translation Layer, and Connected Apps using intuitive horizontal swiping so that the interface feels like a native operating system.
- As a desktop user, I want to use keyboard arrows and dock icons for navigation so that I can efficiently move between screens without a touchscreen.

## Specific Requirements

**Horizontal Screen Navigation System**
- Implement 7 horizontal screens (Screen 0-6) with snap-paging behavior
- Touch: swipe left/right with momentum and snap-to-screen physics using Framer Motion drag
- Desktop: trackpad horizontal scroll, left/right arrow keys, dock icon clicks
- URL routing synced to active screen: `/`, `/home`, `/intelligence`, `/translation`, `/apps`, `/governance`, `/insights`
- Small edge indicators (subtle shadows or dots) to hint at adjacent screens without peek-through
- Layered depth transitions: active screen pops forward (slight scale/z-index), inactive screens slide below

**Top Bar (Persistent)**
- Fixed height: 48px mobile, 56px desktop
- Left: "Brand OS" space title with subtle Studio Sen logo mark
- Center: Current screen title (animates on screen change)
- Right: Sync status indicator (dot or badge), sidebar toggle, user avatar/menu
- Glass effect: `backdrop-filter: blur(16px)` with semi-transparent background
- Safe area padding for notched mobile devices

**Bottom Dock (Persistent)**
- Fixed height: 64px mobile, 72px desktop
- 6 dock icons representing Screens 1-6 (Home, Intelligence, Translation, Apps, Governance, Insights)
- Icons: 44x44px minimum touch targets with subtle labels below
- Active state: filled icon, scale(1.1), accent color highlight
- Inactive state: outline icon, muted color
- Mobile: tap for screen jump; long-press shows screen overview/quick picker
- Glass effect consistent with Top Bar

**Right Sidebar (Toggleable)**
- Width: 280px when open, 0px when closed
- Push behavior: content area shrinks left when sidebar opens (not overlay)
- Contents: Brand Changelog feed (last 5 changes) + Impact Widget (affected apps)
- Toggle button in Top Bar right section
- Smooth spring animation on open/close (stiffness: 280, damping: 60)
- Hidden by default on mobile (accessible via gesture or button)

**Modal Editor Shell**
- Centered positioning with max-width: 800px
- Frosted glass backdrop: `backdrop-filter: blur(16px)`, `rgba(0,0,0,0.6)` overlay
- Easy dismissal: click backdrop, press Escape, or close button
- Spring animation: scale 0.95 to 1, opacity 0 to 1 on open
- Content slot for future file editors, forms, or app interfaces
- Focus trap for accessibility; return focus on close

**App Grid Component (Screen 1 - Home)**
- Responsive columns: 4 (desktop 1024px+), 3 (tablet 768px-1023px), 2 (mobile <768px)
- Icon size: 80x80px with 16px gap between items
- Each grid item: icon, label (truncated), status badge (synced/needs-review/compiling)
- Long-press/hover (300ms) triggers preview card popup
- Preview card: app description, dependencies, "Open" and "View Dependencies" actions
- Grid centered within content area with max-width: 600px

**File Card Component (Screen 2 - Brand Intelligence)**
- Card layout: icon, filename, description (1 line), version badge, last updated
- Hover: subtle lift (translateY -2px), border highlight
- Click: opens modal editor
- Long-press: quick preview with "diff since last version" summary
- Cards arranged in vertical list or 2-column grid on wider screens

**Screen 0 - Hero/Landing**
- Full viewport landing with headline, subhead, and two CTAs
- "Open OS" (primary) navigates to Screen 1 (Home)
- "Read the Framework" (secondary) links to documentation or scrolls
- Background: subtle gradient or minimal visual treatment
- Content centered, responsive typography scaling

**Screen 1 - Home (OS Desktop)**
- App Grid (primary content) displaying 3 core apps + system apps
- Global Impact Widget: last changed doc, impacted apps list with badges
- Quick Actions row: "Edit Tone", "Edit Visual Codes", "Run Drift Check" buttons
- Microcopy: "Changes to Tone or Codes propagate across every connected app."

**Screen 2 - Brand Intelligence**
- File browser listing: Values.md, Narrative.md, Tone.md, VisualCodes.md, Governance.md
- Each file as FileCard component with version and description
- Section header with description: "The single source of truth. Edit here to affect everything downstream."
- Empty state handling if no documents exist

**Screen 3 - Translation Layer**
- Module cards for: Tone Ruleset, Visual Ruleset, Prompt Library Specs, Template Tokens
- Each card shows: ruleset type, source documents, last compiled timestamp
- Status indicators: compiled/stale/error
- Section description: "Where brand becomes executable rules."

**Screen 4 - Connected Apps**
- App cards (Ask Brand, Brand-Safe Writing, Template Studio) in OS homescreen style
- Each card: app icon, title, status badge (synced/needs review), last update, "affected by last change" indicator
- Click to open app (Phase 4 implementation)
- Card style larger than grid items with more detail

**Screen 5 - Governance**
- Content sections: Guardrails overview, Provenance/watermarking policy, Audit trail explanation, Bias & accessibility checks
- Static content for V1 (markdown rendered or simple text blocks)
- Section navigation or accordion pattern for organization

**Screen 6 - Insights**
- Drift signals placeholder section
- Usage analytics placeholder section
- Top questions in Ask Brand (list placeholder)
- Template adoption metrics placeholder
- "What we changed and why" log (recent audit events list)

## Existing Code to Leverage

**SenDev globals.css Design Tokens**
- CSS variables for colors: `--primary: #6B3E52`, `--accent: #F97316`, `--secondary: #0F0520`
- Glass utilities: `.glass-primary`, `.glass-secondary`, `.glass-accent` with `backdrop-filter: blur(20px)`
- Theme support: light, dark, and code themes with CSS custom properties
- Animation keyframes: `slide-up`, `slide-down`, `fade-blur` for consistent motion
- Copy these tokens into BrandOS project maintaining variable naming conventions

**SenDev Tailwind Configuration**
- Color palette definitions matching brand guidelines
- Font family setup: Inter (sans), Fira Code (mono)
- Border radius tokens: `--radius: 0.75rem` with sm/md/lg/xl variants
- Reuse configuration structure and extend for BrandOS-specific needs

**shadcn/ui Component Patterns**
- Use Dialog component as base for Modal Editor Shell
- Use Tooltip component for dock icon labels and hover states
- Use Avatar component for user display in Top Bar
- Use Badge component for status indicators (synced/needs-review/compiling)
- Customize via CSS variables, not component overrides

**Framer Motion Animation Patterns**
- Spring configs from standards: snappy (400/30), smooth (280/60), gentle (120/14)
- Use AnimatePresence for modal enter/exit transitions
- Use useDrag for swipe gesture handling with snap constraints
- Gesture handlers for long-press preview triggers

## Out of Scope
- Actual file editing functionality (modal shell only, no markdown editor implementation)
- App functionality for Ask Brand, Brand-Safe Writing, Template Studio (Phase 4)
- User authentication and permissions (Supabase auth integration deferred)
- Real API integration for documents and rulesets (use mock data for V1 shell)
- Dependency graph visualization (V2 feature per main spec.md)
- Multi-tenant or customer-facing onboarding
- Complex custom icon system (use Lucide icons as placeholders)
- Audit trail implementation beyond UI placeholders
- Real-time sync functionality (visual indicators only for V1)
- Mobile app wrapper or PWA configuration
