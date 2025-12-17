# Project: brandos.sen.studio (Studio Sen Brand OS Platform)

## Goal
Build a public, interactive Brand Operating System platform that:
1) documents Studio Sen’s Brand Intelligence + Translation Layer,
2) powers 3 connected applications (Ask Brand, Brand-Safe Writing, Template Studio),
3) makes global impact visible: changing Tone or Visual Codes propagates across tools,
4) extends existing SenDev database (no greenfield DB).

## Constraints
- React web app (horizontal screens, mobile swipe)
- Minimal design: Inter font, black/white, frosted glass iOS26 feel, Studio Sen accents
- OS metaphors: homescreen apps, file layers, modals, long-press previews
- Microanimations everywhere but UI remains simple
- Must support versioning + audit trail for edits (MVP-friendly)

## Architecture idea (high level)
- Brand Intelligence = canonical documents (versioned)
- Translation Layer = derived rulesets generated from Brand Intelligence
- Apps consume Translation Layer via a shared API
- “Impact Graph” shows dependencies (Tone → Writing + Ask Brand + Templates)

## Deliverables
- content.md (IA + copy)
- spec.md (UX + data model + APIs + app specs)
- UI components: OS shell, App grid, File explorer, Modal editor, Impact widget, Swipe navigation
- DB extension migration plan + seed data
- V1 working platform on brandos.sen.studio

## Success criteria
- Edit Tone → immediately see impacted apps and previews
- Each app works with brand-safe defaults (non-experts can use it)
- Everything is traceable (who changed what, when, and what it affected)

## Non-goals for V1
- Full MDM-grade permissioning
- Multi-tenant customer onboarding
- Complex icon system (will be added later)

## Build plan (phases)
### Phase 1 — OS Shell + Navigation
- Horizontal screens with swipe + keyboard navigation
- App homescreen
- File layer UI + modal editor

### Phase 2 — Brand Intelligence + Versioning
- Document CRUD + version history
- Change summary required on save
- Impact preview (basic)

### Phase 3 — Translation Layer + Impact Graph
- Compile rulesets from docs (server-side)
- Build dependency graph
- App sync status badges

### Phase 4 — 3 apps
- Implement specs from spec.md
- Shared “Brand Context” provider

### Phase 5 — Insights
- logs, usage, drift checks baseline

## Notes on existing assets
- Reuse existing SenDev tokens, logo SVGs, base colors from:
  /Users/densen/Dropbox/sen_dev/sen_dev/
- Create a clean import process (copy tokens into /packages/design-tokens or similar)