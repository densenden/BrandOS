# PDF Export - Raw Idea

## Vision
Integrate SenPDF functionality into BrandOS as a native app. Convert Markdown to branded PDFs using visual_rules and template_tokens from the Translation Layer.

## Key Requirements
1. PRIMARY: App on homescreen to drag in MD and get branded PDF
2. Export button when editing MD files in Brand Intelligence
3. Uses visual_rules (colors, fonts, logo) and template_tokens from Translation Layer
4. Simple PDF template (simpler than Gamma)
5. Explore Gamma API integration as enhancement

## Existing Code Reference
- Location: /Users/densen/Dropbox/sen_dev/SenPDF/
- Technology: Python + ReportLab
- Features: MD parsing, Inter fonts, brand colors, logo header, tables, lists, PDF/A support

## Translation Layer Integration
- visual_rules: primary color, font (Inter), logo
- template_tokens: page layouts, margins, header/footer templates
- NOT tone_rules (doesn't change content, just formats)

## User Flows
1. Homescreen app: Drag MD file → instant branded PDF download
2. Intelligence editor: "Export PDF" button → branded PDF of current doc
3. Translation Layer: Export compiled rulesets as PDF documentation

## Tech Approach (Next.js)
- Option A: @react-pdf/renderer (client-side, React components → PDF)
- Option B: API route with puppeteer (HTML → PDF)
- Option C: API route with jsPDF + html2canvas
- Recommendation: @react-pdf/renderer for brand consistency

## Design
- Minimal UI following BrandOS iOS26 aesthetic
- Drag zone with frosted glass
- Preview pane showing PDF before download
- Settings panel for page size, margins, header/footer toggle
