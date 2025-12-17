# apps.md — brandos.sen.studio (Studio Sen Brand OS App Suite)

This document defines the **Brand OS application suite** as OS-style “system apps” connected to a shared **Brand Intelligence** + **Translation Layer**.  
All apps **read from** Brand OS and **log to** the audit/usage layer. Only dedicated editors write to Brand Intelligence.

Design baseline: **Inter**, monochrome, **frosted glass**, Studio Sen accent tokens.  
Interaction baseline: horizontal spaces, homescreen app grid, long-press previews, microanimations.

Auth baseline: **Public**, but gated by **Supabase email auth** to control API cost + optional newsletter.  
Modes: `guest` (read-only docs + screenshots) / `member` (run tools) / `admin` (edit brand docs).

---

## 0) OS Principles (non-negotiable)

1. **Brand is the source of truth**  
   All tools are downstream consumers.

2. **Changes propagate globally**  
   Editing Tone/Visual Codes affects connected apps via dependency graph.

3. **Governance is embedded**  
   No manual gatekeeping loops as default; instead: guardrails + traceability + optional review.

4. **Everything is explainable**  
   Outputs include “why” + links to the exact Brand Doc versions used.

5. **Cost-aware AI**  
   Expensive vision analysis is optional; start with low-cost, high-signal workflows.

---

## 1) App Landscape (12 apps)

### Core (Phase 1)
1) Ask Brand  
2) Brand Changelog + Impact  
3) Brand-Safe Writing  
4) Template Studio  
5) Brand Health Intelligence  

### Governance & Enterprise (Phase 2)
6) Compliance Review  
7) Access Control  
8) Market Overrides  

### Visual / Advanced (Phase 3)
9) Visual Search & Library  
10) Image Generation (Brand-Safe)  
11) Asset Vault (DAM-lite)  
12) Brand Change Simulator  

> Note: “Visual Search” + “Image Generation” can be shipped as one combined app later.  
> For V1, keep them separate in concept but implement the cheapest subset first.

---

# 2) App Specs

## App 1 — Ask Brand (Chatbot)
**Purpose**  
The brand’s single voice. Answers questions using only Brand Intelligence + Rulesets.

**Primary UI**
- Chat UI in frosted panel  
- Right rail: **Sources** + **Rule hits** + **Changelog context**  
- “Not defined yet” state that points to the missing doc.

**Inputs**
- `question: string`
- `channel: linkedin | website | deck | internal | other`
- `audience: startup | enterprise | regulated | general`
- `strictness: low | medium | high` (how conservative)

**Outputs**
- `answer: string` (brand tone applied)
- `citations: [doc_slug@version]`
- `confidence: low|med|high`
- `followups: string[]`
- `risk_flags: string[]` (if governance rules triggered)

**Rules**
- Must cite at least 1 doc version; ideally 2–4.
- Never invent facts. If asked for unknown: return “Not defined in Brand OS yet”.
- Obey Tone ruleset and forbidden-language list.
- Log every query (usage + audit).

**Implementation notes**
- RAG over `brand_document_versions`.
- Reindex embeddings on new versions.
- Keep system prompt minimal and deterministic; output format strict.

---

## App 2 — Brand Changelog + Impact (Right Sidebar System)
**Purpose**  
Make the OS feel real: show “what changed” and “what it affects”.

**Primary UI**
- Persistent **right sidebar** (toggleable) across the entire site:
  - Latest doc edits
  - Required change summaries
  - Impacted apps list with status badges
  - “Preview in app” links

**Inputs**
- N/A (reads from audit + dependency graph)

**Outputs**
- “Impact card”:
  - `change: Tone.md v12 → v13`
  - `impact: Writing + Ask Brand + Template defaults`
  - `status: compiling/synced/error`
  - `preview: diff snippet`

**Rules**
- Every Brand Doc save requires a change summary → appears here.
- If compile fails, impacted apps show “stale” until resolved.

**Implementation notes**
- This is your **signature interaction**. Make it delightful.
- Microanimations: badge pulse during compile, diff shimmer, soft slide-in.

---

## App 3 — Brand-Safe Writing (Office Tool)
**Purpose**  
Rewrite/shape drafts into Studio Sen voice with explainable changes.

**Primary UI**
- Split view: Draft (left) / Output (right)
- Diff toggle
- Bottom chips: “Why these edits?” mapped to tone rules

**Inputs**
- `draft_text`
- `channel`
- `goal: inform | sell | invite | announce | explain`
- `length: short | medium | long`
- `strictness: minimal edits ↔ strong alignment`

