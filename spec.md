# brandos.sen.studio — Spec

## 0) Tech stack
- React (Next.js recommended)
- TypeScript
- Tailwind (black/white + glass)
- Framer Motion (microanimations)
- OpenAI (LLM + embeddings)
- Existing SenDev DB (extend, don’t replace)

## 1) UX: OS Metaphor

### 1.1 Navigation model
- Horizontal screens (like iOS home screens / desktop spaces)
- Mobile: swipe left/right with snap paging
- Desktop: trackpad horizontal scroll + arrow keys + clickable dock
- URL reflects active screen: /home, /intelligence, /translation, /apps, /governance, /insights

### 1.2 OS Shell layout
- Top bar: current “space” title + sync status
- Dock: icons for major screens (home/files/rules/apps/shield/insights)
- Background: subtle noise + frosted panes
- Accent color: Studio Sen accent tokens (imported)

### 1.3 Homescreen Apps (app grid)
Apps appear as icons with:
- name
- badge: synced / needs review / compiling
- last updated timestamp
- long hover / long press → preview card

Long hover/press preview includes:
- what it does
- which Brand docs it depends on
- “open app” + “view dependencies”

### 1.4 File Layers UI
Brand Intelligence shown as “documents” (files).
- Each file card: icon + filename + short description + last version
- Open → modal editor (glass modal)
- Long hover/press → quick preview + “diff since last”

Modal editor includes:
- markdown editor (V1) or rich text later
- required Change Summary field
- Save triggers:
  1) version bump
  2) compile translation layer
  3) update dependency graph
  4) mark impacted apps as “synced” after compile

### 1.5 “Global Impact” Visualization
A persistent widget shows:
- last changed doc
- impacted apps list with badges
- “preview changes” links into each app

Graph view (V2): dependency DAG
- nodes: docs, rulesets, apps
- edges: depends_on
- hover shows impact

## 2) Data model (extend SenDev DB)

### 2.1 Core entities
- brand_documents
- brand_document_versions
- brand_rulesets
- brand_dependencies
- app_instances
- app_sync_status
- audit_events
- usage_events

### 2.2 Suggested tables (SQL-ish)

brand_documents
- id (uuid)
- slug (tone | visual-codes | narrative | values | governance)
- title
- description
- status (active|archived)
- created_at, updated_at

brand_document_versions
- id (uuid)
- document_id (fk)
- version (int)
- content_md (text)
- change_summary (text)
- created_by (user_id nullable for v1)
- created_at

brand_rulesets
- id (uuid)
- ruleset_type (tone_rules | visual_rules | prompt_specs | template_tokens)
- source_version_ids (json array)
- compiled_json (json)
- compiled_at

brand_dependencies
- id
- from_type (document|ruleset)
- from_id
- to_type (ruleset|app)
- to_id
- reason (text)

app_instances
- id
- app_key (ask_brand | brand_writing | template_studio)
- title
- description
- enabled (bool)
- created_at

app_sync_status
- id
- app_instance_id
- ruleset_id (fk)
- status (synced|needs_review|compiling|error)
- last_synced_at
- notes

audit_events
- id
- actor_id
- action (doc_update|ruleset_compile|app_sync|login|export)
- payload_json
- created_at

usage_events (for insights)
- id
- app_key
- event_type (query|generate|export|open)
- metadata_json
- created_at

## 3) APIs (server)
- GET /api/brand/docs
- GET /api/brand/docs/:slug
- POST /api/brand/docs/:slug/version (creates version, requires change_summary)
- POST /api/brand/compile (compiles rulesets; returns impacted apps)
- GET /api/brand/impact/latest
- GET /api/apps
- POST /api/apps/:app_key/sync

## 4) The 3 Applications (exact specs)

---

## App 1: Ask Brand
### Purpose
Answer questions strictly based on Brand Intelligence + Rulesets. No speculation.

### Inputs
- question (string)
- optional: context (channel: linkedin|website|pitch)
- optional: audience (founder|enterprise|internal)

### Outputs
- answer (text)
- citations: list of document_version references (tone v12, narrative v7)
- “on-brand confidence” (low/med/high)
- suggested follow-ups

### Rules
- Must cite at least 1 source version
- If missing info: respond with “Not defined in Brand OS yet” + suggest doc to update
- Tone must match tone_rules ruleset

### Implementation
- RAG over brand_document_versions
- embeddings stored and reindexed on new version
- system prompt includes tone_rules + governance constraints

### UI
- OS-styled chat window
- side panel: “Sources” + “Dependencies”
- log each query into usage_events

---

## App 2: Brand-Safe Writing
### Purpose
Take a draft and transform it into brand-safe copy; explain changes.

### Inputs
- draft_text
- channel (linkedin|website|email|deck)
- goal (inform|sell|invite|announce)
- length (short|medium|long)
- “strictness” slider (minimal edits → strong alignment)

### Outputs
- rewritten_text
- diff view (before/after)
- rationale bullets mapped to tone_rules (e.g., “reduced hype; increased clarity”)
- export: copy to clipboard, markdown, doc

### Rules
- Never invent facts
- Prefer rewrites over fresh generation
- Enforce forbidden language list from tone_rules
- Must provide rationale

### UI
- left: draft editor
- right: output + diff toggle
- bottom: rationale chips
- usage tracked

---

## App 3: Template Studio
### Purpose
Generate brand-consistent templates for:
- Gamma slide outlines
- Website sections
- Social post layouts (text structure, not graphic files)

### Inputs
- template_type (gamma_deck|web_section|linkedin_post)
- topic
- audience
- optional: constraints (e.g., “no emojis”, “enterprise tone”)

### Outputs
- structured template JSON (slots)
- text placeholders written in brand tone
- export: markdown + JSON

### Rules
- Must use template_tokens ruleset
- Must expose “slots” clearly (headline, subhead, proof, CTA)
- No images generated in v1 (only structure + copy)

### UI
- pick template type → configure → generate
- preview as “cards” in the OS style
- export actions

---

## 5) Design system notes
- Inter font
- grayscale UI with frosted glass panels
- accent tokens imported from SenDev
- no heavy shadows; use subtle blur + thin borders
- microanimations:
  - icon hover lift
  - long-press preview pop
  - screen snap easing
  - modal open/close with spring
  - sync badge pulse during compile

## 6) AgentOS visual folder prep (for your drawings)
Create:
- /agentos/visuals/brandos/
  - 00-shell/
  - 01-homescreen/
  - 02-files/
  - 03-modals/
  - 04-impact-graph/
  - 05-apps-askbrand/
  - 06-apps-writing/
  - 07-apps-template/
  - 08-icons/

Each folder contains:
- README.md (what the drawings should communicate)
- png/svg placeholders (you add drawings)