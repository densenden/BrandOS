# Requirements: Translation Layer Navigation

## Overview
Enhance navigation between Translation Layer, Impact Graph, Brand Intelligence, and Connected Apps screens with contextual awareness and smooth transitions.

## Functional Requirements

### FR1: Apps Page Hash Navigation
- Handle URL pattern `/apps#app-id` (e.g., `/apps#ask-brand`)
- On page load with hash, scroll target app card into viewport
- Apply 2-second pulse/glow highlight animation to target card
- Remove hash from URL after scroll completes (clean URL)
- Use `useEffect` with hash detection on mount

### FR2: Source Context Tracking
- Pass `?from=impact-graph` query param when navigating from ImpactGraph
- Display small badge in DocumentEditor header: "From: Impact Graph"
- Add "← Back to Impact Graph" button next to badge
- Back button navigates to `/translation` with highlight for edited document
- Clear query param after initial display

### FR3: Return Navigation Highlights
- When returning to Translation Layer after editing, highlight the edited document
- Add `?edited=filename` param when navigating back
- "Just edited" badge appears on document node for 5 seconds
- Highlight propagates to connected rulesets and apps (show impact chain)
- Use existing spring animations for highlight pulse

### FR4: Keyboard Navigation for Impact Graph
- Tab enters graph, focuses first document node
- Up/Down arrows move within column
- Left/Right arrows move between columns (same row position)
- Enter opens focused node (document → modal, app → navigate)
- Escape clears focus and exits keyboard mode
- Visual focus ring using existing focus-visible styles

## Technical Requirements

### TR1: URL Handling
- Use Next.js `useSearchParams` for query params
- Use `window.location.hash` for hash detection
- Use `router.replace()` to clean URLs without navigation

### TR2: Animation Integration
- Reuse existing `springs.snappy` for pulse animations
- Highlight colors: primary/20 for glow effect
- Duration: 2s for initial highlight, 5s for "just edited"
- Respect `prefers-reduced-motion`

### TR3: State Management
- Store navigation source in session storage: `brandos-nav-source`
- Store last edited document: `brandos-last-edited`
- Clear on navigation away from context

### TR4: Focus Management
- Use `tabIndex` and `aria-*` attributes for accessibility
- Trap focus within Impact Graph during keyboard navigation
- Return focus to trigger element when closing modals

## UI/UX Requirements

### UX1: Visual Feedback
- Pulse animation: scale 1.02 → 1 with glow
- Focus ring: 2px primary color with offset
- "Just edited" badge: green background, fade out after 5s

### UX2: Contextual Navigation
- Back button only appears when navigated from another screen
- Smooth scroll with 'smooth' behavior

## Files to Modify

| File | Changes |
|------|---------|
| `app/apps/page.tsx` | Add hash detection, scroll-to, highlight animation |
| `app/translation/page.tsx` | Add edited param handling, highlight state |
| `components/translation/ImpactGraph.tsx` | Add keyboard navigation, focus management, source params |
| `components/editor/DocumentEditor.tsx` | Add source context badge, back button |

## New Files

| File | Purpose |
|------|---------|
| `hooks/useHashNavigation.ts` | Reusable hash detection and scroll-to |
| `hooks/useNavigationSource.ts` | Source tracking and back navigation |

## Out of Scope
- Breadcrumb trail (skip for MVP)
- Changes to Impact Graph layout or node styling
- Changes to RulesetDetailModal
- Full accessibility audit (basic keyboard nav only)

## Acceptance Criteria
1. Click document in Impact Graph → edit → back → document node highlighted
2. Click app in Impact Graph → apps page scrolls to card with pulse
3. Arrow keys navigate between Impact Graph nodes
4. Source context shows when navigating from Impact Graph
5. All animations respect reduced-motion preference
