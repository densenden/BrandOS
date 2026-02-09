# PDF Export - Specification

## Overview

**Feature**: PDF Export App for BrandOS
**Phase**: 4 (Core Apps)
**Priority**: High
**Complexity**: Medium

Transform Markdown content into professionally branded PDF documents using Studio Sen's visual identity from the Translation Layer.

## Problem Statement

Users need to export brand documents, rulesets, and custom content as polished PDFs that automatically apply Studio Sen branding (colors, fonts, logo). Currently this requires manual formatting or using the separate Python-based SenPDF tool.

## Solution

A native BrandOS app that:
1. Accepts Markdown input (drag-drop, paste, or from Brand Intelligence)
2. Applies visual_rules and template_tokens from Translation Layer
3. Generates downloadable branded PDFs instantly

## User Flows

### Flow 1: Standalone App (Primary)
```
User → Opens PDF Export app from homescreen
     → Drags MD file into drop zone OR pastes content
     → Sees live preview with branding applied
     → Clicks "Download PDF"
     → Gets branded PDF
```

### Flow 2: Export from Editor
```
User → Editing document in Brand Intelligence
     → Clicks "Export PDF" button in toolbar
     → Modal shows preview
     → Downloads branded PDF
```

### Flow 3: Export Ruleset Documentation
```
User → Views ruleset in Translation Layer
     → Clicks "Export as PDF"
     → Gets formatted ruleset documentation
```

## Technical Architecture

### Approach: @react-pdf/renderer

**Why this over alternatives:**
- **vs Gamma API**: Simpler for documents (Gamma better for presentations), no per-generation cost, works offline, full brand control
- **vs Puppeteer**: No server-side headless browser needed, faster, smaller bundle
- **vs jsPDF**: Better React integration, component-based styling matches our architecture

### Component Structure

```
app/apps/pdf-export/
├── page.tsx                    # Main app page
├── components/
│   ├── PDFDropZone.tsx        # Drag-drop upload area
│   ├── PDFPreview.tsx         # Live PDF preview
│   ├── PDFDocument.tsx        # @react-pdf/renderer document
│   ├── PDFPage.tsx            # Page layout component
│   ├── PDFHeader.tsx          # Branded header with logo
│   ├── PDFFooter.tsx          # Page numbers, metadata
│   ├── PDFMarkdownRenderer.tsx # MD → PDF elements
│   └── PDFSettingsPanel.tsx   # Export options
├── lib/
│   ├── markdownToPDF.ts       # MD parsing for PDF
│   ├── pdfStyles.ts           # Style definitions
│   └── pdfFonts.ts            # Font registration
└── hooks/
    └── usePDFExport.ts        # Export logic hook
```

### Translation Layer Integration

```typescript
interface PDFBrandConfig {
  // From visual_rules
  primaryColor: string;      // "#6B3E52" (mauve)
  secondaryColor: string;    // "#F97316" (orange)
  fontFamily: string;        // "Inter"
  logoUrl: string;           // Studio Sen logo

  // From template_tokens
  pageSize: "A4" | "Letter";
  margins: { top: number; right: number; bottom: number; left: number };
  headerEnabled: boolean;
  footerEnabled: boolean;
  headerText: string;
}
```

### PDF Document Structure

```tsx
// PDFDocument.tsx
import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';

const PDFDocument = ({ content, brandConfig }: PDFDocumentProps) => (
  <Document>
    <Page size={brandConfig.pageSize} style={styles.page}>
      {brandConfig.headerEnabled && <PDFHeader config={brandConfig} />}
      <View style={styles.content}>
        <PDFMarkdownRenderer content={content} styles={brandStyles} />
      </View>
      {brandConfig.footerEnabled && <PDFFooter />}
    </Page>
  </Document>
);
```

## UI Design

### App Screen Layout

```
┌─────────────────────────────────────────────────────────────┐
│  PDF Export                                    [Settings ⚙️] │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────────────┐  │
│  │                     │  │                             │  │
│  │   Drop Zone         │  │   Live Preview              │  │
│  │   ─────────────     │  │   ┌─────────────────────┐   │  │
│  │   📄                │  │   │ [Logo] Studio Sen   │   │  │
│  │   Drag MD file      │  │   │                     │   │  │
│  │   or paste content  │  │   │ # Document Title    │   │  │
│  │                     │  │   │                     │   │  │
│  │   ─────────────     │  │   │ Content here...     │   │  │
│  │   [Browse Files]    │  │   │                     │   │  │
│  │                     │  │   │                     │   │  │
│  └─────────────────────┘  │   └─────────────────────┘   │  │
│                           │                             │  │
│                           │   [Download PDF ↓]          │  │
│                           └─────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Settings Panel

```
┌─────────────────────────────┐
│  Export Settings            │
├─────────────────────────────┤
│  Page Size                  │
│  ○ A4  ● Letter             │
│                             │
│  ☑ Include header           │
│  ☑ Include footer           │
│  ☑ Include page numbers     │
│                             │
│  Header Text                │
│  [Studio Sen____________]   │
│                             │
│  [Reset to Defaults]        │
└─────────────────────────────┘
```

### Visual Style

- Frosted glass containers (iOS26 aesthetic)
- Drop zone with dashed border, hover glow
- Preview in actual PDF aspect ratio
- Minimal controls, brand colors for accents
- Microanimations: drop feedback, preview transitions

## Data Model

### PDFExportSession (client-side state)

```typescript
interface PDFExportSession {
  id: string;
  content: string;           // Raw markdown
  filename: string;          // Original filename or "Untitled"
  brandConfig: PDFBrandConfig;
  settings: PDFExportSettings;
  previewBlob: Blob | null;
  status: "idle" | "processing" | "ready" | "error";
  error: string | null;
}

