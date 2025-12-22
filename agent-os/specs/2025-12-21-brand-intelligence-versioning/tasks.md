# Task Breakdown: Brand Intelligence + Versioning

## Overview
Total Tasks: 52 (across 9 task groups)

This spec implements Phase 2 of BrandOS: the Brand Intelligence document management system with full versioning capabilities. It builds on the Phase 1 OS Shell foundation, adding markdown editing, version history, change summaries, impact preview, and sidebar integration.

## Task List

### Data Layer

#### Task Group 1: Data Models & Mock Data Extension
**Dependencies:** Phase 1 Complete
**Estimated Time:** M (Medium)

- [x] 1.0 Complete data models and mock data extension
  - [x] 1.1 Write 4-6 focused tests for data models
    - Test BrandDocument interface extends FileItem with content and slug
    - Test DocumentVersion interface has required fields (id, documentId, versionNumber, content, changeSummary, author, createdAt)
    - Test mockDocumentContent returns markdown string for each document ID
    - Test mockVersionHistory returns version array for each document ID
    - Test getImpactedItems returns correct apps and rulesets for a given document
  - [x] 1.2 Extend types/index.ts with new interfaces
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/types/index.ts`
    - Add `BrandDocument` interface extending `FileItem` with `content: string` and `slug: string`
    - Add `DocumentVersion` interface with: id, documentId, versionNumber, content, changeSummary, author, createdAt
    - Add `ImpactedItem` interface with: type ('app' | 'ruleset'), id, name, status
    - Add `DraftMetadata` interface with: documentId, lastSaved, hasChanges
    - Export all new types
  - [x] 1.3 Add document content to mockData.ts
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/lib/mockData.ts`
    - Create `mockDocumentContent: Record<string, string>` with markdown content for:
      - Values.md: Core values with headings, lists, bold text
      - Narrative.md: Brand story with paragraphs, quotes
      - Tone.md: Voice guidelines with examples, code blocks
      - VisualCodes.md: Visual rules with color codes, spacing specs
      - Governance.md: Policies with numbered lists, tables
    - Each document should have 50-100 lines of realistic markdown content
  - [x] 1.4 Add version history to mockData.ts
    - Create `mockVersionHistory: Record<string, DocumentVersion[]>` with 3-5 versions per document
    - Include varied change summaries (e.g., "Initial version", "Added social media guidelines", "Refined voice principles")
    - Use mock authors: "Sarah Chen", "Michael Park", "Emma Davis", "Alex Rivera", "Jordan Lee"
    - Timestamps should span 30 days with most recent matching mockFiles.lastUpdated
  - [x] 1.5 Add helper functions to mockData.ts
    - `getDocumentById(id: string): BrandDocument | undefined`
    - `getDocumentBySlug(slug: string): BrandDocument | undefined`
    - `getVersionHistory(documentId: string): DocumentVersion[]`
    - `getLatestVersion(documentId: string): DocumentVersion | undefined`
    - `getImpactedItems(filename: string): ImpactedItem[]` - queries mockApps and mockRulesets for dependencies
  - [x] 1.6 Ensure data model tests pass
    - Run ONLY the 4-6 tests written in 1.1
    - Verify type definitions compile without errors
    - Verify mock data functions return expected shapes

**Acceptance Criteria:**
- The 4-6 tests written in 1.1 pass
- All 5 documents have complete markdown content
- Each document has 3-5 version history entries
- Helper functions correctly query and return data
- Types compile without TypeScript errors


### State Management

#### Task Group 2: Document Context & State Management
**Dependencies:** Task Group 1
**Estimated Time:** M (Medium)

