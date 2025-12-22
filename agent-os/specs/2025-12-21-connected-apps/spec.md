# Specification: Three Connected Apps

## Goal
Implement three AI-powered applications (Ask Brand, Brand-Safe Writing, Template Studio) that consume the Translation Layer via a shared BrandContextProvider, enabling non-experts to interact with brand intelligence through intuitive interfaces with real-time AI assistance.

## User Stories
- As a team member, I want to ask natural language questions about our brand guidelines so that I can quickly get authoritative answers without reading entire documents.
- As a content creator, I want an AI assistant to improve my writing to align with brand guidelines so that all my content is brand-safe before publishing.

## Specific Requirements

**BrandContextProvider**
- Create `contexts/BrandContext.tsx` wrapping all app routes under `/apps/*`
- Fetch brand documents from mockDocumentContent on mount using useEffect
- Store values, tone, narrative, visualCodes, governance in context state
- Provide `brandContext: BrandContext` to children via React Context
- Include `isLoading` and `error` states for fetch status
- Add `lastSync: Date` timestamp updated on successful fetch
- Expose `refetch()` function for manual refresh

**Translation Layer Sync Indicator**
- Small status badge in top-right corner of each app page
- Three states: synced (green dot), syncing (blue pulse), error (red dot with tooltip)
- Shows "Last synced: [relative time]" on hover
- Uses Badge component with variant based on status
- Click triggers manual refetch via BrandContextProvider

**App 1: Ask Brand Chat Interface**
- Route: `/apps/ask-brand` with dedicated page component
- Chat container with messages list (scrollable, auto-scroll to bottom)
- Each message shows role (user/assistant) with appropriate styling
- User messages: right-aligned, glass-primary background
- Assistant messages: left-aligned, glass-light background with avatar
- Input area: textarea with send button, disabled while streaming
- Streaming responses via `/api/ai/chat` with real-time text append
- Suggested questions panel (collapsible) with 5 pre-defined brand questions
- Conversation history stored in component state (cleared on unmount)

**Ask Brand Message Handling**
- Send button triggers POST to `/api/ai/chat` with messages array and brandContext
- Stream response using ReadableStream reader with TextDecoder
- Append chunks to current assistant message as they arrive
- Show PulseLoader next to assistant message while streaming
- Display error toast if stream fails with retry option
- Clear input after successful send, maintain focus

**App 2: Brand-Safe Writing Interface**
- Route: `/apps/writing` with dedicated page component
- Two-column layout: input (left), output (right) on desktop
- Mobile: stacked layout with input above, output below
- Input: large textarea with placeholder "Paste or write your content here..."
- "Improve Content" button triggers generation, disabled while loading
- Output panel: shows improved content with copy button
- Brand alignment score displayed as circular progress (0-100)

**Brand-Safe Writing AI Flow**
- Click "Improve Content" triggers POST to `/api/ai/generate` with type="brand-safe"
- Simultaneously call type="alignment" to get score and suggestions
- Show Spinner overlay during generation (both calls in parallel)
- Display improved content in output panel with markdown rendering
- Show score as colored badge: green (80+), yellow (50-79), red (<50)
- Suggestions panel below output listing improvement areas
- "Copy Improved" button copies output to clipboard with toast confirmation

**App 3: Template Studio Interface**
- Route: `/apps/templates` with dedicated page component
- Category tabs: Email, Social, Presentation, Document (horizontal scroll on mobile)
- Template cards grid: 2 columns desktop, 1 column mobile
- Each card shows template name, description, preview button
- "Generate New" button opens template generation modal
- Template preview: full-screen modal with rendered template content
- Export options: Copy to clipboard, Download as .md

**Template Generation Modal**
- Triggered by "Generate New" button or "AI Generate" on category
- Form fields: template type (dropdown), context/description (textarea)
- Generate button triggers POST to `/api/ai/generate` with type="template"
- Show loading state with Spinner during generation
- Display generated template in preview area with edit capability
- Save button adds template to category (mock storage)
- Cancel dismisses modal without saving

**Shared UI Patterns**
- All apps use glass-primary for main content areas
- Loading states use Spinner component (md size) centered in content area
- Error states show message with retry button
- Toast notifications for success/error actions
- Mobile: full-width layouts with adequate touch targets (44x44px minimum)
- Desktop: max-width 1200px centered with appropriate padding

**Navigation and Routing**
- Update app/apps/page.tsx cards to link to actual routes instead of console.log
- Use Next.js Link component for navigation to /apps/ask-brand, /apps/writing, /apps/templates
- Each app page includes back button to return to /apps
- Add routes to BottomDock if appropriate for quick access

## Visual Design
No visual assets provided. Design follows existing Phase 1 patterns:

**Glass Styling**
- App containers use `glass-light` for main panels
- Cards and interactive elements use `glass-primary`
- Chat messages use alternating glass variants for visual distinction
- Maintain semi-transparent backgrounds with border-border/50 borders

**Spring Animations**
- Page enter: fadeVariants with springs.smooth
- Message appear: slideUpVariants with staggerItem timing
- Button press: scale(0.97) with springs.snappy
- Modal open/close: scaleVariants with springs.smooth
- Loading states: PulseLoader for streaming, Spinner for blocking operations

**Typography**
- Headers: Inter, font-light, text-2xl for page titles
- Body: Inter, text-sm for descriptions, text-xs for metadata
- Chat messages: text-sm with appropriate line-height
- Code/templates: Fira Code where appropriate

## Existing Code to Leverage

**Anthropic AI Service (lib/ai/anthropic.ts)**
- Provides generateBrandResponse, generateBrandSafeContent, generateTemplateSuggestion, checkBrandAlignment functions
- streamBrandResponse for real-time chat streaming with onChunk callback
- BrandContext interface defines values, tone, narrative, visualCodes, governance structure
- ChatMessage type provides role and content structure for conversations

**API Routes (app/api/ai/)**
- `/api/ai/chat/route.ts` handles streaming chat with ReadableStream response
- `/api/ai/generate/route.ts` handles brand-safe, template, and alignment generation types
- Both routes accept brandContext in request body for brand-aware responses
- Error handling returns JSON with error field and appropriate status codes

**UI Components (components/ui/)**
- Spinner and PulseLoader for loading states with accessibility labels
- Skeleton components for content loading placeholders
- Badge component for status indicators with multiple variants
- Button component for actions with disabled state support

**Motion Configs (lib/motion.ts)**
- springs.smooth for page transitions and modals
- staggerContainer/staggerItem for list animations in chat messages
- fadeVariants for page enter/exit transitions
- cardHoverVariants for interactive card elements

**Mock Data Structure (lib/mockData.ts)**
- mockApps includes app definitions with dependencies array
- Extend with mockDocumentContent for BrandContext initial data
- insightsPlaceholders.topQuestions provides suggested questions for Ask Brand

## Out of Scope
- Real database storage for conversations or templates (use component state and localStorage)
- User authentication and session management
- Multi-user conversation history or shared templates
- Real-time collaboration features
- Template versioning or rollback
- Advanced template editing (rich text, drag-and-drop)
- Voice input for chat or writing
- Image generation or visual asset creation
- PDF export for templates (only markdown/text copy)
- Rate limiting UI (handled server-side only)