interface PDFExportSettings {
  pageSize: "A4" | "Letter";
  includeHeader: boolean;
  includeFooter: boolean;
  includePageNumbers: boolean;
  headerText: string;
}
```

## API Endpoints

### GET /api/translation/visual-rules
Returns visual rules for PDF branding.

```typescript
// Response
{
  primaryColor: "#6B3E52",
  secondaryColor: "#F97316",
  fontFamily: "Inter",
  logoUrl: "/brand/studio-sen-logo.png"
}
```

### GET /api/translation/template-tokens
Returns template tokens for PDF layout.

```typescript
// Response
{
  pdf: {
    pageSize: "A4",
    margins: { top: 60, right: 50, bottom: 60, left: 50 },
    headerEnabled: true,
    footerEnabled: true,
    headerText: "Studio Sen"
  }
}
```

## Markdown Support

### Supported Elements

| Element | PDF Rendering |
|---------|---------------|
| # H1 | 24pt Inter Bold, primary color |
| ## H2 | 18pt Inter Bold, primary color |
| ### H3 | 14pt Inter Bold, secondary color |
| **bold** | Inter Bold |
| *italic* | Inter Italic |
| `code` | Courier, gray background |
| - list | Bullet points |
| 1. list | Numbered list |
| > quote | Indented, left border |
| \| table | Styled table with header row |
| --- | Horizontal rule |
| ![img] | Embedded image (if URL accessible) |

### Parsing Strategy

Port logic from existing SenPDF `parse_markdown_lines()`:
1. Line-by-line parsing
2. State machine for lists and tables
3. Inline markup conversion (bold, italic, code)
4. Flowable generation for @react-pdf

## Integration Points

### Brand Intelligence Editor

Add export button to DocumentEditor toolbar:

```tsx
// components/editor/DocumentEditor.tsx
<Button onClick={() => openPDFExport(currentFile)}>
  <FileDown className="w-4 h-4" />
  Export PDF
</Button>
```

### Translation Layer

Add export for rulesets:

```tsx
// components/translation/RulesetDetailModal.tsx
<Button onClick={() => exportRulesetAsPDF(ruleset)}>
  Export as PDF
</Button>
```

### Homescreen App Grid

Add PDF Export to app grid:

```typescript
// lib/mockData.ts
{
  id: "pdf-export",
  name: "PDF Export",
  icon: "FileDown",
  route: "/apps/pdf-export",
  description: "Convert Markdown to branded PDFs",
  dependencies: ["VisualCodes.md"]
}
```

## Accessibility

- Drop zone keyboard accessible (Enter/Space to browse)
- Preview has aria-label describing content
- Download button with clear label
- Settings form with proper labels
- Focus management in modal mode

## Performance

- Lazy load @react-pdf/renderer (large bundle)
- Debounce preview generation (500ms)
- Cache font files in service worker
- Progressive preview (show placeholder, then render)

## Testing Strategy

### Unit Tests
- Markdown parsing
- Style generation from brand config
- PDF document structure

### Integration Tests
- Drop zone file handling
- Preview generation
- Download functionality
- Translation Layer API integration

### E2E Tests
- Full flow: drag file → preview → download
- Export from editor flow
- Settings persistence

## Success Metrics

1. **Adoption**: PDF exports per week
2. **Success Rate**: Downloads completed / exports started
3. **Performance**: Time from drop to preview < 2s
4. **Quality**: User satisfaction with PDF output

## Future Enhancements

1. **Gamma API Integration**: For complex presentation-style exports
2. **Batch Export**: Multiple files at once
3. **Template Selection**: Choose from multiple PDF layouts
4. **Custom Branding**: Per-document brand overrides
5. **Cloud Storage**: Save PDFs to connected services

## Dependencies

```json
{
  "@react-pdf/renderer": "^3.4.0",
  "react-dropzone": "^14.2.3"
}
```

## Timeline Estimate

- **Setup & Structure**: 1 task group
- **Core PDF Generation**: 2 task groups
- **UI & Drop Zone**: 1 task group
- **Integration Points**: 1 task group
- **Testing**: 1 task group

**Total**: 6 task groups, ~30 tasks

## References

- Existing SenPDF: `/Users/densen/Dropbox/sen_dev/SenPDF/generate_pdfs.py`
- @react-pdf docs: https://react-pdf.org/
- Gamma API (future): https://developers.gamma.app/docs/getting-started
