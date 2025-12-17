# Tech Stack

> Base stack defined in [agent-os/standards/global/tech-stack.md](../standards/global/tech-stack.md). This file covers BrandOS-specific additions only.

## Core Stack (from standards)

- **Framework**: Next.js 14+ (App Router) + React 18+ + TypeScript strict
- **Styling**: Tailwind CSS + shadcn/ui (New York style)
- **Database**: PostgreSQL via Supabase (extending existing SenDev database)
- **Auth**: Supabase Auth
- **Testing**: Vitest + Playwright
- **Deployment**: Vercel → brandos.sen.studio

## BrandOS-Specific Additions

### Database Schema Extensions

Extending the existing SenDev database with:

```
brand_documents        — Canonical brand files (slug: tone|visual-codes|narrative|values|governance)
brand_document_versions — Version history with content_md, change_summary, version number
brand_rulesets         — Compiled JSON rulesets (tone_rules|visual_rules|prompt_specs|template_tokens)
brand_dependencies     — Dependency graph edges (from_type/id → to_type/id)
app_instances          — Registered apps (ask_brand|brand_writing|template_studio|...)
app_sync_status        — Per-app sync state (synced|needs_review|compiling|error)
audit_events           — All changes (actor, action, payload_json, timestamp)
usage_events           — App usage tracking (app_key, event_type, metadata_json)
```

### API Endpoints

```
GET  /api/brand/docs              — List all brand documents
GET  /api/brand/docs/:slug        — Get document with current version
POST /api/brand/docs/:slug/version — Create new version (requires change_summary)
POST /api/brand/compile           — Compile rulesets, returns impacted apps
GET  /api/brand/impact/latest     — Get latest changes and impacts
GET  /api/apps                    — List all apps with sync status
POST /api/apps/:app_key/sync      — Trigger app sync
```

### Real-time

- Supabase Realtime (WebSocket) for sync status badges
- Subscribe to `app_sync_status` changes for live UI updates

### AI Integration

- **LLM**: OpenAI API (GPT-4) for Ask Brand queries
- **Embeddings**: OpenAI embeddings over `brand_document_versions` for RAG
- **Image Gen**: Gemini API (`gemini-2.5-flash-image` / `gemini-3-pro-image-preview`) for brand-safe image generation (Phase 6)
- **Deck/Doc Gen**: Gamma API for Template Studio (Phase 4)

### Gemini API Integration (Image Generation)

```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent

Models:
- gemini-2.5-flash-image     — Fast, general purpose
- gemini-3-pro-image-preview — Pro, 4K, up to 14 reference images

Key params:
- contents           ← Prompt + optional reference images from Asset Vault
- response_modalities ← ["IMAGE"] or ["TEXT", "IMAGE"]
- imageConfig.aspectRatio ← 1:1 | 3:4 | 4:3 | 9:16 | 16:9 | 21:9
- imageConfig.resolution  ← 1K | 2K | 4K (pro only)

BrandOS integration:
- Inject Visual Codes into prompt (style, mood, constraints)
- Feed brand reference images for consistency
- Store SynthID watermark metadata for provenance
```

### Gamma API Integration (Template Studio)

```
POST https://public-api.gamma.app/v1.0/generations

Key mappings from BrandOS:
- inputText        ← Template content from Brand Intelligence
- format           ← presentation | document | webpage | social
- textOptions.tone ← Tone ruleset values
- textOptions.audience ← User input from Template Studio
- imageOptions.style   ← Visual Codes ruleset
- additionalInstructions ← Brand constraints (max 2k chars)
- exportAs         ← pdf | pptx
```

### Design System

- **Typography**: Inter (primary), Fira Code (diffs/code)
- **Palette**: Black/white base + Studio Sen accents (#6B3E52 mauve, #F97316 orange)
- **Glass**: `backdrop-blur-xl` + `rgba(255,255,255,0.1)` backgrounds
- **Animations**: Framer Motion for microanimations (icon lift, preview pop, screen snap, modal spring, badge pulse)

### Design Tokens

Import from existing SenDev repository:
```
Source: /Users/densen/Dropbox/sen_dev/sen_dev/
Target: /packages/design-tokens/
```

### File Structure

```
app/
├── (os)/                  # OS shell routes (layout with navigation)
│   ├── page.tsx           # Homescreen
│   ├── files/             # File browser for Brand Intelligence
│   └── apps/              # Individual app routes
│       ├── ask-brand/
│       ├── writing/
│       ├── templates/
│       └── ...            # 12 apps total
└── api/
    ├── brand/             # Brand docs + compile + impact
    └── apps/              # App sync endpoints
components/
├── os/                    # Shell, app-grid, file-browser, modal-editor
└── ui/                    # shadcn/ui components
lib/
├── db/                    # Prisma client + queries
├── translation/           # Ruleset compiler
├── impact/                # Dependency graph logic
└── brand-context/         # Shared brand provider for apps
```
