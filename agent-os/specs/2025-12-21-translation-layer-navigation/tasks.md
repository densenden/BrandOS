# Task Breakdown: Translation Layer Navigation

## Overview
Total Tasks: 24 (across 5 task groups)
Status: COMPLETE

This spec enhances navigation between Translation Layer screens with contextual awareness, smooth transitions, and keyboard accessibility.

## Task List

### Task Group 1: Hash Navigation Hook & Apps Page
**Dependencies:** None
**Status:** COMPLETE

- [x] 1.0 Complete hash navigation for apps page
  - [x] 1.1 Write tests for hash navigation
    - Test useHashNavigation detects hash on mount
    - Test scroll-to-element is called with correct ID
    - Test hash is removed from URL after scroll
    - Test highlight callback is called with hash value
  - [x] 1.2 Create useHashNavigation hook
    - File: `hooks/useHashNavigation.ts`
    - Detect `window.location.hash` on mount
    - Find element by ID, scroll into view with smooth behavior
    - Call `onHighlight` callback with hash value
    - Use `window.history.replaceState` to remove hash
  - [x] 1.3 Add hash handling to apps page
    - File: `app/apps/page.tsx`
    - Add `highlightedAppId` state
    - Use `useHashNavigation` hook
    - Add `id` attribute to each app card
  - [x] 1.4 Add pulse animation to highlighted card
    - Create `pulseVariants` animation object
    - Apply animation when `highlightedAppId` matches card
    - Clear highlight after 2 seconds
  - [x] 1.5 Ensure tests pass
    - Run tests for hash navigation

**Acceptance Criteria:**
- Navigate to `/apps#ask-brand` scrolls to and highlights Ask Brand card
- Hash is removed from URL after scroll
- Pulse animation plays for 2 seconds

---

### Task Group 2: Source Context in Document Editor
**Dependencies:** None (parallel with Group 1)
**Status:** COMPLETE

- [x] 2.0 Complete source context tracking
  - [x] 2.1 Write tests for source context
    - Test source badge appears when `?from=impact-graph` present
    - Test Back button navigates to `/translation?edited={filename}`
    - Test source badge hidden when no `from` param
  - [x] 2.2 Create useNavigationSource hook
    - File: `hooks/useNavigationSource.ts`
    - Read `from` param from URL
    - Store in session storage for persistence
    - Provide `source` and `clearSource` methods
  - [x] 2.3 Add source context to DocumentEditor
    - File: `components/editor/DocumentEditor.tsx`
    - Check for source context on mount
    - Display badge: "From: Impact Graph" with GitBranch icon
    - Add "← Back" button next to badge
  - [x] 2.4 Implement back navigation
    - Back button navigates to `/translation?edited={filename}`
    - Clear source context after navigation
  - [x] 2.5 Ensure tests pass

**Acceptance Criteria:**
- Opening document from Impact Graph shows source badge
- Back button returns to Translation Layer with context
- Source context clears after back navigation

---

### Task Group 3: Impact Graph Source Params
**Dependencies:** None (parallel with Groups 1 & 2)
**Status:** COMPLETE

- [x] 3.0 Complete Impact Graph navigation params
  - [x] 3.1 Write tests for navigation params
    - Test document click adds `&from=impact-graph` to URL
    - Test app click navigates to `/apps#{appId}`
  - [x] 3.2 Update document click handler
    - File: `components/translation/ImpactGraph.tsx`
    - Change navigation to include `&from=impact-graph` param
    - Current: `/intelligence?open=${slug}`
    - New: `/intelligence?open=${slug}&from=impact-graph`
  - [x] 3.3 Verify app click handler
    - Already navigates to `/apps#${appId}` - verify working
  - [x] 3.4 Ensure tests pass

**Acceptance Criteria:**
- Clicking document in Impact Graph passes source param
- Clicking app in Impact Graph uses hash navigation

---

### Task Group 4: Return Navigation Highlights
**Dependencies:** Groups 1-3
**Status:** COMPLETE

- [x] 4.0 Complete return navigation highlights
  - [x] 4.1 Write tests for return highlights
    - Test `?edited=filename` triggers highlight state
    - Test "Just edited" badge appears on correct node
    - Test badge fades out after 5 seconds
    - Test highlight propagates to connected nodes
  - [x] 4.2 Add edited param handling to translation page
    - File: `app/translation/page.tsx`
    - Read `?edited` param on mount
    - Set `highlightedDocumentId` state
    - Clear param from URL after reading
    - Pass to ImpactGraph as `initialHighlight` prop
  - [x] 4.3 Add highlight prop to ImpactGraph
    - File: `components/translation/ImpactGraph.tsx`
    - Accept `highlightedDocument?: string` prop
    - Set initial highlight to trigger highlight effect
    - Show "Just edited" badge on highlighted node
  - [x] 4.4 Add "Just edited" badge to ImpactNode
    - File: `components/translation/ImpactNode.tsx`
    - Accept `showJustEdited?: boolean` prop
    - Display green badge with text "Just edited"
    - Fade out badge after 5 seconds using timeout
  - [x] 4.5 Implement highlight propagation
    - When `highlightedDocument` set, highlight connected nodes too
    - Use existing `getConnectedNodes` function
    - Highlight fades after 5 seconds
  - [x] 4.6 Ensure tests pass

