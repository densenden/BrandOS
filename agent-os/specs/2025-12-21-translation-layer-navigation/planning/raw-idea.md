# Translation Layer Navigation - Raw Idea

**Date:** 2025-12-21
**Phase:** Phase 3 - Translation Layer + Impact Graph Navigation
**Context:** BrandOS Platform

## Overview

Phase 3 focuses on enhancing navigation within the Translation Layer and Impact Graph. The core Translation Layer components are already built (ImpactGraph, RulesetDetailModal, AppSyncStatus). This spec adds the navigation "connective tissue" between screens.

## Core Features

### 1. Apps Page Hash Navigation
- Handle `/apps#app-id` URL pattern
- Scroll to and highlight the target app card
- Pulse animation when navigated from Impact Graph

### 2. Document Editor Source Context
- Show "Opened from Impact Graph" indicator when navigating from Translation Layer
- Quick "Back to Impact Graph" button in editor header
- Remember source context in session

### 3. Impact Graph Highlight on Return
- When returning from document edit, highlight the edited document node
- Show "Just edited" badge temporarily
- Animate connection lines from that document

### 4. Breadcrumb Trail
- Optional: Show navigation trail: Translation > Impact Graph > Tone.md
- Allow quick jumps back to previous context

### 5. Keyboard Navigation Enhancement
- Arrow keys to navigate between Impact Graph nodes
- Enter to open selected node
- Escape to deselect

## Technical Context

- Uses existing ImpactGraph, RulesetDetailModal, AppSyncStatus components
- Extends Navigation context with source tracking
- Uses URL search params for context passing
- Session storage for navigation history

## UI Integration

- TopBar shows current context breadcrumb when deep in navigation
- Back button appears when navigated from another screen
- Smooth scroll and highlight animations

## Success Criteria

- Click document in Impact Graph → edit → return → see highlight
- Click app in Impact Graph → scroll to app card with highlight
- Keyboard navigate entire Impact Graph
- Always know where you are and how to get back

## Dependencies

- Existing Translation Layer components (ImpactGraph, RulesetDetailModal, AppSyncStatus)
- Navigation context system
- Document editor infrastructure

## Scope

This spec focuses purely on the navigation enhancements that connect existing Translation Layer components. It does not include new Translation Layer features or new apps.
