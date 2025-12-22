# Raw Idea: Brand Intelligence + Versioning

**Date:** 2025-12-21
**Phase:** 2 of 5
**Dependencies:** Phase 1 (OS Shell + Navigation)

## Overview

Phase 2 of BrandOS focuses on implementing the Brand Intelligence document management system with full versioning capabilities. This builds on the Phase 1 OS Shell foundation.

## Core Features

### 1. Document CRUD Operations
- Create, read, update, delete brand documents
- 5 canonical documents: Values.md, Narrative.md, Tone.md, VisualCodes.md, Governance.md
- Rich text/markdown editing in modal editor

### 2. Version History System
- Every save creates a new version
- Required change summary on save (what changed & why)
- Version comparison/diff view
- Restore previous versions

### 3. Modal Editor Functionality
- Enable the modal editor shell from Phase 1
- Markdown editor with live preview
- Autosave drafts
- Confirm before closing with unsaved changes

### 4. Quick Actions Enablement
- "Edit Tone" → opens Tone.md in modal editor
- "Edit Visual Codes" → opens VisualCodes.md in modal editor
- "Run Drift Check" → placeholder for Phase 5

### 5. Impact Preview (Basic)
- Before saving, show which apps/rulesets will be affected
- List dependent Translation Layer modules
- Warning if change affects many downstream items

## Technical Context

- Uses existing ShellLayout, NavigationContext, ModalContext from Phase 1
- FileCard click should open ModalEditor with document content
- Mock data initially, prepare for API integration
- Extends mockData.ts with document content

## UI Integration

- Screen 2 (Brand Intelligence) FileCards become clickable
- Home screen Quick Actions become enabled
- RightSidebar shows changelog updates after saves

## Success Criteria

- Edit any of 5 brand documents via modal
- Save creates version with required summary
- View version history and diffs
- Impact preview shows affected apps before save
- All changes traceable (who, what, when, why)

## Non-Goals for Phase 2

- Full Translation Layer compilation (Phase 3)
- Complete Impact Graph visualization (Phase 3)
- App integration (Phase 4)
- Drift detection logic (Phase 5)
- Real database persistence (mock data acceptable for Phase 2)

## Dependencies

**Required from Phase 1:**
- ShellLayout component
- NavigationContext with swipe/keyboard navigation
- ModalContext for modal management
- FileCard components
- RightSidebar component

**Prepares for Phase 3:**
- Document structure that Translation Layer can consume
- Impact metadata that Impact Graph can visualize
- Version history that enables change tracking
