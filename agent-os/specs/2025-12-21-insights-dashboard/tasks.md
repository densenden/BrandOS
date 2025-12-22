# Tasks: Insights Dashboard

## Phase 5: Insights Dashboard Implementation

### API Routes
- [x] Create `/api/insights/drift` POST route for drift detection
  - Accepts scope parameter (all or app-outputs)
  - Returns mock drift signals with severity levels
  - Simulates 2-3 second processing delay

### Core Components
- [x] Create `DriftPanel` component (`components/insights/DriftPanel.tsx`)
  - Display drift signals with severity indicators (low/yellow, medium/orange, high/red)
  - "Run Drift Check" button with loading state
  - Empty state when no drift detected

- [x] Create `UsageAnalytics` component (`components/insights/UsageAnalytics.tsx`)
  - Time period selector (7d, 30d, 90d)
  - CSS-based horizontal bar charts for document views/edits
  - App usage metrics section

- [x] Create `AuditTrail` component (`components/insights/AuditTrail.tsx`)
  - Expanded changelog with filtering (document, author, date range)
  - "Export Log" button for CSV download
  - Pagination/load more for entries

- [x] Create `TopQuestions` component (`components/insights/TopQuestions.tsx`)
  - Top 10 questions from Ask Brand
  - Category badges (tone, visual, governance, general)
  - Ask count and quality score indicators

- [x] Create `TemplateMetrics` component (`components/insights/TemplateMetrics.tsx`)
  - Top 5 templates by usage
  - Success rate bars with percentage
  - Trend indicators (up, down, stable)

### Data Layer
- [x] Create `lib/mockAnalytics.ts` for mock analytics data
  - Seed data for drift signals, questions, templates
  - localStorage helpers for persistence
  - Usage analytics generation by period

### Page Updates
- [x] Update Insights page (`app/insights/page.tsx`)
  - Replace placeholder content with real components
  - Two-column grid layout on desktop
  - Mobile-responsive stacking
  - Handle `?action=drift-check` query param

- [x] Enable Drift Check on Home page (`app/home/page.tsx`)
  - Remove disabled state from "Run Drift Check" button
  - Navigate to `/insights?action=drift-check`

### Types
- [x] Add Insights types to `types/index.ts`
  - DriftSignal, DriftSeverity
  - QuestionMetric, QuestionCategory
  - TemplateMetric
  - UsageAnalytics, DocumentUsageMetric, AppUsageMetric
  - AuditFilter

### Testing
- [x] Create tests for Insights components
  - DriftPanel tests
  - UsageAnalytics tests
  - TopQuestions tests
  - TemplateMetrics tests
  - AuditTrail tests

### Verification
- [x] Build passes successfully
- [x] All tests pass (22 tests)
