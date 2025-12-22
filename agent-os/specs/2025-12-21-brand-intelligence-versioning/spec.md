# Specification: Brand Intelligence + Versioning

## Goal
Implement the Brand Intelligence document management system with full versioning capabilities (Phase 2), enabling CRUD operations on canonical brand documents, version history tracking with required change summaries, and basic impact preview before saves.

## User Stories
- As a brand manager, I want to edit brand documents in a markdown editor with live preview so that I can see my changes in real-time before saving.
- As a team member, I want to view version history and compare changes so that I can understand how brand guidelines evolved and restore previous versions if needed.

## Specific Requirements

**Document Editor System**
- Replace `ModalPlaceholder` in intelligence page with full `DocumentEditor` component
- Three tabs: Edit (markdown textarea), Preview (rendered markdown), History (version list)
- Desktop: side-by-side editor/preview (50/50 split) in Edit tab
- Mobile: single pane with Edit/Preview toggle tabs
- Header shows document filename and current version badge (e.g., "Tone.md v3.1.0")
- Footer has Cancel and Save Changes buttons; Save disabled until content modified

**Markdown Editor Component**
- Textarea with monospace font (Fira Code) and line numbers
- Basic syntax highlighting in the textarea is not required; focus on clean editing experience
- Minimum height 300px, auto-resize to content with max-height 60vh
- Autosave drafts to localStorage every 30 seconds with key pattern `brandos-draft-{documentId}`
- On modal open, check for existing draft and prompt: "Restore unsaved draft from [timestamp]?"
- Clear draft from localStorage on successful save

**Markdown Preview Component**
- Live-rendered markdown using a lightweight parser (react-markdown or similar)
- Support headings, lists, bold, italic, links, and code blocks
- Style preview to match application typography (Inter) with proper heading hierarchy
- Scrollable container synced conceptually with editor (not pixel-perfect sync required)

**Version Control System**
- Every save creates a new version with auto-incremented version number (v3.1.0 -> v3.2.0)
- Store: documentId, versionNumber, content, changeSummary, author, createdAt
- Version history stored in mockVersionHistory record keyed by documentId
- On restore, create new version with summary "Restored from v{X.X.X}" rather than overwriting history
- Author hardcoded to "Current User" for Phase 2 (no auth integration)

**Change Summary Dialog**
- Opens when user clicks Save Changes button
- Required textarea: "Describe what changed and why" with minimum 10 characters
- Impact preview section showing affected apps and rulesets based on document dependencies
- Warning badge if change affects 2+ apps (e.g., "This change affects 3 apps")
- Buttons: Cancel (returns to editor), Save & Update (creates version, closes modal)
- Use shadcn AlertDialog as base component with custom content

**Impact Preview Panel**
- Displayed within ChangeSummaryDialog before save
- Query mockApps to find apps where `dependencies` array includes the document filename
- Query mockRulesets to find rulesets where `sourceDocuments` includes the document filename
- Show each affected item with name and current status badge
- Status options: synced, needs-review, compiling, stale, error

**Unsaved Changes Confirmation**
- Trigger when user attempts to close modal or navigate away with dirty state
- Message: "You have unsaved changes. Discard and close?"
- Buttons: Keep Editing, Discard Changes
- Also check for localStorage draft and offer to clear it on discard

**Version History Tab**
- Scrollable list of all versions for the document, newest first
- Each entry shows: version number, author, timestamp (formatted), change summary excerpt
- Click version to view read-only content in a modal or inline panel
- Compare button opens diff view between selected version and current
- Restore button triggers confirmation, then creates new version from selected content

**Version Diff View**
- Side-by-side comparison on desktop (stacked on mobile)
- Line-by-line diff with additions highlighted green, deletions red
- Header: "Comparing v{older} to v{newer}"
- Use simple line diff algorithm (split by newline, compare line by line)
- Monospace font (Fira Code) for diff content

**Quick Actions Enablement**
- Enable "Edit Tone" and "Edit Visual Codes" buttons on Home page
- Remove `opacity-50`, `cursor-not-allowed`, and `disabled` attribute
- On click: navigate to `/intelligence` screen, then auto-open modal for target document
- Use URL query param: `/intelligence?open=tone` or `/intelligence?open=visual-codes`
- Parse query param in intelligence page useEffect to trigger modal open
- "Run Drift Check" remains disabled with tooltip "Coming in Phase 5"

**FileCard Long-Press Enhancement**
- Currently shows placeholder "Diff preview coming soon"
- Replace with actual diff content: compare current version to previous version
- Show summary: "+X lines / -Y lines" and first 3 changed lines preview
- If no previous version exists, show "First version - no changes to compare"

**RightSidebar Integration**
- Replace hardcoded MOCK_CHANGELOG with imported mockChangelog from mockData.ts
- After successful document save, prepend new ChangelogEntry to mockChangelog array
- Use React Context or prop drilling to update sidebar state from modal save
- Add subtle pulse animation on changelog section when new entry added

## Visual Design
No visual assets provided. Design follows existing Phase 1 patterns:

**Glass Styling**
- Modal uses existing `glass-light` class with `backdrop-filter: blur(16px)`
- Cards and panels use `glass-primary` for consistency
- Maintain semi-transparent backgrounds with border-border/50 borders

**Spring Animations**
- Modal open/close: springs.smooth (stiffness: 280, damping: 60)
- Tab switching: fade transition 150ms
- Button press: scale(0.97) with springs.snappy
- Diff view appear: slideUpVariants with springs.smooth

**Typography**
- Editor: Fira Code (monospace), 14px
- Preview: Inter (sans-serif), standard body sizes
- Version badges: 10px monospace, outline variant

## Existing Code to Leverage

**ModalEditor and ModalContent (components/modal/)**
- Provides complete modal shell with frosted glass backdrop and spring animations
- ModalContent offers Header/Body/Footer structure to build upon
- ModalHeader already handles title, description, and close button
- Replace ModalPlaceholder with DocumentEditor component

**FileCard Component (components/intelligence/FileCard.tsx)**
- Already has click handler triggering modal open via onClick prop
- Long-press detection implemented with 300ms timeout
- Extend showQuickPreview overlay to render actual diff content
- cardHoverVariants and cardTransition can be reused

**useModal Hook (hooks/useModal.ts)**
- Provides isOpen, open, close, toggle, openWithType, contentType state
- triggerRef for focus restoration on close
- Extend to support passing document data when opening

**Mock Data Structure (lib/mockData.ts)**
- mockFiles array has 5 canonical documents with id, filename, version, lastUpdated
- mockApps includes dependencies array for impact detection
- mockRulesets includes sourceDocuments array for impact detection
- Extend with mockDocumentContent and mockVersionHistory records

**Motion Configs (lib/motion.ts)**
- springs.smooth for modal transitions
- fadeVariants, slideUpVariants for content transitions
- staggerContainer/staggerItem for list animations in version history

## Out of Scope
- Real backend API integration (use mock data and localStorage for Phase 2)
- Real-time collaborative editing or conflict resolution
- User authentication and multi-user permissions
- Document creation or deletion (5 canonical docs are pre-seeded)
- Translation Layer compilation (deferred to Phase 3)
- Full Impact Graph visualization (deferred to Phase 3)
- Drift detection logic (deferred to Phase 5)
- Rich text editing features beyond basic markdown
- File attachments or image uploads within documents
- Branching or merging of document versions (linear history only)
