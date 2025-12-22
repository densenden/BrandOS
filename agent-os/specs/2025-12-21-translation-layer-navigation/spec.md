# Specification: Translation Layer Navigation

## Goal
Enhance navigation between Translation Layer, Impact Graph, Brand Intelligence, and Connected Apps with contextual awareness, smooth transitions, and keyboard accessibility.

## User Stories

### US1: Navigate from Impact Graph to App
As a user viewing the Impact Graph, when I click on a connected app node, I want to be taken to the Apps page with that specific app highlighted, so I can quickly see its details.

### US2: Return from Document Edit with Context
As a user editing a brand document accessed from the Impact Graph, I want a clear way to return to the Impact Graph with visual feedback showing what I just edited.

### US3: Keyboard Navigate Impact Graph
As a keyboard user, I want to navigate the Impact Graph using arrow keys and activate nodes with Enter, so I can explore dependencies without a mouse.

## Specific Requirements

### 1. Apps Page Hash Navigation
**File:** `app/apps/page.tsx`

**Behavior:**
- Detect hash on page mount (e.g., `/apps#ask-brand`)
- Find app card with matching `id` attribute
- Scroll card into view with `behavior: 'smooth'`
- Apply pulse animation: scale 1.02 → 1 with ring glow
- Animation duration: 2 seconds
- Remove hash from URL after animation starts

**Implementation:**
```typescript
// useHashNavigation hook
const useHashNavigation = (onHighlight: (id: string) => void) => {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        onHighlight(hash);
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }, []);
};
```

### 2. Source Context in Document Editor
**File:** `components/editor/DocumentEditor.tsx`

**Behavior:**
- Check for `?from=impact-graph` query param on load
- Display badge in header: "From: Impact Graph" with link icon
- Add "← Back" button that navigates to `/translation?edited={filename}`
- Badge uses `text-xs` with muted styling

**Visual:**
```
┌─────────────────────────────────────────────────────────┐
│ Tone.md  v3.1.0  [From: Impact Graph] [← Back]   [Edit] │
└─────────────────────────────────────────────────────────┘
```

### 3. Impact Graph Source Params
**File:** `components/translation/ImpactGraph.tsx`

**Behavior:**
- When clicking document node, navigate to `/intelligence?open={slug}&from=impact-graph`
- When clicking app node, navigate to `/apps#{appId}`
- Track edited documents for return highlighting

### 4. Return Navigation Highlights
**File:** `app/translation/page.tsx`

**Behavior:**
- Check for `?edited=filename` query param on load
- Set `highlightedNode` state to that filename
- Pass to ImpactGraph as `initialHighlight` prop
- ImpactGraph shows "Just edited" badge on node
- Badge fades out after 5 seconds
- Highlight propagates through connections

### 5. Keyboard Navigation
**File:** `components/translation/ImpactGraph.tsx`

**Behavior:**
- Track `focusedNode` state
- Tab into graph focuses first document
- Arrow keys navigate grid:
  - Up/Down: within column
  - Left/Right: between columns
- Enter: activates node (same as click)
- Escape: clears focus

**Focus Ring Style:**
```css
.impact-node:focus-visible {
  outline: 2px solid hsl(var(--primary));
  outline-offset: 2px;
}
```

## Visual Design

### Pulse Animation
```typescript
const pulseVariants = {
  initial: { scale: 1, boxShadow: '0 0 0 0 hsl(var(--primary) / 0.4)' },
  pulse: {
    scale: [1, 1.02, 1],
    boxShadow: [
      '0 0 0 0 hsl(var(--primary) / 0.4)',
      '0 0 0 8px hsl(var(--primary) / 0)',
      '0 0 0 0 hsl(var(--primary) / 0)'
    ],
    transition: { duration: 2, ease: 'easeOut' }
  }
};
```

### "Just Edited" Badge
```typescript
<Badge
  variant="secondary"
  className="text-[10px] bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200"
>
  Just edited
</Badge>
```

## Existing Code to Leverage

| Component | Location | Usage |
|-----------|----------|-------|
| ImpactGraph | `components/translation/ImpactGraph.tsx` | Add keyboard nav, source params |
| ImpactNode | `components/translation/ImpactNode.tsx` | Add focus states |
| DocumentEditor | `components/editor/DocumentEditor.tsx` | Add source badge |
| springs.snappy | `lib/motion.ts` | Use for pulse animation |
| useSearchParams | Next.js | Query param handling |

## Out of Scope
- Breadcrumb trail in TopBar
- Changes to ImpactNode visual design
- Changes to RulesetDetailModal
- Comprehensive accessibility audit
- Mobile touch gestures for Impact Graph
