# Specification: Translation Layer + Impact Graph

## Goal
Implement the Translation Layer compilation system and Impact Graph visualization (Phase 3), enabling server-side ruleset compilation from Brand Intelligence documents, dependency visualization between documents/rulesets/apps, and real-time sync status tracking for connected applications.

## User Stories
- As a brand manager, I want to see how changes to brand documents propagate through rulesets to apps so that I understand the full impact of my edits before saving.
- As a team member, I want to view compiled rulesets and manually trigger recompilation so that I can ensure all apps have the latest brand rules.

## Specific Requirements

**Ruleset Compiler API**
- Create API route at `/api/translation/compile` following REST conventions with POST method
- Accept `rulesetId` parameter to compile a specific ruleset, or compile all if omitted
- Return response with `{ data: { rulesetId, status, compiledAt, logs }, error: null }`
- Status values: `compiled`, `stale`, `error`, `compiling`
- Store compilation logs as array of timestamped entries for debugging
- Auto-recompile triggered when source documents are updated (via document save flow)
- Use server-side processing to parse source markdown documents and generate ruleset JSON

**Compiled Ruleset Data Model**
- Extend `RulesetItem` type with `compiledOutput: string | null`, `compilationLogs: CompilationLogEntry[]`
- Add `CompilationLogEntry` type: `{ timestamp: Date, level: 'info' | 'warn' | 'error', message: string }`
- Store in `mockCompiledRulesets` record keyed by rulesetId for Phase 3 (mock data)
- Include version hash to detect when recompilation is needed vs cached output

**Impact Graph Component**
- Create `ImpactGraph` component in `components/translation/ImpactGraph.tsx`
- Three-column layout on desktop: Documents (left) -> Rulesets (center) -> Apps (right)
- Stacked vertical layout on mobile with collapsible sections
- Draw connection lines using SVG paths between related nodes
- Highlight connected path on hover: dim unrelated nodes to 40% opacity, brighten connected path

**Impact Graph Node Interactivity**
- Each node displays: name, status badge, and small icon indicator
- Hover triggers 300ms delay before showing connected path highlight
- Click on document node opens intelligence page with that document modal
- Click on ruleset node opens RulesetDetailModal (new component)
- Click on app node opens apps page and scrolls to that app card

**App Sync Status System**
- Add `syncStatus` field to `AppItem`: `synced`, `stale`, `syncing`, `error`
- Calculate sync status by comparing app dependencies against ruleset compilation timestamps
- App is `stale` if any dependent ruleset was compiled after app's last sync timestamp
- App is `syncing` when manual re-sync is in progress

**App Sync Badges on Home Screen**
- Update `AppGridItem` to show prominent status badge when not synced
- Badge shows animated pulse dot for `syncing` status
- Add tooltip on hover explaining what needs sync: "Tone Ruleset updated. Click to sync."
- Badge colors: synced (green), stale (orange), syncing (blue pulse), error (red)

**Manual Re-Sync Action**
- Add "Sync Now" button on app cards in Connected Apps page when status is `stale`
- Trigger POST to `/api/apps/[appId]/sync` endpoint
- Button shows spinner during sync, then success checkmark for 2 seconds
- Update `lastSynced` timestamp on completion and recalculate sync status

**Translation Layer Page Enhancement**
- Make ruleset cards clickable to open `RulesetDetailModal`
- Add "Recompile" button with refresh icon on each ruleset card
- Show compilation status badge more prominently with last compiled timestamp
- Add subtle loading shimmer animation while compiling

**RulesetDetailModal Component**
- Create modal using existing `ModalEditor` shell with custom content
- Three tabs: Output (compiled JSON preview), Logs (compilation log entries), Diff (changes since last compile)
- Output tab: monospace code block with syntax highlighting, copy button
- Logs tab: scrollable list of log entries with level icons (info, warn, error)
- Diff tab: side-by-side comparison of previous vs current compiled output

**Notification When Sync Needed**
- Add notification indicator to sidebar when any app has `stale` status
- Notification badge on "Connected Apps" dock icon showing count of stale apps
- Optional toast notification on document save: "3 apps need re-sync"
- Notification clears when all apps are synced

## Visual Design
No visual assets provided. Design follows existing Phase 1-2 patterns:

**Impact Graph Styling**
- Nodes use `glass-primary` cards with status-colored left border accent
- Connection lines use SVG with 1.5px stroke, primary color at 40% opacity
- Highlighted connections animate to 100% opacity with springs.snappy transition
- Graph container has subtle gradient background for depth

**Spring Animations**
- Node hover: scale(1.02) with springs.snappy (stiffness: 400, damping: 30)
- Connection highlight: fade 150ms with stagger for path segments
- Modal open/close: springs.smooth (stiffness: 280, damping: 60)
- Sync button spinner: continuous rotation at 1s duration
- Compile progress: indeterminate shimmer effect

**Typography**
- Node labels: Inter, 12px, medium weight
- Status badges: 10px, outline variant
- Compiled output: Fira Code, 13px
- Log entries: Fira Code, 11px with timestamp in muted color

## Existing Code to Leverage

**Translation Page (app/translation/page.tsx)**
- Already renders ruleset cards with status badges and source document list
- Uses `mockRulesets` data with status configuration (compiled/stale/error)
- Extend cards to be clickable and add recompile button
- Reuse `statusConfig` mapping for consistent badge styling

**Mock Data Structure (lib/mockData.ts)**
- `mockRulesets` has sourceDocuments array for dependency mapping
- `mockApps` has dependencies array linking to document filenames
- `mockFiles` provides document list for Impact Graph left column
- Extend with `mockCompiledRulesets` and `mockSyncStatus` records

**ModalEditor Component (components/modal/ModalEditor.tsx)**
- Provides complete modal shell with frosted glass backdrop and spring animations
- Use as base for RulesetDetailModal with custom tabbed content
- Leverage existing animation variants (modalVariants, backdropVariants)

**AppGridItem Component (components/home/AppGridItem.tsx)**
- Already has status badge display with statusVariants configuration
- Extend to show sync-specific badges with tooltip on hover
- Reuse existing animation patterns (appGridItemVariants, appGridItemTransition)

**Motion Configs (lib/motion.ts)**
- springs.snappy for node interactions and quick feedback
- springs.smooth for modal and panel transitions
- staggerContainer/staggerItem for animating graph node appearance
- cardHoverVariants for consistent hover lift effect

## Out of Scope
- Real backend compilation logic (use mock compiled output for Phase 3)
- Real-time WebSocket updates for compilation progress
- Complex graph layout algorithms (use fixed three-column layout)
- Drag-and-drop graph node reordering
- Graph zoom/pan functionality
- Export graph as image or PDF
- Notification preferences or muting
- Historical compilation log retention beyond current session
- Multi-select nodes for batch operations
- Graph search or filtering
