# Tech Stack

## Overview
SenFunding uses a modern, type-safe full-stack architecture built on Next.js with Supabase for authentication and PostgreSQL database. The stack prioritizes developer experience, type safety, and production-ready scalability.

## Frontend

### Framework & Runtime
- **Framework:** Next.js 16.0.1 with App Router
- **Language:** TypeScript 5.9.3 (strict mode enabled)
- **Runtime:** Node.js 20+
- **Package Manager:** npm

### UI & Styling
- **React:** React 19.2.0 with React DOM 19.2.0
- **CSS Framework:** Tailwind CSS 4.1.17
- **Component Library:** shadcn/ui (New York style) - custom components built on Radix UI primitives
- **Animations:** Framer Motion 12.23.24, tailwindcss-animate 1.0.7

### State Management
- **Server State:** TanStack Query (React Query) 5.90.7 for API data fetching, caching, and synchronization
- **Client State:** Zustand 5.0.8 for lightweight global state
- **React Context:** For theme, authentication context, and feature-specific state

### Design System
- **Typography:**
  - Body text: Inter (sans-serif)
  - Headlines: Major Mono Display (monospace, display)
- **Color Palette:**
  - White: #FFFFFF
  - Light Gray: #F5F5F5
  - Medium Gray: #E0E0E0
  - Black: #000000
  - Accent Gold: #D7A94B
- **Design Philosophy:** Clean, minimal, professional aesthetic with gold accents for emphasis
- **Icons:** Material Icons (thin style) - no emojis
- **Accessibility:** WCAG 2.1 AA compliance, contrast ratio 4.5:1 minimum, full keyboard navigation

## Backend

### Database & ORM
- **Database:** PostgreSQL via Supabase
- **ORM:** Prisma 6.19.0 (@prisma/client, prisma CLI)
- **Connection:** Direct PostgreSQL connection via DATABASE_URL
- **Migration Strategy:** Prisma Migrate for schema changes

### Authentication
- **Provider:** Supabase Auth (@supabase/supabase-js 2.80.0, @supabase/ssr 0.7.0)
- **Strategy:** Server-side authentication with JWT verification
- **Roles:** Admin, Team-User, Licensee (role-based access control)
- **Security:** Row-level security at database queries, server-side session validation
- **Session Management:** Secure HTTP-only cookies via Supabase SSR

### API Architecture
- **Pattern:** Next.js API Routes (App Router /app/api structure)
- **Authentication Middleware:** Custom requireAuth utility in /lib/auth.ts
- **REST Conventions:** Standard HTTP methods (GET, POST, PUT, DELETE)
- **Response Format:** JSON with consistent error structure
- **Validation:** Server-side validation on all endpoints

## Testing & Quality

### Testing Framework
- **Unit/Integration Tests:** Vitest 4.0.8 with @vitejs/plugin-react 5.1.0
- **Component Testing:** @testing-library/react 16.3.0, @testing-library/jest-dom 6.9.1
- **DOM Environment:** jsdom 27.1.0
- **E2E Testing:** Playwright 1.56.1 (configured but minimal coverage in V1)

### Test Coverage (V1)
- Database models: 5 tests
- API endpoints: 5 tests
- UI components: 5 tests
- Total: 15 tests passing

### Code Quality
- **Type Checking:** TypeScript strict mode, run tsc --noEmit in CI
- **Linting:** ESLint (Next.js default config)
- **Formatting:** Prettier with 2-space indentation, single quotes
- **Pre-commit Hooks:** None currently configured (future enhancement)

## Development Tools

### Environment Management
- **Environment Files:**
  - .env.local (local development, gitignored)
  - .env.example (template with placeholders)
  - .env (production secrets, gitignored)
- **Required Environment Variables:**
  - NEXT_PUBLIC_SUPABASE_URL
  - NEXT_PUBLIC_SUPABASE_ANON_KEY
  - SUPABASE_SERVICE_ROLE_KEY
  - SUPABASE_JWT_SECRET
  - DATABASE_URL

### Build & Development
- **Dev Server:** next dev (hot reload, fast refresh)
- **Production Build:** next build (optimized static generation where possible)
- **Start:** next start (production server)
- **Database Commands:**
  - db:generate - Prisma client generation
  - db:push - Push schema changes to database
  - db:migrate - Run Prisma migrations
  - db:studio - Visual database browser

## Deployment & Infrastructure

### Hosting (Recommended)
- **Frontend/Full-stack:** Vercel (optimal for Next.js)
- **Database:** Supabase (managed PostgreSQL)
- **Environment Variables:** Vercel environment variables dashboard
- **Domain:** Custom domain configuration via Vercel