**Outputs**
- `rewritten_text`
- `diff`
- `rationale[]` linked to tone rules
- `citations[]` (tone + narrative versions used)
- Export: markdown, copy, “send to Template Studio slot”

**Rules**
- Prefer transformation over generation.
- No new claims; only reframe/clarify.
- Enforce “no hype” and forbidden language list.

---

## App 4 — Template Studio (Structure Generator)
**Purpose**  
Generate **structured templates** (not graphic files) for repeatable outputs.

**Primary UI**
- Choose template type → configure → generate
- Preview in card layout (slots visible)
- Export to JSON + Markdown

**Template types (V1)**
- `gamma_deck_outline`
- `web_section`
- `linkedin_post`

**Inputs**
- `topic`
- `audience`
- `channel`
- `constraints` (e.g., “no emojis”, “regulated tone”)

**Outputs**
- `template_json` with slots:
  - headline, subhead, proof, CTA, disclaimers
- `default_copy` (brand tone)
- `citations[]`

**Rules**
- Must use `template_tokens` + `tone_rules`.
- Must surface “slots” clearly. No black box.
- For “regulated tone”, inject disclaimers and conservative language.

**Your note (PNG generation)**
- V1: **structure-only** + export.
- V2: “Render to PNG” options:
  - **Option A (preferred)**: generate HTML/CSS from template → server-side render to PNG (Playwright). Cheap & controllable.
  - **Option B**: integrate external design libs or a paid API (Gamma). Keep behind auth and feature-flag.
  - **Option C**: export to Gamma via API (if cost ok) — treat as premium mode.

---

## App 5 — Brand Health Intelligence (Proof of Effect)
**Purpose**  
Show measurable evidence that brand rules improve consistency and speed.

**Primary UI**
- Dashboard with 3 layers:
  1) System health (sync, stale apps, compile errors)
  2) Adoption (usage per app, templates used)
  3) Drift signals (text-based in V1)

**Key clarification (your question: what input?)**
Brand Health is computed from:
- **Brand OS events** (doc changes, compiles)
- **Usage events** (queries, rewrites, templates generated, exports)
- Optional: **content samples** submitted for checks (text first)

**Inputs (V1)**
- `time_range`
- optional: `content_samples[]` (text only)
- optional: `market` (if overrides enabled)

**Outputs**
- Consistency score (text-based)
- “Time saved” proxy metrics
- Top drift reasons
- Before/after comparisons for writing (when user uploads draft + output)
- “Most asked brand questions” (Ask Brand)

**Rules**
- Be honest: “estimated”, “proxy”, “sample-based”.
- Make it feel like instrumentation, not marketing fluff.

---

## App 6 — Compliance Review (Human-in-the-loop)
**Purpose**  
Optional review workflow for outputs that need formal sign-off.

**Primary UI**
- Inbox: items awaiting review
- Item view: content + citations + rule hits + risk flags
- Approve / Request changes / Block (rare)

**Inputs**
- `submission` from Writing / Templates / Image Gen
- `review_reason` (auto-tagged: licensing, regulated claim, sensitivity)

**Outputs**
- Decision + notes
- Audit event (traceable)
- If changes requested: sends back to originating app with guidance

**Rules**
- Default posture: “approve with guidance” rather than blocking.
- Everything logged.

---

## App 7 — Access Control (Permissions)
**Purpose**  
Control who can run costly APIs and who can edit brand truth.

**Roles (V1)**
- `guest`: read-only docs + screenshots
- `member`: can run apps, cannot edit Brand Intelligence
- `admin`: can edit Brand Intelligence + run compiles + manage overrides

**UI**
- Simple user list (admin only)
- Role dropdowns
- API budget info (optional)

**Rules**
- Editing brand docs requires admin.
- Running image generation might require member+ or separate “image” permission.

---

## App 8 — Market Overrides (Local Variation without Drift)
**Purpose**  
Allow controlled local changes without breaking the global brand.

**Primary UI**
- Markets list (e.g., `global`, `de`, `en`, `dubai`)
- For each market: overrideable fields:
  - Tone modifiers (slightly more formal, etc.)
  - Allowed vocabulary additions
  - Visual constraints tweaks (within boundaries)
- Clear “diff vs global” view

**Inputs**
- `market_id`
- override patches (JSON)
- change summary (required)

**Outputs**
- Market-specific rulesets
- Updated dependency graph (market variant)
- Sync status per app per market

**Rules**
- Overrides can only narrow constraints, not break them (e.g., can become more conservative).
- Everything versioned and auditable.

---

## App 9 — Visual Search & Library (Cost-aware)
**Purpose**  
Find brand-aligned visuals quickly without expensive continuous analysis.

