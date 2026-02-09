# Task Breakdown: PDF Export App

## Overview
Total Tasks: 30
Total Task Groups: 6

## Task List

### Setup & Structure

#### Task Group 1: Dependencies, Folder Structure, Types
**Dependencies:** None

- [x] 1.0 Complete setup and project structure
  - [x] 1.1 Install required dependencies
    - Install @react-pdf/renderer (^3.4.0)
    - Install react-dropzone (^14.2.3)
    - Verify package.json updated correctly
  - [x] 1.2 Create folder structure for PDF Export app
    - Create app/apps/pdf-export/ directory
    - Create app/apps/pdf-export/components/ subdirectory
    - Create app/apps/pdf-export/lib/ subdirectory
    - Create app/apps/pdf-export/hooks/ subdirectory
  - [x] 1.3 Define TypeScript interfaces and types
    - Create types for PDFBrandConfig interface
    - Create types for PDFExportSession interface
    - Create types for PDFExportSettings interface
    - Place in app/apps/pdf-export/lib/types.ts
  - [x] 1.4 Add PDF Export to homescreen app grid
    - Update lib/mockData.ts with PDF Export app entry
    - Set route to /apps/pdf-export
    - Set icon to FileDown
    - Add dependencies array: ["VisualCodes.md"]
  - [x] 1.5 Verify setup is complete
    - Confirm all dependencies install without errors
    - Confirm folder structure matches spec
    - Confirm types compile without TypeScript errors

**Acceptance Criteria:**
- Dependencies installed and resolve correctly
- Folder structure matches spec.md component structure
- TypeScript interfaces defined and exported
- PDF Export appears in homescreen app grid

---

### Core PDF Generation

#### Task Group 2: PDF Document Components
**Dependencies:** Task Group 1

- [ ] 2.0 Complete core PDF document components
  - [ ] 2.1 Write 4-6 focused tests for PDF document generation
    - Test PDFDocument renders with basic content
    - Test PDFHeader renders logo and branding
    - Test PDFFooter renders page numbers
    - Test PDF respects brand config (colors, fonts)
    - Test page size configuration (A4/Letter)
  - [ ] 2.2 Create pdfFonts.ts for font registration
    - Register Inter font family (regular, bold, italic)
    - Follow @react-pdf font registration pattern
    - Handle font loading errors gracefully
  - [ ] 2.3 Create pdfStyles.ts with brand-aware styles
    - Define base styles using Translation Layer colors
    - Primary color: #6B3E52 (mauve)
    - Secondary color: #F97316 (orange)
    - Font family: Inter
    - Create style functions that accept PDFBrandConfig
  - [ ] 2.4 Build PDFDocument.tsx component
    - Accept content and brandConfig props
    - Wrap in @react-pdf Document component
    - Support configurable page size (A4/Letter)
    - Apply brand styling from config
  - [ ] 2.5 Build PDFHeader.tsx component
    - Display Studio Sen logo
    - Apply header text from settings
    - Use brand primary color
  - [ ] 2.6 Build PDFFooter.tsx component
    - Display page numbers
    - Include document metadata
    - Use subtle styling
  - [ ] 2.7 Build PDFPage.tsx layout component
    - Handle margins from brand config
    - Compose header, content, footer
    - Support multi-page documents
  - [ ] 2.8 Ensure PDF document tests pass
    - Run ONLY the 4-6 tests written in 2.1
    - Verify all components render correctly
    - Do NOT run entire test suite

**Acceptance Criteria:**
- The 4-6 tests written in 2.1 pass
- PDF documents render with correct branding
- Fonts load and display correctly
- Header and footer components work

---

#### Task Group 3: Markdown Parser and Renderer
**Dependencies:** Task Group 2

- [ ] 3.0 Complete markdown parsing and PDF rendering
  - [ ] 3.1 Write 4-6 focused tests for markdown parsing
    - Test heading parsing (H1, H2, H3)
    - Test inline formatting (bold, italic, code)
    - Test list parsing (ordered and unordered)
    - Test blockquote parsing
    - Test table parsing
  - [ ] 3.2 Create markdownToPDF.ts parser
    - Port logic from existing SenPDF parse_markdown_lines()
    - Implement line-by-line parsing
    - Build state machine for lists and tables
    - Convert inline markup (bold, italic, code)
    - Generate flowables for @react-pdf
  - [ ] 3.3 Build PDFMarkdownRenderer.tsx component
    - Accept parsed markdown content
    - Render headings with brand colors (H1/H2 primary, H3 secondary)
    - Render text with proper Inter font weights
    - Render code blocks with Courier/monospace
    - Render lists with bullets/numbers
    - Render blockquotes with indentation and left border
    - Render tables with styled header row
    - Render horizontal rules
    - Handle embedded images (if URL accessible)
  - [ ] 3.4 Implement typography hierarchy
    - H1: 24pt Inter Bold, primary color
    - H2: 18pt Inter Bold, primary color
    - H3: 14pt Inter Bold, secondary color
    - Body: 12pt Inter Regular
    - Code: 10pt Courier, gray background
  - [ ] 3.5 Ensure markdown parser tests pass
    - Run ONLY the 4-6 tests written in 3.1
    - Verify all markdown elements render correctly
    - Do NOT run entire test suite

