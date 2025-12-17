# Spec Requirements: OS Shell + Screen Layouts

## Initial Description

Build the OS Shell and screen layout system for BrandOS - Phase 1 of the product roadmap. This includes:
- Horizontal screen navigation with swipe and keyboard controls
- App homescreen grid layout
- File layer UI for Brand Intelligence documents
- Modal editor shell with frosted glass design
- Global navigation bar with sync status

The system should follow OS metaphors (like iOS/macOS) with minimal design: Inter font, black/white palette, frosted glass iOS26 feel, and Studio Sen accents. Microanimations throughout while keeping UI simple.

## Requirements Discussion

### First Round Questions

**Q1:** Adjacent screen indicator - Should adjacent screens be visible as a peek-through effect, or use a minimal indicator (dots, edge shadow)?
**Answer:** Small indicator to hint at adjacent content (not full peek-through)

**Q2:** Sidebar behavior - When toggled, should the sidebar overlay content or push content left?
**Answer:** Push content left when toggled (not overlay)

**Q3:** Mobile navigation - How should horizontal swiping work on mobile? Preserve the horizontal swipe or use a different mobile navigation pattern?
**Answer:** Preserve horizontal swiping on mobile too, with overview accessible through dock

**Q4:** Keyboard navigation - What keyboard shortcuts should be supported? (Proposed: Left/Right arrows for screens, Escape for modal close, numeric keys for direct screen jumping)
**Answer:** Left/Right arrows + Escape for modals. No numeric keys for direct jumping.

**Q5:** Screen transitions - What should the transition effect be when navigating between screens?
**Answer:** Inactive screens slide smoothly below, active card/screen pops slightly forward (layered depth effect)

**Q6:** App modals - Should app modals be full-screen takeovers or contained dialogs with easy dismissal?
**Answer:** Centered modals (~800px max), easy to leave (not full-screen takeovers)

**Q7:** App grid specifications - Confirm grid layout: 4 columns desktop / 3 tablet / 2 mobile, with 80x80px icons and 16px gaps?
**Answer:** Confirmed - 4 columns desktop / 3 tablet / 2 mobile, 80x80px icons, 16px gaps

**Q8:** V1 scope exclusions - Are there any screens or features that should be explicitly excluded from V1?
**Answer:** Include ALL screens systematically, no exclusions

### Existing Code to Reference

No similar existing features identified for reference. This is a new BrandOS project.

### Follow-up Questions

No follow-up questions needed - all answers are clear and comprehensive.

## Visual Assets

### Files Provided:
No visual assets provided.

### Visual Insights:
N/A - No visuals to analyze.

## Requirements Summary

### Functional Requirements

**Navigation System:**
- Horizontal screen navigation with swipe gestures (touch devices) and keyboard arrows (desktop)
- Small indicators to hint at adjacent content (not full peek-through)
- Layered depth transitions: inactive screens slide below, active screen pops forward
- Consistent horizontal swiping preserved on mobile
- Overview accessible through dock on mobile

**Sidebar Behavior:**
- Sidebar pushes content left when toggled (not overlay)
- Content area shrinks to accommodate sidebar width

**Keyboard Controls:**
- Left/Right arrow keys for screen navigation
- Escape key to close modals
- No numeric keys for direct screen jumping

**Modal System:**
- Centered modals with max-width of ~800px
- Easy dismissal (not full-screen takeovers)
- Frosted glass backdrop effect per project constraints

**App Homescreen Grid:**
- Desktop: 4 columns
- Tablet: 3 columns
- Mobile: 2 columns
- Icon size: 80x80px
- Gap between items: 16px
- Long-press preview functionality

**Global Navigation Bar:**
- Persistent top bar
- Current "space" title display
- Sync status indicator
- Dock icons

### Reusability Opportunities

- New project - no existing code to reuse
- Design tokens and base colors to import from existing SenDev assets at `/Users/densen/Dropbox/sen_dev/sen_dev/`

### Scope Boundaries

**In Scope:**
- Horizontal Screen Navigation with swipe and keyboard support
- App Homescreen Grid with responsive columns
- File Layer UI for Brand Intelligence documents
- Modal Editor Shell with frosted glass design
- Global Navigation Bar with sync status
- All screens systematically included (no exclusions)
- Microanimations for transitions and interactions
- Mobile-responsive design with preserved horizontal swiping

**Out of Scope:**
- Full MDM-grade permissioning (per V1 non-goals)
- Multi-tenant customer onboarding (per V1 non-goals)
- Complex icon system (placeholder icons acceptable per V1 non-goals)

### Technical Considerations

**Design System:**
- Inter font family
- Black/white palette with Studio Sen accents
- Frosted glass iOS26 aesthetic
- Minimal, clean design approach

**Animation Requirements:**
- Smooth slide transitions for screen navigation
- Layered depth effect (z-axis movement) for active/inactive screens
- Microanimations throughout while keeping UI simple

**Responsive Breakpoints:**
- Desktop: 4-column grid
- Tablet: 3-column grid
- Mobile: 2-column grid, horizontal swipe preserved

**Navigation Patterns:**
- Touch: Swipe gestures for screen navigation
- Desktop: Arrow keys + mouse/trackpad
- Mobile dock for overview access

**Modal Specifications:**
- Max-width: ~800px
- Centered positioning
- Easy dismissal (click outside, Escape key)
- Frosted glass backdrop