### CI/CD
- **Platform:** GitHub Actions (recommended, not yet configured)
- **Build Pipeline:**
  1. Install dependencies (npm ci)
  2. Type check (tsc --noEmit)
  3. Lint (npm run lint)
  4. Run tests (npm test)
  5. Build (npm run build)
  6. Deploy to Vercel

### Monitoring & Analytics
- **Application Monitoring:** Vercel Analytics (recommended)
- **Error Tracking:** Sentry (future enhancement)
- **Performance Monitoring:** Vercel Speed Insights (recommended)

## Security Considerations

### Authentication & Authorization
- Server-side JWT verification for all protected routes
- Role-based access control (Admin, Licensee)
- Separate login areas (/admin vs /partner-login)
- Session management via secure HTTP-only cookies

### Data Protection
- Row-level filtering in all database queries (data isolation by licenseeId)
- No direct database access from client
- All mutations through authenticated API routes
- Input validation on server side

### Environment Security
- All secrets in environment variables (never committed to git)
- Separate service role key for admin operations
- Public keys safe for client-side use (NEXT_PUBLIC_* prefix)

## Performance Optimizations

### Database
- Indexes on all foreign keys (licenseeId, regionId, userId)
- Indexes on frequently queried fields (postalCode, city)
- Efficient Prisma queries with select/include to minimize data transfer
- Pagination for large datasets

### Frontend
- Static generation for public pages where possible
- Server-side rendering for protected pages with data requirements
- Lazy loading for large components
- TanStack Query caching for API responses

### Build Optimizations
- Next.js automatic code splitting
- Image optimization via next/image (when applicable)
- Minification and tree shaking in production builds

## Third-Party Services

### Current Services
- **Supabase:** Authentication, PostgreSQL database hosting
- **Vercel:** Recommended for deployment and hosting

### Future Services (Not Yet Integrated)
- **Email:** SendGrid or Resend for transactional emails
- **Payments:** Stripe for commission payouts and royalty collection
- **Analytics:** Google Analytics for user behavior tracking
- **Monitoring:** Sentry for error tracking and performance monitoring

## File Organization

### Project Structure
```
/app
  /api                 # API routes (admin, licensee endpoints)
  /admin               # Admin dashboard pages
  /partner-login       # Licensee authentication and dashboard
  layout.tsx           # Root layout
  page.tsx             # Homepage

/components            # Reusable UI components (shadcn/ui based)

/lib
  auth.ts             # Authentication utilities
  customer-assignment.ts  # Customer assignment logic
  prisma.ts           # Prisma client singleton

/prisma
  schema.prisma       # Database schema definition

/tests
  /db                 # Database model tests
  /api                # API endpoint tests
  /ui                 # UI component tests

/agent-os             # Product documentation and standards
  /product            # Mission, roadmap, tech stack
  /specs              # Feature specifications
  /standards          # Coding standards and conventions
```

### Naming Conventions
- Files/Folders: kebab-case (user-profile.tsx, api-client.ts)
- Components/Types: PascalCase (UserProfile, ApiResponse)
- Variables/Functions: camelCase (isLoading, fetchUserData)
- Constants: UPPER_SNAKE_CASE (API_BASE_URL, MAX_RETRIES)

### Import Strategy
- Absolute imports with @ alias (@/components/ui/button)
- Path alias configured in tsconfig.json
- Avoid relative imports (../../components)

## Dependencies Overview

### Core Dependencies
- next: 16.0.1
- react: 19.2.0
- typescript: 5.9.3
- @prisma/client: 6.19.0
- @supabase/supabase-js: 2.80.0
- tailwindcss: 4.1.17
- @tanstack/react-query: 5.90.7

### Development Dependencies
- vitest: 4.0.8
- @playwright/test: 1.56.1
- @testing-library/react: 16.3.0

### Total Package Count
- Production dependencies: ~15
- Development dependencies: ~6
- Total: ~21 packages (intentionally minimal)

## Version Control

### Git Workflow
- Main branch: main
- Feature branches: feature/feature-name
- Commit messages: Short, imperative, list all changes

### Ignored Files
- node_modules/
- .next/
- .env, .env.local (all environment files except .env.example)
- *.log
- coverage/
- .DS_Store

## Notes

### Design Decisions
- Next.js App Router chosen for modern React Server Components support
- Supabase for unified auth and database solution (reduces complexity)
- Prisma for type-safe database queries and excellent TypeScript integration
- TanStack Query for robust server state management with caching
- Minimal dependencies to reduce maintenance burden and attack surface

### Upgrade Path
- Next.js follows semantic versioning, regular patch updates recommended
- React 19 is latest stable (released 2024)
- Prisma actively maintained, monthly releases typical
- Monitor Supabase changelog for auth/database updates

### Known Limitations
- No offline support in V1 (web-only, requires internet connection)
- Single database instance (Supabase limits based on plan)
- No native mobile apps (responsive web only)
- Email notifications not yet implemented (manual process)
