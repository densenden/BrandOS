# Connected Apps Implementation Tasks

## Phase 4: Ask Brand Chat App

### BrandContextProvider
- [x] Create `contexts/BrandContext.tsx` with BrandContextProvider component
- [x] Fetch brand documents from mockDocumentContent on mount
- [x] Store values, tone, narrative, visualCodes, governance in context state
- [x] Include `isLoading` and `error` states for fetch status
- [x] Add `lastSync: Date` timestamp updated on successful fetch
- [x] Expose `refetch()` function for manual refresh
- [x] Provide `brandContext: BrandContext` to children via React Context

### useBrandChat Hook
- [x] Create `hooks/useBrandChat.ts` for chat state management
- [x] Manage messages state with unique IDs
- [x] Stream responses from /api/ai/chat endpoint
- [x] Handle loading/error states
- [x] Build brand context from mockDocumentContent
- [x] Provide retry functionality for failed requests
- [x] Support abort/cancel of in-progress requests

### ChatInterface Component
- [x] Create `components/apps/ask-brand/ChatInterface.tsx`
- [x] Scrollable messages container
- [x] Auto-scroll on new messages (with scroll lock detection)
- [x] Glass styling for message bubbles
- [x] User messages: right-aligned, glass-primary background
- [x] Assistant messages: left-aligned, glass-light background with avatar
- [x] Empty state with app description
- [x] Error state with retry button
- [x] Streaming indicator (PulseLoader) for in-progress responses

### ChatInput Component
- [x] Create `components/apps/ask-brand/ChatInput.tsx`
- [x] Textarea for multi-line input with auto-resize
- [x] Send button with loading state (Spinner)
- [x] Cmd/Ctrl+Enter keyboard shortcut to send
- [x] Disabled during streaming
- [x] Focus management

### SuggestedQuestions Component
- [x] Create `components/apps/ask-brand/SuggestedQuestions.tsx`
- [x] Grid of suggested question chips
- [x] Click to populate input
- [x] Collapsible panel with toggle
- [x] Examples include brand-relevant questions

### Ask Brand App Page
- [x] Create `app/apps/ask-brand/page.tsx` route
- [x] Full-height chat interface layout
- [x] Header with back button and app icon
- [x] Messages list with user/assistant styling
- [x] Input area at bottom
- [x] Suggested questions panel (shown when no messages)
- [x] Clear conversation button
- [x] Keyboard shortcut hint

### Translation Layer Sync Indicator
- [x] Use existing `SyncStatusBadge` component
- [x] Three states: synced (green dot), syncing (blue pulse), error (red dot)
- [x] Shows "Last synced: [relative time]" on hover
- [x] Click triggers manual refetch

### Connected Apps Page Updates
- [x] Update `app/apps/page.tsx` to use Next.js Link
- [x] Make Ask Brand card navigate to /apps/ask-brand
- [x] Configure route mappings for all three apps

### Tests
- [x] Unit tests for ChatInput component
- [x] Unit tests for SuggestedQuestions component
- [x] Unit tests for ChatInterface component
- [x] Unit tests for SyncStatusBadge component
- [x] Unit tests for useBrandChat hook
- [x] All 28 tests passing

## Phase 4: Brand-Safe Writing App

### WritingEditor Component
- [x] Create `components/apps/writing/WritingEditor.tsx`
- [x] Large textarea for content input
- [x] "Improve Content" button
- [x] Loading state during AI processing
- [x] Clear button
- [x] Character count display
- [x] Error message display

### WritingOutput Component
- [x] Create `components/apps/writing/WritingOutput.tsx`
- [x] Display improved content
- [x] Copy to clipboard button with feedback
- [x] "Apply Changes" button to replace input
- [x] Diff view toggle to show changes
- [x] Empty state when no content

### AlignmentScore Component
- [x] Create `components/apps/writing/AlignmentScore.tsx`
- [x] Visual circular progress display (0-100)
- [x] Color-coded: green (80+), yellow (50-79), red (<50)
- [x] Multiple size variants (sm, md, lg)
- [x] AlignmentBadge variant for compact display

### SuggestionsPanel Component
- [x] Create `components/apps/writing/SuggestionsPanel.tsx`
- [x] List of improvement suggestions
- [x] Category badges (tone, clarity, brand)
- [x] Click handler for suggestions
- [x] SuggestionsCompact variant for mobile

