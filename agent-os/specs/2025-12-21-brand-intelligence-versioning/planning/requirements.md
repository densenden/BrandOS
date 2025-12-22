# Spec Requirements: Brand Intelligence + Versioning

## Initial Description

Phase 2 of BrandOS focuses on implementing the Brand Intelligence document management system with full versioning capabilities. This builds on the Phase 1 OS Shell foundation.

Core features include:
- Document CRUD for 5 canonical documents (Values.md, Narrative.md, Tone.md, VisualCodes.md, Governance.md)
- Version history with required change summaries
- Modal editor with markdown editing and live preview
- Quick Actions enablement from Home screen
- Basic impact preview before save
- Version comparison/diff view and restore functionality

## Requirements Discussion

### Context Analysis

Based on analysis of existing Phase 1 implementation:

**Existing Infrastructure (from Phase 1):**
- `ModalEditor` component with frosted glass backdrop and spring animations
- `ModalContent` with Header/Body/Footer structure and `ModalPlaceholder` for future content
- `useModal` hook for modal state management (open/close, content types, focus restoration)
- `ModalContext` for global modal tracking (disables keyboard nav when modal open)
- `FileCard` component with click-to-open and long-press preview placeholders
- `NavigationContext` for screen navigation
- `RightSidebar` with changelog and impact widget placeholders
- Mock data structure in `lib/mockData.ts` with FileItem, ChangelogEntry types

**Current State of Components:**
- FileCard onClick already triggers modal open in `/app/intelligence/page.tsx`
- Modal opens but shows placeholder content: "Document editor coming in Phase 2"
- Quick Actions on Home page are disabled with opacity-50 and cursor-not-allowed
- Long-press on FileCard shows "Diff preview coming soon" placeholder
- RightSidebar uses hardcoded MOCK_CHANGELOG, not connected to mockData.ts

### Existing Code to Reference

**Similar Features Identified:**
- Feature: Modal Editor Shell - Path: `components/modal/ModalEditor.tsx`
- Feature: Modal Content Structure - Path: `components/modal/ModalContent.tsx`
- Feature: Modal Hook - Path: `hooks/useModal.ts`
- Feature: File Cards - Path: `components/intelligence/FileCard.tsx`
- Feature: Intelligence Page - Path: `app/intelligence/page.tsx`
- Feature: Home Quick Actions - Path: `app/home/page.tsx`
- Feature: Right Sidebar - Path: `components/shell/RightSidebar.tsx`
- Feature: Mock Data - Path: `lib/mockData.ts`
- Feature: Type Definitions - Path: `types/index.ts`
- Feature: Motion Config - Path: `lib/motion.ts`

### Follow-up Questions

No follow-up questions required - comprehensive context available from Phase 1 spec and existing implementation.

## Visual Assets

### Files Provided:
No visual assets provided.

### Visual Insights:
Design follows existing Phase 1 patterns:
- Frosted glass modals with blur(16px) backdrop
- Spring animations (stiffness: 280, damping: 60)
- Glass-primary styling for cards
- Badge component for version indicators
- Consistent typography and spacing from shadcn/ui

## Requirements Summary

### Functional Requirements

#### Document Management (CRUD)
- **Read**: Load document content from mock data when FileCard clicked
- **Update**: Edit document content in modal editor, save creates new version
- **Create**: Not required for Phase 2 (5 canonical docs are pre-seeded)
- **Delete**: Not required for Phase 2 (canonical docs cannot be deleted)

#### Modal Editor Functionality
- Replace `ModalPlaceholder` with actual markdown editor
- Two-pane layout: markdown textarea (left) + live preview (right)
- Support basic markdown syntax highlighting in preview
- Autosave drafts to localStorage every 30 seconds
- Confirm dialog when closing with unsaved changes
- Show document filename and current version in header

#### Version Control System
- Every save creates a new version (version number increments)
- **Change summary required**: Save button disabled until summary entered
- Change summary modal/dialog before final save
- Store who made the change (author) and when (timestamp)
- Increment version following semver-like pattern (v2.3.0 -> v2.4.0 for content changes)

#### Version History View
- Accessible from modal editor (button/tab in header)
- List all versions with: version number, author, timestamp, summary
- Click version to view content at that point in time
- Diff view comparing selected version to current (or another version)
- Restore button to revert to selected version (creates new version)