**V1 stance (your note: image analysis expensive)**
- Avoid heavy vision analysis as default.
- Start with:
  - curated collections
  - tagged assets
  - prompt-based search over metadata + captions
  - manual rating loop

**Primary UI**
- Search bar
- Filters: style tags, use-case, mood constraints
- Cards with long-press preview

**Inputs**
- search query
- tags
- optional “use-case” (deck, website, social)

**Outputs**
- ranked results
- “why this fits” based on tags + rules
- actions: “save to Asset Vault”, “use in Template Studio”

---

## App 10 — Image Generation (Brand-Safe)
**Purpose**  
Generate images within Studio Sen style constraints and save them as assets.

**Your question: “API open?”**
- Use **OpenAI image generation** (available) as default.
- Keep provider abstraction:
  - `provider: openai | replicate | custom`
- Make it swappable.

**Primary UI**
- Prompt builder based on Visual Codes + style tokens
- “Strictness” slider
- Batch generation (small)
- Result grid → save assets

**Inputs**
- `subject`
- `use_case`
- `style_profile` (derived from VisualCodes ruleset)
- `constraints` (accessibility, sensitivity)
- optional: seed, aspect ratio

**Outputs**
- images + metadata
- prompt recipe (versioned)
- “guardrail checks passed/failed”
- save to Asset Vault

**Rules**
- No free-form prompts by default; guided builder first.
- Always store provenance metadata.

---

## App 11 — Asset Vault (DAM-lite)
**Purpose**  
Central library for generated/curated assets used by templates and content.

**Primary UI**
- Grid/list
- Tags + collections
- “Used in” references (where asset appears)
- Export sizes (later)

**Inputs**
- upload / save from other apps
- tags
- usage context

**Outputs**
- asset records
- linkable references to Template Studio / website sections

**Rules**
- Every asset has metadata:
  - source (generated/curated)
  - prompt recipe (if generated)
  - license notes (if external)
  - allowed use-cases

---

## App 12 — Brand Change Simulator (UI defined)
**Purpose**  
Preview the consequences of brand changes before committing them.

**Your question: “how is UI?”**
**UI concept**
- Left: pick a change scenario
  - “Tone becomes more formal”
  - “Reduce playful language”
  - “Visual contrast increased”
- Middle: impacted apps list with predicted changes
- Right: **before/after previews** per app:
  - Ask Brand answer sample
  - Writing transformation sample
  - Template output sample
  - (later) image style preview

**Inputs**
- proposed changes (draft patch to brand docs)
- sample prompts/questions/texts
- selected market (optional)

**Outputs**
- preview outputs (not saved)
- risk flags
- “recommended adjustments”
- optional: “apply changes” (admin only)

**Rules**
- Simulator never writes to Brand Intelligence until explicitly applied.
- Previews must cite the hypothetical doc patch.

---

# 3) Prioritization & Shipping Plan

## Phase 1 (Authority + Utility fast)
- Ask Brand
- Brand Changelog + Impact (right sidebar)
- Brand-Safe Writing
- Template Studio (structure-only)
- Brand Health Intelligence (events + text signals)

## Phase 2 (Enterprise credibility)
- Access Control
- Compliance Review
- Market Overrides

## Phase 3 (Visual expansion)
- Asset Vault
- Visual Search (metadata-first)
- Image Generation (guided)
- Brand Change Simulator

---

# 4) Interview Follow-ups (to finalize specs)

Please answer briefly; these set defaults and avoid overbuilding.

### 1) Markets
- Which “markets” do you want initially? (global, de, en, dubai?)

### 2) Tone axes (so overrides aren’t random)
- Which 2–3 tone sliders matter for Studio Sen?
  - e.g., formal ↔ casual, concise ↔ expansive, conservative ↔ bold

### 3) Compliance triggers
- Which triggers should force “Compliance Review”?
  - licensing? regulated claims? sensitive topics? client names?

### 4) Image generation boundaries
- Do you want generation to be strictly “Studio Sen abstract editorial” first,
  or also “product/mock UI illustrations” for templates?

### 5) Publicness
- What should guests see without login?
  - framework + screenshots only, or limited tool runs?

---

# 5) Notes from your input (captured)

- Ask Brand is central; customers often don’t care about “theory first”, so we show utility + OS framing.
- Changelog/Impact UI should live on the right as a system panel.
- PNG rendering is a real need; V1 should be structure-first, V2 adds rendering/export.
- Image analysis should be used sparingly due to cost; start metadata-first.
- Visual search + genAI should feed an asset library usable by Template Studio.
- “Wow” factor matters: the platform should feel like discovering OS apps.
- Everything public, but gated by Supabase email auth to manage costs/newsletter.