### useWritingAssistant Hook
- [x] Create `hooks/useWritingAssistant.ts`
- [x] Call /api/ai/generate with type="brand-safe"
- [x] Call /api/ai/generate with type="alignment" for scoring
- [x] Manage content, improvedContent, suggestions state
- [x] Parallel API calls for performance
- [x] applyChanges and clearAll functions

### SyncStatusBadge Component
- [x] Create `components/apps/SyncStatusBadge.tsx`
- [x] Reusable across all app pages
- [x] Uses BrandContext for status
- [x] Click to refetch

### Writing App Page
- [x] Create `app/apps/writing/page.tsx` route
- [x] Two-column layout (input left, output right)
- [x] Mobile: stacked vertically
- [x] Header with title and sync status
- [x] Back button to /apps
- [x] BrandContextProvider wrapper

### Connected Apps Page Updates
- [x] Make Brand Writing card navigate to /apps/writing (already done)

### Tests
- [x] Unit tests for WritingEditor (13 tests)
- [x] Unit tests for WritingOutput (9 tests)
- [x] Unit tests for AlignmentScore (12 tests)
- [x] Unit tests for SuggestionsPanel (11 tests)
- [x] Unit tests for useWritingAssistant hook (9 tests)
- [x] All 54 tests passing

## Phase 4: Template Studio App

### Mock Templates Data
- [x] Create `lib/mockTemplates.ts` with template data structure
- [x] Define TemplateCategory type (email, social, presentation, document)
- [x] Create Template interface with id, name, description, content, category, usageCount
- [x] Populate mockTemplates array with 11 sample templates
- [x] Add helper functions: getTemplatesByCategory, getTemplateById, getCategoryCounts, getMostUsedTemplates
- [x] Add categoryLabels and categoryDescriptions

### useTemplateStudio Hook
- [x] Create `hooks/useTemplateStudio.ts`
- [x] Manage activeCategory state with setter
- [x] Filter templates by active category
- [x] Call /api/ai/generate with type="template"
- [x] Track isGenerating and generateError states
- [x] Provide clearError function
- [x] Track template usage counts
- [x] Build brand context from mockDocumentContent

### TemplateCategories Component
- [x] Create `components/apps/templates/TemplateCategories.tsx`
- [x] Horizontal tabs: Email, Social, Presentation, Document
- [x] Active state styling with animated indicator
- [x] Template count badges per category
- [x] Accessible roles (tablist, tab)
- [x] Horizontal scroll on mobile

### TemplateCard Component
- [x] Create `components/apps/templates/TemplateCard.tsx`
- [x] Card with template name and description
- [x] Content preview text
- [x] Usage count badge
- [x] "Preview" button for full preview
- [x] "Use" button for copying template
- [x] Last updated date display
- [x] Hover effects with cardHoverVariants

### TemplatePreview Component
- [x] Create `components/apps/templates/TemplatePreview.tsx`
- [x] Full-screen modal with rendered template
- [x] Markdown preview with headings, lists, tables support
- [x] Copy to clipboard button with feedback
- [x] Download as .md file button
- [x] Category badge and usage count display
- [x] Use Template button
- [x] Close button and backdrop click to dismiss

### GenerateTemplateModal Component
- [x] Create `components/apps/templates/GenerateTemplateModal.tsx`
- [x] Template type dropdown selector (12 types)
- [x] Context/description textarea
- [x] Generate button with loading state (Spinner)
- [x] Disabled when context is empty
- [x] Preview generated template content
- [x] Regenerate button
- [x] Copy button with feedback
- [x] Done button to close after generation
- [x] Error display for generation failures
- [x] Cancel button to dismiss

### Template Studio App Page
- [x] Create `app/apps/templates/page.tsx` route
- [x] Header with back button and app icon
- [x] Category tabs at top
- [x] Template cards grid (2 columns desktop, 1 mobile)
- [x] "Generate New" floating action button
- [x] Empty state for empty categories
- [x] Template preview modal integration
- [x] Generate template modal integration

### Connected Apps Page Updates
- [x] Template Studio card already navigates to /apps/templates (done in Phase 4 setup)

### Tests
- [x] Unit tests for mockTemplates data and helpers (13 tests)
- [x] Unit tests for TemplateCategories component (5 tests)
- [x] Unit tests for TemplateCard component (6 tests)
- [x] Unit tests for TemplatePreview component (8 tests)
- [x] Unit tests for GenerateTemplateModal component (11 tests)
- [x] Unit tests for useTemplateStudio hook (9 tests)
- [x] All 52 tests passing