**Acceptance Criteria:**
- Returning from document edit highlights the document node
- "Just edited" badge appears and fades after 5 seconds
- Connected rulesets and apps also highlight briefly

---

### Task Group 5: Keyboard Navigation
**Dependencies:** Groups 1-4
**Status:** COMPLETE

- [x] 5.0 Complete keyboard navigation
  - [x] 5.1 Write tests for keyboard navigation
    - Test Tab focuses first document node
    - Test Arrow Up/Down moves within column
    - Test Arrow Left/Right moves between columns
    - Test Enter activates focused node
    - Test Escape clears focus
  - [x] 5.2 Add keyboard state to ImpactGraph
    - File: `components/translation/ImpactGraph.tsx`
    - Add `focusedNodeId` state via `useImpactGraphKeyboard` hook
    - Create node grid structure for navigation
  - [x] 5.3 Implement keyboard event handlers
    - Created `hooks/useImpactGraphKeyboard.ts`
    - Add `onKeyDown` handler to container
    - Tab: Focus first document, enter keyboard mode
    - ArrowUp/Down: Move focus within column
    - ArrowLeft/Right: Move focus between columns
    - Enter: Trigger click handler for focused node
    - Escape: Clear focus, exit keyboard mode
  - [x] 5.4 Add focus styles to ImpactNode
    - File: `components/translation/ImpactNode.tsx`
    - Accept `tabIndex?: number` prop
    - Focus ring handled by existing focus-visible styles
    - Ensure proper `tabIndex` and `role="button"`
  - [x] 5.5 Handle edge cases
    - Keep same row when moving between columns
    - Handle unequal column lengths gracefully
  - [x] 5.6 Ensure tests pass

**Acceptance Criteria:**
- Full keyboard navigation through Impact Graph
- Visual focus ring shows current position
- Enter activates nodes same as click
- Escape exits keyboard mode

---

## Execution Order

1. **Task Groups 1, 2, 3** ran in parallel (no dependencies)
2. **Task Group 4** completed after Groups 1-3
3. **Task Group 5** completed after Group 4

## File Structure Summary

```
hooks/
├── useHashNavigation.ts        # New: Hash detection and scroll
├── useNavigationSource.ts      # New: Source context tracking
└── useImpactGraphKeyboard.ts   # New: Keyboard navigation for Impact Graph

app/
├── apps/page.tsx               # Modified: Added hash handling and pulse animation
└── translation/page.tsx        # Modified: Added edited param handling, Suspense wrapper

components/
├── editor/
│   └── DocumentEditor.tsx      # Modified: Added source badge and back button
└── translation/
    ├── ImpactGraph.tsx         # Modified: Added keyboard nav, source params, highlight props
    └── ImpactNode.tsx          # Modified: Added focus states, edited badge, tabIndex

tests/
└── navigation/
    ├── hash-navigation.test.ts
    ├── source-context.test.tsx
    ├── return-highlights.test.tsx
    └── keyboard-navigation.test.tsx
```

## Technical Reference

### Session Storage Keys
- `brandos-nav-source`: Stores `{ from: string, timestamp: number }`

### Animation Timings
- Pulse highlight: 2 seconds
- "Just edited" badge: 5 seconds fade
- Focus ring transition: 150ms

### Keyboard Navigation Grid
```
Column 0 (Documents)    Column 1 (Rulesets)    Column 2 (Apps)
├── Values.md           ├── Tone Ruleset       ├── Ask Brand
├── Narrative.md        ├── Visual Ruleset     ├── Brand Writing
├── Tone.md             ├── Prompt Library     └── Template Studio
├── VisualCodes.md      └── Template Tokens
└── Governance.md
```

Arrow navigation moves within/between these columns.

## Implementation Summary

All 5 task groups have been successfully implemented:

1. **Hash Navigation Hook & Apps Page**: Created `useHashNavigation` hook and integrated with apps page for scroll-to and pulse highlight animation when navigating from Impact Graph.

2. **Source Context in Document Editor**: Created `useNavigationSource` hook to track navigation source, added "From: Impact Graph" badge and back button to DocumentEditor.

3. **Impact Graph Source Params**: Updated ImpactGraph to add `&from=impact-graph` param when clicking documents, and hash navigation for apps.

4. **Return Navigation Highlights**: Added `?edited=` param handling to Translation page, implemented "Just edited" badge with 5-second fade, highlight propagation to connected nodes.

5. **Keyboard Navigation**: Created `useImpactGraphKeyboard` hook for arrow key navigation, Enter/Space activation, and Escape to clear focus.

Build passes, all 332 tests pass.