- [x] 2.0 Complete document context and state management
  - [x] 2.1 Write 4-6 focused tests for document state
    - Test DocumentProvider wraps children and provides context
    - Test useDocument hook returns current document state
    - Test loadDocument updates context with document content
    - Test saveDraft persists content to localStorage with correct key pattern
    - Test restoreDraft retrieves content from localStorage
    - Test clearDraft removes localStorage entry
  - [x] 2.2 Create DocumentContext
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/contexts/DocumentContext.tsx`
    - State: `currentDocument: BrandDocument | null`
    - State: `content: string` (current editor content)
    - State: `originalContent: string` (content at load time for dirty detection)
    - State: `isDirty: boolean` (content !== originalContent)
    - State: `isLoading: boolean`
    - State: `error: string | null`
    - Actions: `loadDocument(id: string)`, `updateContent(content: string)`, `resetContent()`
  - [x] 2.3 Create useDocument hook
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/hooks/useDocument.ts`
    - Wraps DocumentContext with convenience methods
    - Provide: `document`, `content`, `isDirty`, `isLoading`, `error`
    - Provide: `loadDocument`, `updateContent`, `resetContent`
    - Memoize selectors to prevent unnecessary re-renders
  - [x] 2.4 Implement localStorage draft management
    - Key pattern: `brandos-draft-{documentId}` for content
    - Key pattern: `brandos-draft-meta-{documentId}` for metadata (lastSaved, hasChanges)
    - Add to hook: `saveDraft()`, `restoreDraft()`, `clearDraft()`, `hasDraft()`
    - Auto-save draft every 30 seconds when isDirty (configurable interval)
    - Use `useEffect` cleanup to save on unmount if dirty
  - [x] 2.5 Add draft restoration prompt logic
    - Check for existing draft on document load
    - If draft exists: store draft in state for prompt (don't auto-restore)
    - Provide: `pendingDraft: { content: string; lastSaved: Date } | null`
    - Provide: `acceptDraft()`, `rejectDraft()` methods
    - acceptDraft replaces content with draft, rejectDraft clears draft
  - [x] 2.6 Ensure state management tests pass
    - Run ONLY the 4-6 tests written in 2.1
    - Verify context updates correctly
    - Verify localStorage operations work
    - Verify draft restoration flow

**Acceptance Criteria:**
- The 4-6 tests written in 2.1 pass
- DocumentContext provides all required state and actions
- useDocument hook exposes clean API for components
- localStorage draft management persists and retrieves correctly
- Auto-save triggers every 30 seconds when dirty


### Editor Components

#### Task Group 3: Markdown Editor Component
**Dependencies:** Task Group 2
**Estimated Time:** M (Medium)

- [x] 3.0 Complete markdown editor component
  - [x] 3.1 Write 4-6 focused tests for markdown editor
    - Test MarkdownEditor renders textarea with provided content
    - Test onChange fires when user types in textarea
    - Test Fira Code font is applied to textarea
    - Test Tab key inserts 2 spaces (or tab character based on preference)
    - Test Cmd/Ctrl+S triggers onSave callback
    - Test minimum height of 300px is applied
  - [x] 3.2 Create MarkdownEditor component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/MarkdownEditor.tsx`
    - Props: `value: string`, `onChange: (value: string) => void`, `onSave?: () => void`, `disabled?: boolean`
    - Textarea element with controlled value
    - Apply Fira Code font family via Tailwind: `font-mono`
    - Font size: 14px (`text-sm`)
    - Line height: 1.6 for readability
  - [x] 3.3 Style textarea for editing experience
    - Minimum height: 300px (`min-h-[300px]`)
    - Auto-resize: use CSS `field-sizing: content` or JS-based auto-resize
    - Max height: 60vh (`max-h-[60vh]`)
    - Scrollable when content exceeds max height
    - Background: transparent or subtle glass effect
    - Border: border-border/50 with focus:border-primary
    - Padding: p-4 for comfortable editing
    - Disable spellcheck: `spellCheck={false}`
  - [x] 3.4 Implement keyboard shortcuts
    - Tab key: Insert 2 spaces at cursor position (prevent default browser focus behavior)
    - Shift+Tab: Remove 2 spaces from line start if present
    - Cmd/Ctrl+S: Call onSave prop, prevent browser save dialog
    - Use `onKeyDown` handler with event.preventDefault() for handled keys
  - [x] 3.5 Add line numbers (optional enhancement)
    - Line numbers gutter on left side
    - Match line height with textarea content
    - Muted color: text-muted-foreground
    - Update on content change (debounced)
    - Note: This is optional for MVP; skip if time-constrained
  - [x] 3.6 Ensure markdown editor tests pass
    - Run ONLY the 4-6 tests written in 3.1
    - Verify textarea renders and accepts input
    - Verify keyboard shortcuts work

**Acceptance Criteria:**
- The 4-6 tests written in 3.1 pass
- Textarea renders with Fira Code font
- Tab inserts spaces, Cmd+S triggers save
- Auto-resize works within bounds
- Component is controlled via value/onChange props


#### Task Group 4: Markdown Preview Component
**Dependencies:** Task Group 1
**Estimated Time:** M (Medium)

- [x] 4.0 Complete markdown preview component
  - [x] 4.1 Write 4-6 focused tests for markdown preview
    - Test MarkdownPreview renders provided markdown content
    - Test headings (h1-h6) render with correct hierarchy
    - Test bold and italic text render with correct styles
    - Test code blocks render with monospace font
    - Test links render as clickable anchors
    - Test lists (ordered and unordered) render correctly
  - [x] 4.2 Install and configure react-markdown
    - Install: `npm install react-markdown remark-gfm`
    - remark-gfm enables GitHub Flavored Markdown (tables, strikethrough, etc.)
    - Configure in component with plugins prop
  - [x] 4.3 Create MarkdownPreview component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/MarkdownPreview.tsx`
    - Props: `content: string`, `className?: string`
    - Use ReactMarkdown component with remark-gfm plugin
    - Wrap in scrollable container with max-height
    - Apply prose styles for typography
  - [x] 4.4 Style preview typography
    - Use Inter font (default sans-serif)
    - Headings: h1 (text-2xl font-bold), h2 (text-xl font-semibold), h3-h6 scaled appropriately
    - Paragraphs: text-base with mb-4 spacing
    - Lists: Proper indentation and bullet/number styling
    - Links: text-primary with underline on hover
    - Blockquotes: border-l-4 border-muted pl-4 italic
    - Apply via custom components prop or Tailwind prose classes
  - [x] 4.5 Style code blocks
    - Inline code: bg-muted px-1 rounded font-mono text-sm
    - Code blocks: bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto
    - Use Fira Code for code content
    - Optionally add copy button to code blocks (stretch goal)
  - [x] 4.6 Ensure markdown preview tests pass
    - Run ONLY the 4-6 tests written in 4.1
    - Verify markdown renders correctly
    - Verify styling matches design tokens

**Acceptance Criteria:**
- The 4-6 tests written in 4.1 pass
- Markdown renders with proper typography
- Headings, lists, bold, italic, links, code all work
- Preview uses Inter font for body, Fira Code for code
- Scrollable when content overflows


### Document Editor Container

#### Task Group 5: Document Editor with Tabs
**Dependencies:** Task Groups 3, 4
**Estimated Time:** L (Large)

- [x] 5.0 Complete document editor container
  - [x] 5.1 Write 4-6 focused tests for document editor
    - Test DocumentEditor renders three tabs: Edit, Preview, History
    - Test clicking Edit tab shows MarkdownEditor
    - Test clicking Preview tab shows MarkdownPreview
    - Test clicking History tab shows version history
    - Test Save Changes button is disabled when content is unchanged
    - Test Save Changes button is enabled when content is modified
  - [x] 5.2 Create DocumentEditor container component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/DocumentEditor.tsx`
    - Props: `documentId: string`, `onClose: () => void`
    - Use useDocument hook to manage document state
    - Load document on mount using documentId
    - Three-tab interface: Edit, Preview, History
    - Use shadcn Tabs component as base
  - [x] 5.3 Implement tab layout
    - Tab bar at top: Edit | Preview | History
    - Active tab: underline indicator with primary color
    - Tab switching: fade transition 150ms
    - Desktop (>= 768px): Edit tab shows side-by-side editor/preview (50/50 split)
    - Mobile (< 768px): Edit tab shows only editor, Preview is separate tab
    - Responsive detection via CSS media query or useMediaQuery hook
  - [x] 5.4 Implement Edit tab content
    - Desktop: Two-column layout with MarkdownEditor (left) and MarkdownPreview (right)
    - Mobile: Single MarkdownEditor component
    - Pass content from useDocument to both components
    - onChange updates document content via updateContent
  - [x] 5.5 Implement Preview tab content (mobile only)
    - Full-width MarkdownPreview component
    - Shows same content as editor
    - Read-only view
    - Tab only visible on mobile (hidden on desktop where side-by-side is shown)
  - [x] 5.6 Create editor header
    - Left: Document filename (e.g., "Tone.md")
    - Right: Current version badge (e.g., "v3.1.0")
    - Use Badge component with outline variant
    - Font: monospace for version number (10px)
  - [x] 5.7 Create editor footer
    - Right-aligned buttons: Cancel, Save Changes
    - Cancel: Triggers unsaved changes check if dirty, then closes modal
    - Save Changes: Disabled when !isDirty, opens ChangeSummaryDialog when clicked
    - Button styling: Cancel is ghost/outline, Save is primary
  - [x] 5.8 Integrate with ModalContent structure
    - Replace ModalPlaceholder in modal system with DocumentEditor
    - Use ModalHeader slot for document title
    - Use ModalBody slot for tab content
    - Use ModalFooter slot for Cancel/Save buttons
    - Pass documentId when modal opens
  - [x] 5.9 Handle draft restoration prompt
    - On load, check if pendingDraft exists
    - If yes, show toast or inline prompt: "Restore unsaved draft from [timestamp]?"
    - Buttons: Restore Draft, Discard Draft
    - Use shadcn AlertDialog or Toast component
    - Clear prompt after user decision
  - [x] 5.10 Ensure document editor tests pass
    - Run ONLY the 4-6 tests written in 5.1
    - Verify tabs work correctly
    - Verify responsive layout
    - Verify footer buttons state

**Acceptance Criteria:**
- The 4-6 tests written in 5.1 pass
- Three tabs work with content switching
- Side-by-side layout on desktop, tabbed on mobile
- Header shows filename and version
- Save button disabled until content modified
- Draft restoration prompt appears when applicable


### Version System

#### Task Group 6: Save Flow & Version Creation
**Dependencies:** Task Group 5
**Estimated Time:** L (Large)

- [x] 6.0 Complete save flow and version system
  - [x] 6.1 Write 4-6 focused tests for save flow
    - Test ChangeSummaryDialog opens when Save Changes clicked
    - Test Save button in dialog is disabled until 10+ characters entered
    - Test ImpactPreview shows correct affected apps for document
    - Test saving creates new version with incremented version number
    - Test saving closes modal and clears draft
    - Test changelog updates with new entry after save
  - [x] 6.2 Create ChangeSummaryDialog component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/ChangeSummaryDialog.tsx`
    - Props: `isOpen: boolean`, `onClose: () => void`, `onSave: (summary: string) => void`, `documentName: string`, `impactedItems: ImpactedItem[]`
    - Use shadcn AlertDialog as base
    - Title: "Save Changes to {documentName}"
    - Required textarea: "Describe what changed and why"
    - Placeholder: "e.g., Updated social media voice guidelines, added examples for informal contexts"
    - Character counter: show current count, minimum 10 required
  - [x] 6.3 Implement change summary validation
    - Minimum 10 characters required
    - Maximum 500 characters (soft limit with warning)
    - Real-time validation feedback
    - Submit button disabled until minimum met
    - Focus textarea on dialog open
  - [x] 6.4 Create ImpactPreview component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/ImpactPreview.tsx`
    - Props: `items: ImpactedItem[]`, `showWarning?: boolean`
    - Display section: "This change will affect:"
    - List each item with name and status badge
    - Status colors: synced (green), needs-review (orange), compiling (blue), stale (yellow), error (red)
    - Warning badge if items.length >= 2: "This change affects {n} apps"
    - Use Badge component for status indicators
  - [x] 6.5 Implement version creation logic
    - File: Add to `/Users/densen/Dropbox/sen_dev/BrandOS/hooks/useDocument.ts` or new `/Users/densen/Dropbox/sen_dev/BrandOS/hooks/useVersioning.ts`
    - Function: `createVersion(documentId: string, content: string, summary: string): DocumentVersion`
    - Parse current version (e.g., "v3.1.0") and increment minor (v3.2.0)
    - Create new DocumentVersion with auto-generated id (uuid or timestamp-based)
    - Author hardcoded to "Current User" for Phase 2
    - Prepend to mockVersionHistory[documentId] array
    - Update mockFiles entry with new version and lastUpdated
    - Note: This mutates mock data in-memory (no persistence for MVP)
  - [x] 6.6 Create UnsavedChangesDialog component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/UnsavedChangesDialog.tsx`
    - Props: `isOpen: boolean`, `onKeepEditing: () => void`, `onDiscard: () => void`, `hasDraft?: boolean`
    - Message: "You have unsaved changes. Discard and close?"
    - Buttons: Keep Editing (secondary), Discard Changes (destructive)
    - If hasDraft: Add note "Your draft will also be deleted"
    - Trigger when: modal close attempted with isDirty, navigation away with isDirty
  - [x] 6.7 Integrate save flow in DocumentEditor
    - Save Changes button click -> open ChangeSummaryDialog
    - ChangeSummaryDialog onSave -> createVersion, clearDraft, update sidebar, close modal
    - Cancel button click -> check isDirty, show UnsavedChangesDialog if dirty
    - Modal backdrop click -> same as Cancel
    - Escape key -> same as Cancel
  - [x] 6.8 Update RightSidebar with changelog integration
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/shell/RightSidebar.tsx`
    - Replace hardcoded MOCK_CHANGELOG with imported mockChangelog from mockData.ts
    - After save, prepend new ChangelogEntry to mockChangelog array
    - ChangelogEntry: { id, documentName, changeType: 'updated', summary, timestamp: new Date(), author: 'Current User' }
    - Add subtle pulse animation on changelog section when new entry added
    - Use Framer Motion for pulse: scale 1.02 -> 1 with spring
  - [x] 6.9 Ensure save flow tests pass
    - Run ONLY the 4-6 tests written in 6.1
    - Verify save dialog works
    - Verify version creation works
    - Verify changelog updates

**Acceptance Criteria:**
- The 4-6 tests written in 6.1 pass
- ChangeSummaryDialog validates input (min 10 chars)
- ImpactPreview shows affected apps/rulesets with status
- Saving creates new version with incremented number
- Changelog in sidebar updates after save
- Unsaved changes prompt prevents accidental data loss


### Version History

#### Task Group 7: Version History & Diff View
**Dependencies:** Task Group 6
**Estimated Time:** L (Large)

- [x] 7.0 Complete version history and diff functionality
  - [x] 7.1 Write 4-6 focused tests for version history
    - Test VersionHistory renders list of versions for document
    - Test versions are sorted newest first
    - Test clicking version expands to show read-only content
    - Test Compare button opens diff view
    - Test Restore button triggers confirmation dialog
    - Test VersionDiff shows additions in green, deletions in red
  - [x] 7.2 Create VersionHistory component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/VersionHistory.tsx`
    - Props: `documentId: string`, `onRestore?: (version: DocumentVersion) => void`
    - Fetch versions using getVersionHistory(documentId)
    - Scrollable list with staggered animation (staggerContainer/staggerItem)
    - Newest version first (sort by createdAt descending)
  - [x] 7.3 Create VersionHistoryItem component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/VersionHistoryItem.tsx`
    - Props: `version: DocumentVersion`, `isCurrent: boolean`, `onView: () => void`, `onCompare: () => void`, `onRestore: () => void`
    - Display: version number, author, formatted timestamp, summary excerpt (truncate to 80 chars)
    - Badge "Current" on most recent version
    - Actions: View (eye icon), Compare (git-compare icon), Restore (undo icon)
    - Compare and Restore hidden on current version
    - Hover state: subtle background change
  - [x] 7.4 Implement version viewing
    - Click View -> expand inline or open sub-modal with read-only content
    - Read-only MarkdownPreview of version.content
    - Header shows version number and timestamp
    - Close button to return to list
    - Consider accordion pattern for inline expansion
  - [x] 7.5 Create VersionDiff component
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/editor/VersionDiff.tsx`
    - Props: `oldVersion: DocumentVersion`, `newVersion: DocumentVersion`, `onClose: () => void`
    - Header: "Comparing v{older} to v{newer}"
    - Side-by-side layout on desktop (stacked on mobile)
    - Use simple line-by-line diff algorithm
  - [x] 7.6 Implement line diff algorithm
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/lib/diff.ts`
    - Split content by newline
    - Compare lines using simple equality or LCS algorithm
    - Return array of: { type: 'unchanged' | 'added' | 'removed', content: string, lineNumber: number }
    - Additions: green background (bg-green-100 dark:bg-green-900/30)
    - Deletions: red background (bg-red-100 dark:bg-red-900/30)
    - Unchanged: normal background
    - Use Fira Code font for diff content
  - [x] 7.7 Implement version restore flow
    - Restore button click -> show confirmation dialog
    - Confirmation: "This will create a new version based on v{X.X.X}. Continue?"
    - On confirm: Create new version with content from selected version
    - Summary auto-filled: "Restored from v{X.X.X}"
    - Allow user to edit summary before final save
    - After restore: switch to Edit tab with restored content
  - [x] 7.8 Ensure version history tests pass
    - Run ONLY the 4-6 tests written in 7.1
    - Verify list renders correctly
    - Verify diff view shows changes
    - Verify restore creates new version

**Acceptance Criteria:**
- The 4-6 tests written in 7.1 pass
- Version list displays all versions, newest first
- View shows read-only version content
- Diff view shows additions (green) and deletions (red)
- Restore creates new version with proper summary
- All animations follow spring configurations


### Integration & Polish

#### Task Group 8: Integration & Final Polish
**Dependencies:** Task Groups 1-7
**Estimated Time:** L (Large)

- [x] 8.0 Complete integration and polish
  - [x] 8.1 Write 4-6 focused tests for integration
    - Test Quick Action "Edit Tone" navigates to Intelligence and opens Tone modal
    - Test Quick Action "Edit Visual Codes" navigates to Intelligence and opens VisualCodes modal
    - Test FileCard click opens DocumentEditor with correct document
    - Test FileCard long-press shows diff preview content
    - Test end-to-end: open editor, modify content, save with summary, verify changelog update
  - [x] 8.2 Enable Quick Actions on Home screen
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/app/home/page.tsx`
    - Remove `opacity-50`, `cursor-not-allowed`, `disabled` from "Edit Tone" and "Edit Visual Codes" buttons
    - On click: Navigate to `/intelligence?open=tone` or `/intelligence?open=visual-codes`
    - Use Next.js router.push with query param
    - "Run Drift Check" remains disabled with tooltip: "Coming in Phase 5"
  - [x] 8.3 Parse query params in Intelligence page
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/app/intelligence/page.tsx`
    - Use useSearchParams hook to read `open` query param
    - useEffect: if open param matches document slug, trigger modal open with that document
    - Map slugs: 'tone' -> 'tone', 'visual-codes' -> 'visual-codes', 'values' -> 'values', etc.
    - Clear query param after modal opens (router.replace without param)
  - [x] 8.4 Enhance FileCard with editor integration
    - Ensure onClick passes full document data (id, content, etc.) to modal
    - Modal receives documentId and uses useDocument to load content
    - Verify modal opens with spring animation
    - Ensure keyboard navigation disabled when modal open
  - [x] 8.5 Implement FileCard long-press diff preview
    - File: `/Users/densen/Dropbox/sen_dev/BrandOS/components/intelligence/FileCard.tsx`
    - Replace placeholder "Diff preview coming soon" with actual diff content
    - Get current and previous version from mockVersionHistory
    - If previous version exists: show summary "+X lines / -Y lines" and first 3 changed lines
    - If no previous version: show "First version - no changes to compare"
    - Use simple line count comparison for +/- counts
    - Truncate changed lines to 50 characters with ellipsis
  - [x] 8.6 Add modal keyboard accessibility
    - Escape key closes modal (with unsaved changes check)
    - Tab traps focus within modal
    - Focus returns to trigger element (FileCard) on close
    - Ensure ModalContext disables shell keyboard nav when modal open
  - [x] 8.7 Final animation polish
    - Modal open: springs.smooth (stiffness: 280, damping: 60)
    - Tab switching: fade 150ms
    - Button press: scale(0.97) with springs.snappy
    - Diff view appear: slideUpVariants with springs.smooth
    - Changelog pulse: scale 1.02 -> 1 with springs.snappy
    - Version list: stagger animation on load
    - Respect prefers-reduced-motion
  - [x] 8.8 Responsive polish and testing
    - Test modal at breakpoints: 320px, 768px, 1024px, 1440px
    - Verify side-by-side/tabbed layout switches correctly
    - Ensure touch targets are 44x44px minimum on mobile
    - Test save flow on both mobile and desktop
    - Verify no layout overflow or broken elements
  - [x] 8.9 Ensure integration tests pass
    - Run ONLY the 4-6 tests written in 8.1
    - Verify Quick Actions work
    - Verify end-to-end flow works
    - Verify long-press preview works

**Acceptance Criteria:**
- The 4-6 tests written in 8.1 pass
- Quick Actions navigate and open correct documents
- FileCard click opens full editor modal
- Long-press shows actual diff preview
- All animations are smooth and respect reduced-motion
- Responsive layouts work at all breakpoints


### Testing

#### Task Group 9: Test Review & Gap Analysis
**Dependencies:** Task Groups 1-8
**Estimated Time:** M (Medium)

- [x] 9.0 Review existing tests and fill critical gaps only
  - [x] 9.1 Review tests from Task Groups 1-8
    - Review the 4-6 tests from Task Group 1 (data models)
    - Review the 4-6 tests from Task Group 2 (state management)
    - Review the 4-6 tests from Task Group 3 (markdown editor)
    - Review the 4-6 tests from Task Group 4 (markdown preview)
    - Review the 4-6 tests from Task Group 5 (document editor)
    - Review the 4-6 tests from Task Group 6 (save flow)
    - Review the 4-6 tests from Task Group 7 (version history)
    - Review the 4-6 tests from Task Group 8 (integration)
    - Total existing tests: approximately 32-48 tests
  - [x] 9.2 Analyze test coverage gaps for THIS feature only
    - Identify critical user workflows that lack test coverage
    - Focus ONLY on gaps related to Brand Intelligence + Versioning
    - Do NOT assess entire application test coverage
    - Prioritize end-to-end workflows over unit test gaps
    - Key workflows to verify coverage:
      - Full edit flow: Open document -> Edit -> Save with summary -> Close
      - Draft recovery: Close without saving -> Reopen -> Restore draft
      - Version comparison: View history -> Compare versions -> Verify diff
      - Version restore: Select old version -> Restore -> Verify new version created
      - Quick action flow: Click Quick Action -> Navigate -> Open correct modal
  - [x] 9.3 Write up to 10 additional strategic tests maximum
    - Add maximum of 10 new tests to fill identified critical gaps
    - Focus on integration points and end-to-end workflows
    - Example: Full user journey from Home Quick Action through save
    - Example: Draft auto-save and recovery across browser refresh simulation
    - Example: Version restore with subsequent edit and save
    - Example: Impact preview accuracy for documents affecting multiple apps
    - Do NOT write comprehensive coverage for all edge cases
  - [x] 9.4 Run feature-specific tests only
    - Run ONLY tests related to Brand Intelligence + Versioning feature
    - Expected total: approximately 42-58 tests maximum
    - Do NOT run unrelated application tests (Phase 1 tests run separately)
    - Verify all critical workflows pass

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 42-58 tests total)
- Critical user workflows for this feature are covered
- No more than 10 additional tests added when filling gaps
- Testing focused exclusively on this spec's feature requirements


## Execution Order

Recommended implementation sequence:

1. **Task Group 1: Data Models & Mock Data** - Must complete first (foundation for all components)
2. **Task Group 2: Document Context & State** - Depends on data models
3. **Task Group 3: Markdown Editor** - Can start after Task Group 2
4. **Task Group 4: Markdown Preview** - Can run parallel with Task Group 3
5. **Task Group 5: Document Editor Container** - Depends on Task Groups 3 & 4
6. **Task Group 6: Save Flow & Version System** - Depends on Task Group 5
7. **Task Group 7: Version History & Diff** - Depends on Task Group 6
8. **Task Group 8: Integration & Polish** - Depends on all previous groups
9. **Task Group 9: Test Review** - After all implementation complete


## File Structure Summary

```
/Users/densen/Dropbox/sen_dev/BrandOS/
├── app/
│   ├── home/page.tsx                 # Enable Quick Actions (modify)
│   └── intelligence/page.tsx         # Add query param handling (modify)
├── components/
│   ├── editor/
│   │   ├── MarkdownEditor.tsx        # New: Textarea with shortcuts
│   │   ├── MarkdownPreview.tsx       # New: Rendered markdown
│   │   ├── DocumentEditor.tsx        # New: Container with tabs
│   │   ├── VersionHistory.tsx        # New: Version list
│   │   ├── VersionHistoryItem.tsx    # New: Single version row
│   │   ├── VersionDiff.tsx           # New: Side-by-side diff
│   │   ├── ChangeSummaryDialog.tsx   # New: Save dialog
│   │   ├── ImpactPreview.tsx         # New: Affected items list
│   │   └── UnsavedChangesDialog.tsx  # New: Discard confirmation
│   ├── intelligence/
│   │   └── FileCard.tsx              # Enhance long-press preview (modify)
│   ├── modal/
│   │   └── ModalContent.tsx          # Integrate DocumentEditor (modify)
│   └── shell/
│       └── RightSidebar.tsx          # Connect to mockChangelog (modify)
├── contexts/
│   └── DocumentContext.tsx           # New: Document state management
├── hooks/
│   ├── useDocument.ts                # New: Document operations hook
│   └── useVersioning.ts              # New: Version creation hook (optional)
├── lib/
│   ├── mockData.ts                   # Extend with content & versions (modify)
│   └── diff.ts                       # New: Line diff algorithm
├── types/
│   └── index.ts                      # Add new interfaces (modify)
└── tests/
    ├── editor/                       # New: Editor component tests
    ├── versioning/                   # New: Version system tests
    └── integration/                  # New: End-to-end workflow tests
```


## Technical Reference

### New Type Definitions

```typescript
// types/index.ts additions

interface BrandDocument extends FileItem {
  content: string;
  slug: string;
}

interface DocumentVersion {
  id: string;
  documentId: string;
  versionNumber: string;  // e.g., "v3.2.0"
  content: string;
  changeSummary: string;
  author: string;
  createdAt: Date;
}

interface ImpactedItem {
  type: 'app' | 'ruleset';
  id: string;
  name: string;
  status: AppStatus | RulesetStatus;
}

interface DraftMetadata {
  documentId: string;
  lastSaved: Date;
  hasChanges: boolean;
}
```

### LocalStorage Keys

| Key Pattern | Purpose | Value Type |
|-------------|---------|------------|
| `brandos-draft-{documentId}` | Draft content | string (markdown) |
| `brandos-draft-meta-{documentId}` | Draft metadata | `{ lastSaved: string, hasChanges: boolean }` |

### Version Number Format

- Pattern: `v{major}.{minor}.{patch}`
- On save: Increment minor version (v3.1.0 -> v3.2.0)
- On restore: Create new version with current minor+1
- Initial versions start at v1.0.0

### Spring Configurations (from Phase 1)

```typescript
// lib/motion.ts
export const springs = {
  snappy: { stiffness: 400, damping: 30 },   // buttons, preview cards
  smooth: { stiffness: 280, damping: 60 },   // modals, diff views
  gentle: { stiffness: 120, damping: 14 },   // page transitions
};
```

### Key Dependencies (additions to Phase 1)

- react-markdown (markdown rendering)
- remark-gfm (GitHub Flavored Markdown support)


## Out of Scope (per spec.md)

- Real backend API integration (use mock data and localStorage)
- Real-time collaborative editing or conflict resolution
- User authentication and multi-user permissions
- Document creation or deletion (5 canonical docs are pre-seeded)
- Translation Layer compilation (Phase 3)
- Full Impact Graph visualization (Phase 3)
- Drift detection logic (Phase 5)
- Rich text editing features beyond basic markdown
- File attachments or image uploads within documents
- Branching or merging of document versions (linear history only)
