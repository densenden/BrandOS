# Specification: Insights Dashboard

## Goal
Transform the placeholder Insights page into a comprehensive analytics dashboard featuring drift detection, usage metrics, audit trails, top questions tracking, and template adoption metrics, using localStorage for MVP data persistence.

## User Stories
- As a brand manager, I want to run drift checks against Brand Intelligence so that I can identify content that deviates from brand guidelines before it becomes a problem.
- As a team lead, I want to view usage analytics and audit trails so that I can understand how brand documents are being used and track accountability for changes.

## Specific Requirements

**Drift Detection Panel**
- Replace `EmptyStateCard` with interactive `DriftSignalsPanel` component
- Display list of drift signals with severity levels: low (yellow), medium (orange), high (red)
- Each signal shows: source (app or content), deviation type, affected guideline, timestamp
- "Run Drift Check" button triggers scan with loading spinner (mock 2-3 second delay)
- Severity indicator uses colored dot (consistent with existing change type indicators)
- Empty state shows "No drift detected" with checkmark icon

**Usage Analytics Panel**
- Replace `EmptyStateCard` with `UsageAnalyticsPanel` component
- Time period selector: 7d, 30d, 90d (pill-style toggle group)
- Simple horizontal bar chart for document views/edits (CSS-based, no charting library)
- Bar segments show: document name, bar fill percentage, numeric count label
- Separate section for app usage metrics: Ask Brand queries, Writing improvements, Templates generated
- All data stored in localStorage with key pattern `brandos-usage-{period}`

**Audit Trail Section**
- Expand existing "What We Changed and Why" into full `AuditTrailPanel` component
- Add filter controls: document selector (dropdown), date range picker, author filter
- Display entries in scrollable list with: version badge, author, timestamp, change summary
- "View Diff" link on each entry opens version comparison in modal (reuse existing diff view)
- "Export Log" button generates CSV download of filtered entries
- Pagination or infinite scroll for entries beyond initial 10

**Top Questions Dashboard**
- Enhance existing `topQuestions` section into `TopQuestionsPanel`
- Show question text, category badge (tone, visual, governance, general), ask count
- Response quality indicator: thumbs up/down counts or percentage
- Clickable questions link to Ask Brand app with question pre-filled (future integration)
- Limit display to top 10 questions, sorted by ask count descending

**Template Metrics Panel**
- Replace `EmptyStateCard` with `TemplateMetricsPanel` component
- Show template adoption rates as percentage bars
- List top 5 most used templates with: template name, usage count, success rate percentage
- Success rate: percentage of generations that completed without error
- Generation success/failure breakdown as small stacked bar

**API Route Structure**
- Create `/api/insights/drift` POST route for running drift checks
- Request body: `{ contentToCheck?: string, scope: "all" | "app-outputs" }`
- Response: `{ data: { signals: DriftSignal[], lastCheck: string }, error: null }`
- For MVP, route returns mock data; structure for future AI integration
- Add `/api/insights/usage` GET route with query param `?period=7d|30d|90d`

**localStorage Data Structure**
- `brandos-insights-drift`: Array of DriftSignal objects with id, source, severity, message, timestamp
- `brandos-insights-usage`: Object with keys for documentViews, documentEdits, versionsCreated, appUsage
- `brandos-insights-questions`: Array of question objects with text, category, askCount, qualityScore
- `brandos-insights-templates`: Array of template metrics with name, usageCount, successRate
- Initialize with realistic seed data on first load (check if key exists)

**Quick Actions Integration**
- Enable "Run Drift Check" button on Home page (currently disabled with "Coming in Phase 5" tooltip)
- Button click navigates to `/insights` and triggers drift check automatically
- Use URL query param: `/insights?action=drift-check` to auto-trigger

**Responsive Layout**
- Two-column grid on desktop (md+): Drift + Usage in top row, Questions + Templates in second row
- Single column stack on mobile
- Audit trail spans full width below the grid
- All panels use consistent `glass-primary` styling

## Visual Design
No visual assets provided. Design follows existing Insights page patterns:

**Panel Styling**
- All panels use `glass-primary rounded-xl p-4` consistent with existing cards
- Section headers use icon + title pattern (e.g., Activity icon + "Drift Signals")
- Use existing Badge component for severity/status indicators
- Maintain 4px gap between grid items (`gap-4`)

**Chart Styling**
- Bar charts: horizontal bars with `bg-primary/20` track and `bg-primary` fill
- Bar height: 24px with 2px border-radius
- Label text: 12px, positioned left of bar with value on right
- Animate bar width on load using Framer Motion (`initial={{ width: 0 }}`)

**Time Period Selector**
- Pill toggle group styled as outline buttons in flex row
- Active state: filled primary background
- Use existing Button component with `variant="outline"` / `variant="default"`

**Severity Colors**
- Low: `text-yellow-500 bg-yellow-500/10`
- Medium: `text-orange-500 bg-orange-500/10`
- High: `text-red-500 bg-red-500/10`
- Use same color pattern as existing change type indicators (green/blue/red dots)

## Existing Code to Leverage

**InsightsPage and EmptyStateCard (app/insights/page.tsx)**
- Current page structure with grid layout and stagger animations
- EmptyStateCard component for empty state display pattern
- insightsPlaceholders mock data structure to extend
- Reuse header pattern and animation variants

**mockData.ts (lib/mockData.ts)**
- mockChangelog for audit trail seed data
- insightsPlaceholders.recentChanges entries as starting point
- formatDate and formatTimestamp utilities for date display
- Extend with new mock types: DriftSignal, UsageMetric, QuestionMetric, TemplateMetric

**Badge and Button Components (components/ui/)**
- Badge component for severity and status indicators
- Button component for actions and toggle selectors
- Existing variant patterns (outline, default, secondary) for consistent styling

**Motion Configurations (lib/motion.ts)**
- staggerContainer and staggerItem for list animations
- fadeVariants and slideUpVariants for panel transitions
- springs.snappy for interactive elements (toggle, buttons)

**RightSidebar Pattern (components/shell/RightSidebar.tsx)**
- List rendering pattern with hover states
- Status badge variant mapping function
- Section header pattern with icon + title

## Out of Scope
- Real AI-powered drift detection (mock delay and data for MVP)
- Backend database storage (localStorage only for Phase 5)
- Real-time usage tracking (manual mock data)
- User authentication for author filtering (hardcoded users)
- Integration with external analytics services
- Date range picker component (use simple preset buttons)
- Ask Brand question pre-fill integration (future phase)
- Detailed template performance analytics beyond basic metrics
- Export formats other than CSV
- Email or notification alerts for drift signals
