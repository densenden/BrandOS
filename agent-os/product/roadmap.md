# Product Roadmap

## Phase 1: OS Shell + Navigation

1. [x] Horizontal Screen Navigation — Implement swipe and keyboard navigation between horizontal screens with smooth transitions and momentum scrolling `M`
2. [x] App Homescreen Grid — Create the main homescreen displaying app icons in a grid layout with long-press preview functionality `S`
3. [x] File Layer UI — Build the file browser interface for Brand Intelligence documents (Values, Narrative, Tone, VisualCodes, Governance) `M`
4. [x] Modal Editor Shell — Implement the modal dialog system for viewing and editing documents with frosted glass backdrop `S`
5. [x] Global Navigation Bar — Create persistent top bar with current "space" title, sync status, and dock icons `S`

## Phase 2: Brand Intelligence + Versioning

6. [ ] Document Data Model — Implement database schema: `brand_documents`, `brand_document_versions` with metadata (slug, title, status, dependencies) `M`
7. [ ] Document CRUD Operations — Build API endpoints: `GET /api/brand/docs`, `GET /api/brand/docs/:slug`, `POST /api/brand/docs/:slug/version` `M`
8. [ ] Version History System — Implement versioning with full history, diff view, and rollback capability `L`
9. [ ] Change Summary Enforcement — Require human-readable change summaries on every save for audit trail `S`
10. [ ] Basic Impact Preview — Show dependent documents and consuming apps before committing changes `M`

### Phase 3: Translation Layer + Impact Graph

11. [ ] Translation Layer Compiler — Build server-side compilation of brand docs into machine-readable rulesets (`tone_rules`, `visual_rules`, `prompt_specs`, `template_tokens`) `L`
12. [ ] Dependency Graph Data Model — Implement `brand_dependencies` table tracking relationships (document→ruleset, ruleset→app) `M`
13. [/] Impact Graph Visualization — Create interactive visualization showing change propagation paths `L` (Navigation & UI implemented)
14. [ ] App Sync Status System — Implement `app_sync_status` table with badges (synced/needs_review/compiling/error) and Supabase Realtime updates `M`
15. [ ] Ruleset API Endpoints — Build `POST /api/brand/compile` and `GET /api/apps/:app_key/sync` endpoints `M`

## Phase 4: Core Applications (6 Apps)

16. [ ] Brand Context Provider — Create shared React context providing rulesets to all apps with subscription to updates `M`
17. [/] **Ask Brand** — Build chat UI with frosted panel, RAG over `brand_document_versions` `L` (Basic UI Shell + Mock Data Implemented)
18. [ ] **Brand Changelog + Impact** — Implement persistent right sidebar showing latest doc edits `M`
19. [/] **Brand-Safe Writing** — Build split view (Draft/Output), diff toggle, rationale chips `L` (Basic UI Shell Implemented)
20. [/] **Template Studio** — Create template type selector, parameter inputs, Gamma API integration `L` (Basic UI Shell Implemented)
21. [/] **PDF Export** — Branded PDF generation from markdown with live preview `L` (Setup Complete)
22. [ ] **Brand Health Intelligence** — Build dashboard with system health, adoption metrics `M`

## Phase 5: Governance & Enterprise (3 Apps)

22. [ ] **Access Control** — Implement 3 roles: `guest` (read-only), `member` (run apps), `admin` (edit Brand Intelligence) via Supabase Auth `M`
23. [ ] **Compliance Review** — Build review inbox, item view with citations + risk flags, approve/request changes/block workflow `M`
24. [ ] **Market Overrides** — Create market selector, override patches (JSON), diff vs global view, market-specific rulesets `L`

## Phase 6: Visual & Advanced (4 Apps)

25. [ ] **Asset Vault (DAM-lite)** — Build grid/list view for assets with tags, collections, provenance metadata, "Used in" references `M`
26. [ ] **Visual Search & Library** — Implement search over tagged assets, filters (style, use-case, mood), metadata-first approach `M`
27. [ ] **Image Generation** — Build guided prompt builder from Visual Codes, Gemini API integration (reference images + 4K output), strictness slider, batch generation, save to Asset Vault with SynthID provenance `L`
28. [ ] **Brand Change Simulator** — Create scenario picker, impacted apps preview, before/after samples per app, "apply changes" (admin only) `L`

## Phase 7: Insights + Polish

29. [ ] Usage Analytics Dashboard — Track document views, app usage, query patterns via `usage_events` table `M`
30. [ ] Audit Log Interface — Build searchable interface for reviewing all changes with filtering `M`
31. [ ] Brand Drift Detection — Implement automated text-based checks comparing content against brand rules `L`
32. [ ] Compliance Scoring Engine — Calculate Brand Consistency Scores (95-100: Excellent, 85-94: Good, 70-84: Fair, <70: Poor) `M`

---

> **MVP Definition**: Phases 1-3 (OS Shell + Brand Intelligence + Translation Layer)
> **Core Value Delivery**: Phases 4-5 (Connected apps with propagation + governance)
> **Full Platform**: Phases 6-7 (Visual tools + insights)
>
> **Dependencies**:
> - Shell (P1) before content (P2)
> - Versioning (P2) before translation (P3)
> - Translation (P3) before apps (P4-6)
> - Asset Vault (P6) before Image Generation and Visual Search