**Acceptance Criteria:**
- The 4-6 tests written in 3.1 pass
- All supported markdown elements render correctly
- Typography matches spec requirements
- Tables and lists format properly

---

### UI & Drop Zone

#### Task Group 4: App Page, Drop Zone, Preview, Settings
**Dependencies:** Task Groups 2, 3

- [ ] 4.0 Complete UI components for PDF Export app
  - [ ] 4.1 Write 4-6 focused tests for UI components
    - Test PDFDropZone accepts file drag-drop
    - Test PDFDropZone accepts paste content
    - Test PDFPreview displays PDF output
    - Test PDFSettingsPanel updates settings
    - Test download button triggers PDF generation
  - [ ] 4.2 Build PDFDropZone.tsx component
    - Use react-dropzone for file handling
    - Support .md file uploads
    - Support paste content functionality
    - Apply frosted glass styling (iOS26 aesthetic)
    - Add dashed border with hover glow
    - Include "Browse Files" button
    - Keyboard accessible (Enter/Space to browse)
  - [ ] 4.3 Build PDFPreview.tsx component
    - Display live PDF preview with branding applied
    - Show in actual PDF aspect ratio
    - Handle processing/loading states
    - Add aria-label describing content
    - Implement progressive preview (placeholder, then render)
  - [ ] 4.4 Build PDFSettingsPanel.tsx component
    - Page size toggle (A4/Letter)
    - Include header checkbox
    - Include footer checkbox
    - Include page numbers checkbox
    - Header text input field
    - Reset to defaults button
    - Proper form labels for accessibility
  - [ ] 4.5 Create usePDFExport.ts hook
    - Manage PDFExportSession state
    - Handle file parsing and content extraction
    - Debounce preview generation (500ms)
    - Generate downloadable PDF blob
    - Manage status states (idle, processing, ready, error)
  - [ ] 4.6 Build main app/apps/pdf-export/page.tsx
    - Two-column layout (drop zone left, preview right)
    - Settings button in header
    - Download PDF button
    - Apply glass-primary styling
    - Responsive layout adjustments
  - [ ] 4.7 Add microanimations and interactions
    - Drop feedback animation
    - Preview transition effects
    - Button press states (scale 0.97)
    - Use standard easing: cubic-bezier(0.25, 0.46, 0.45, 0.94)
    - Support prefers-reduced-motion
  - [ ] 4.8 Ensure UI component tests pass
    - Run ONLY the 4-6 tests written in 4.1
    - Verify all interactions work correctly
    - Do NOT run entire test suite

**Acceptance Criteria:**
- The 4-6 tests written in 4.1 pass
- Drop zone handles files and paste content
- Preview displays branded PDF output
- Settings panel updates configuration
- Microanimations feel fluid and purposeful

---

### Integration Points

#### Task Group 5: Editor Export, Translation Layer Integration
**Dependencies:** Task Groups 3, 4

- [ ] 5.0 Complete integration with existing BrandOS features
  - [ ] 5.1 Write 4-6 focused tests for integration points
    - Test export button appears in DocumentEditor
    - Test clicking export opens PDF modal with current content
    - Test Translation Layer visual_rules API returns correct data
    - Test Translation Layer template_tokens API returns correct data
  - [ ] 5.2 Integrate with Translation Layer APIs
    - Fetch visual_rules from GET /api/translation/visual-rules
    - Fetch template_tokens from GET /api/translation/template-tokens
    - Map API response to PDFBrandConfig interface
    - Handle API errors gracefully
    - Cache brand config for session
  - [ ] 5.3 Add export button to DocumentEditor
    - Add "Export PDF" button to toolbar in components/editor/DocumentEditor.tsx
    - Use FileDown icon
    - On click, open PDF Export modal with current file content
    - Pass current document content to PDF generator
  - [ ] 5.4 Add export to Translation Layer rulesets
    - Add "Export as PDF" button to RulesetDetailModal
    - Format ruleset content for PDF export
    - Generate formatted ruleset documentation PDF
  - [ ] 5.5 Implement lazy loading for bundle optimization
    - Lazy load @react-pdf/renderer (large bundle)
    - Use dynamic import for PDF components
    - Show loading state while PDF module loads
  - [ ] 5.6 Ensure integration tests pass
    - Run ONLY the 4-6 tests written in 5.1
    - Verify export buttons work correctly
    - Verify Translation Layer data flows correctly
    - Do NOT run entire test suite