#### Quick Actions Enablement
- Enable "Edit Tone" button: navigates to Intelligence screen, opens Tone.md modal
- Enable "Edit Visual Codes" button: navigates to Intelligence screen, opens VisualCodes.md modal
- "Run Drift Check" remains disabled (placeholder for Phase 5)
- Remove opacity-50 and cursor-not-allowed from enabled buttons

#### Impact Preview (Basic)
- Before saving, show panel/modal listing affected apps and rulesets
- Use dependency data from mockApps (apps that list document in dependencies)
- Show warning if change affects 2+ apps
- Allow user to proceed or cancel
- Badge showing count of affected items

#### Sidebar Integration
- After save, add new entry to changelog in RightSidebar
- Update RightSidebar to use mockChangelog from mockData.ts (currently uses hardcoded data)
- Show "Impacted Apps" with current sync status after changes

### Technical Requirements

#### Data Models (Mock Data Extensions)

```typescript
// Extend FileItem with content
interface BrandDocument extends FileItem {
  content: string;  // Markdown content
  slug: string;     // URL-friendly identifier (tone, visual-codes, etc.)
}

// New: Document version
interface DocumentVersion {
  id: string;
  documentId: string;
  versionNumber: string;  // e.g., "v2.4.0"
  content: string;
  changeSummary: string;
  author: string;
  createdAt: Date;
}

// Extend for impact tracking
interface ImpactedItem {
  type: 'app' | 'ruleset';
  id: string;
  name: string;
  status: AppStatus | RulesetStatus;
}
```

#### Mock Data Structure

Extend `lib/mockData.ts` with:
- `mockDocumentContent: Record<string, string>` - Markdown content for each document
- `mockVersionHistory: Record<string, DocumentVersion[]>` - Version history per document
- Sample content for each of the 5 canonical documents

#### State Management Approach
- Use React useState for modal editor local state (content, isDirty, etc.)
- Use React Context for document state if needed across components
- Store draft content in localStorage with key pattern: `brandos-draft-{documentId}`
- No Zustand required for Phase 2 (keep state simple)

#### Local Storage Strategy
- **Drafts**: `brandos-draft-{documentId}` - Current unsaved content
- **Draft metadata**: `brandos-draft-meta-{documentId}` - { lastSaved: Date, hasChanges: boolean }
- Clear draft on successful save
- Check for existing draft on modal open, prompt to restore

### UI/UX Requirements

#### Modal Editor Layout
```
+------------------------------------------+
|  [x] Tone.md                    v3.1.0   |  <- Header with close, filename, version
+------------------------------------------+
|  [Edit] [Preview] [History]              |  <- Tab bar
+------------------------------------------+
|  +----------------+ +------------------+ |
|  | # Markdown     | | Rendered Preview | |  <- Two-pane editor (desktop)
|  | content here   | | content here     | |
|  |                | |                  | |
|  +----------------+ +------------------+ |
+------------------------------------------+
|              [Cancel] [Save Changes]     |  <- Footer actions
+------------------------------------------+
```

- Desktop: Side-by-side editor/preview (50/50 split)
- Mobile: Tabbed Edit/Preview views (one visible at a time)
- Tab bar with: Edit, Preview, History
- History tab shows version list with diff capability

#### Version History UI
```
+------------------------------------------+
|  Version History                         |
+------------------------------------------+
|  v3.1.0  Sarah Chen  Today 9:15 AM       |  <- Current
|  "Added guidelines for social media..."  |
|  [View] [Restore]                        |
+------------------------------------------+
|  v3.0.0  Michael Park  Dec 15            |
|  "Refined core voice principles"         |
|  [View] [Compare with Current]           |
+------------------------------------------+
```

- Scrollable list of versions
- Each entry: version, author, timestamp, summary
- Actions: View (read-only), Restore, Compare

#### Diff View Design
- Side-by-side comparison (desktop) or stacked (mobile)
- Line-by-line diff with additions (green), deletions (red)
- Use monospace font (Fira Code) for diff view
- Header showing: "Comparing v3.0.0 to v3.1.0"