**Acceptance Criteria:**
- The 4-6 tests written in 5.1 pass
- Export button visible in Brand Intelligence editor
- Export button visible in Translation Layer rulesets
- Brand config loads from Translation Layer APIs
- Lazy loading works without breaking functionality

---

### Testing & Polish

#### Task Group 6: Test Review, Performance, Accessibility, Animations
**Dependencies:** Task Groups 1-5

- [ ] 6.0 Review tests, fill gaps, and polish implementation
  - [ ] 6.1 Review all tests from Task Groups 2-5
    - Review 4-6 tests from PDF document generation (Task 2.1)
    - Review 4-6 tests from markdown parsing (Task 3.1)
    - Review 4-6 tests from UI components (Task 4.1)
    - Review 4-6 tests from integration points (Task 5.1)
    - Total existing tests: approximately 16-24 tests
  - [ ] 6.2 Analyze test coverage gaps for PDF Export feature
    - Identify critical user workflows lacking coverage
    - Focus on end-to-end flows: drag file, preview, download
    - Identify export from editor flow coverage
    - Check error handling coverage
  - [ ] 6.3 Write up to 6 additional strategic tests
    - E2E test: Full flow from drag file to download PDF
    - E2E test: Export from editor flow
    - Integration test: Settings persistence across session
    - Unit test: Error handling for invalid markdown
    - Unit test: Large file handling
    - Performance test: Preview generation under 2 seconds
  - [ ] 6.4 Optimize performance
    - Verify preview generation time < 2 seconds
    - Confirm font files can be cached (service worker ready)
    - Ensure debounce prevents excessive re-renders
    - Profile bundle size impact of @react-pdf
  - [ ] 6.5 Verify accessibility compliance
    - Confirm drop zone keyboard accessible
    - Verify proper ARIA labels on preview
    - Check color contrast on glass surfaces (4.5:1 ratio)
    - Test focus management in modal mode
    - Verify screen reader announces status changes
  - [ ] 6.6 Polish animations and visual details
    - Verify drop zone hover glow effect
    - Confirm preview transitions are smooth
    - Test reduced motion preference is respected
    - Ensure glass effects render correctly in light/dark themes
  - [ ] 6.7 Run all feature-specific tests
    - Run ALL tests related to PDF Export feature
    - Expected total: approximately 22-30 tests
    - Do NOT run entire application test suite
    - Verify all critical workflows pass

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 22-30 tests)
- Performance target met: preview < 2 seconds
- WCAG AA accessibility compliance verified
- Animations feel fluid and support reduced motion
- Glass effects and styling match iOS26 aesthetic

---

## Execution Order

Recommended implementation sequence:

1. **Setup & Structure (Task Group 1)** - Dependencies and types first
2. **Core PDF Generation (Task Group 2)** - PDF document components
3. **Markdown Parser (Task Group 3)** - Content transformation
4. **UI & Drop Zone (Task Group 4)** - User interface
5. **Integration Points (Task Group 5)** - Connect to existing features
6. **Testing & Polish (Task Group 6)** - Quality assurance and refinement

## Technical Notes

### Key Dependencies
- @react-pdf/renderer (^3.4.0) - PDF generation
- react-dropzone (^14.2.3) - File upload handling

### Translation Layer Integration
The PDF Export app consumes two API endpoints:
- GET /api/translation/visual-rules - Colors, fonts, logo
- GET /api/translation/template-tokens - Page layout defaults

### Reference Implementation
Port markdown parsing logic from existing SenPDF:
- `/Users/densen/Dropbox/sen_dev/SenPDF/generate_pdfs.py`

### Design System Compliance
- Use glass-primary, glass-secondary utilities for containers
- Apply brand colors: primary (#6B3E52), secondary (#F97316)
- Follow Inter font family with font-light weight
- Use standard easing for animations: cubic-bezier(0.25, 0.46, 0.45, 0.94)
- Support light, dark, and code themes via CSS variables