#### Impact Preview Modal/Panel
```
+------------------------------------------+
|  Save Changes to Tone.md                 |
+------------------------------------------+
|  Change Summary (required):              |
|  +------------------------------------+  |
|  | [Enter description of changes...] |  |
|  +------------------------------------+  |
+------------------------------------------+
|  This change will affect:                |
|  - Ask Brand (synced)                    |
|  - Brand Writing (synced)                |
|  - Prompt Library Specs (stale)          |
+------------------------------------------+
|              [Cancel] [Save & Update]    |
+------------------------------------------+
```

#### Confirmation Dialogs
- **Unsaved changes**: "You have unsaved changes. Discard and close?"
- **Restore version**: "This will create a new version based on v2.0.0. Continue?"
- Use shadcn AlertDialog component

#### Loading States
- Skeleton loader while loading document content
- Spinner on Save button while saving
- Optimistic updates for better UX

#### Error States
- Toast notification for save failures
- Inline validation for empty change summary
- Error boundary for markdown parser failures

### Integration Points

#### FileCard -> Modal Editor
Current: `FileCard` onClick calls `openFileModal(file)` in intelligence/page.tsx
Required:
- Pass document content and version history to modal
- Modal loads content from mock data based on file.id

#### Quick Actions -> Document Modal
Current: Buttons disabled in home/page.tsx
Required:
- On click, navigate to /intelligence screen
- Then auto-open modal for specified document
- Use URL params or context to trigger: `/intelligence?open=tone`

#### Sidebar Changelog Updates
Current: RightSidebar uses hardcoded MOCK_CHANGELOG
Required:
- Connect to shared mockChangelog from mockData.ts
- After save, prepend new entry to changelog
- Use React Context or lift state to update sidebar

#### Impact Widget Sync
Current: Shows static MOCK_AFFECTED_APPS
Required:
- After document save, update affected app statuses
- Show which apps need recompilation
- Badge pulse animation on status change

### Constraints & Assumptions

#### Technical Constraints
- No backend API (all data in mock/localStorage for Phase 2)
- No real-time sync (static mock data)
- No authentication (assume single user for Phase 2)
- Must work with existing navigation (swipe, keyboard, dock)

#### Design Constraints
- Extend existing Phase 1 UI patterns (glass effects, spring animations)
- Use existing design tokens from globals.css
- Follow shadcn/ui New York style
- Support light and dark themes
- Responsive: mobile-first, enhanced for desktop

#### Assumptions
- 5 canonical documents are pre-seeded (no creation UI needed)
- Version numbers follow semantic pattern but can be simplified
- "Author" can be hardcoded to current user for Phase 2
- Diff algorithm can be basic (line-by-line) for initial implementation

#### Performance Requirements
- Modal open animation < 300ms
- Autosave should not block UI
- Diff calculation for reasonable document sizes (< 10KB)

### Component Breakdown

New components to create:
1. `components/editor/MarkdownEditor.tsx` - Textarea with markdown support
2. `components/editor/MarkdownPreview.tsx` - Rendered markdown display
3. `components/editor/DocumentEditor.tsx` - Container with tabs (Edit/Preview/History)
4. `components/editor/VersionHistory.tsx` - Version list with actions
5. `components/editor/VersionDiff.tsx` - Side-by-side diff view
6. `components/editor/ChangeSummaryDialog.tsx` - Required summary input before save
7. `components/editor/ImpactPreview.tsx` - Shows affected apps/rulesets
8. `components/editor/UnsavedChangesDialog.tsx` - Confirmation for closing with changes

Modifications to existing:
1. `app/intelligence/page.tsx` - Connect to full document data
2. `app/home/page.tsx` - Enable Quick Actions, add navigation + modal trigger
3. `components/shell/RightSidebar.tsx` - Connect to mockData changelog
4. `lib/mockData.ts` - Add document content and version history
5. `types/index.ts` - Add new types (DocumentVersion, BrandDocument, etc.)

### Out of Scope (Deferred to Future Phases)

- Real database persistence (Phase 2 uses mock data)
- Translation Layer compilation (Phase 3)
- Full Impact Graph visualization (Phase 3)
- App-level integration with edited documents (Phase 4)
- Real-time collaborative editing
- User authentication and permissions
- Branching/merging of document versions
- Comments/annotations on versions
- Export/import of documents
