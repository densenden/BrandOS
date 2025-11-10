# Specification: Franchise/Partner-Dashboard

## Goal
Enable franchise and regional partners (licensees) to view and manage their assigned customers and leads through a dedicated dashboard, providing real-time visibility into their region's performance metrics while maintaining data isolation between licensees.

## User Stories
- As a licensee, I want to see all customers assigned to my region so that I can track my business performance and manage my relationships
- As a licensee, I want to create leads and have them automatically assigned to me so that I can actively acquire new customers
- As an admin, I want to define regions and assign them to licensees so that I can manage the franchise network and ensure proper customer distribution

## Specific Requirements

**Licensee Authentication & Access**
- Create new user role "Licensee" in authentication system (Supabase Auth or NextAuth.js)
- Implement separate login area at `/partner-login` or subdomain (e.g., partner.foerderwerk.org)
- Use same authentication system as admin but with role-based access control
- Licensees should only access their own dashboard, not admin areas
- Session management and security should match existing admin authentication patterns

**Region Management**
- Create new `regions` table in database with fields: id, name, type (postal_code_range, city, state), definition (JSON or text), created_at, updated_at
- Support three region definition formats: postal code ranges (e.g., "60xxx-64xxx"), cities (e.g., "Frankfurt am Main"), and states (e.g., "Hessen")
- Admin interface in `/admin` to create, edit, and delete regions
- Admin interface to assign one region per licensee in V1 (extendable to multiple regions later)
- Store licensee-region relationship in `users` table or junction table

**Customer Assignment Logic**
- Extend `customers` table with `licensee_id` foreign key field
- Implement automatic assignment: match customer postal code or city to licensee's region definition
- Allow manual assignment by admins through admin dashboard
- Support acquisition-based assignment: when licensee creates lead, assign resulting customer to that licensee
- Licensees see only customers where `licensee_id` matches their user ID

**Licensee Dashboard**
- Create new route `/partner-login/dashboard` (or subdomain equivalent) accessible only to Licensee role
- Display key metrics: total leads count, conversion rate (leads to customers), total revenue, average package value
- Show customer list table with columns: name, company, contact (email/phone), status, revenue, assigned date
- Implement filtering by month, status (lead, customer, active, etc.), and search by name/company
- Add export functionality: CSV/Excel export of customer list and metrics
- Use real-time or near real-time data (15-60 minute sync acceptable if real-time not feasible)
- Follow existing admin dashboard design patterns and component structure

**Lead Management for Licensees**
- Allow licensees to create new leads through form in their dashboard
- Automatically assign created leads to the creating licensee (set `licensee_id` on lead)
- New leads visible to admins in lead pool for review and potential reassignment
- Follow same lead workflow as public site: initial contact → workshop → order status
- Admins can reassign leads between licensees through admin dashboard
- Extend `leads` table with `licensee_id` foreign key field

**Data Isolation & Permissions**
- Licensees have view-only access to customer data (no editing of status, contract terms, or core fields)
- Licensees cannot see other licensees' customers (strict data isolation)
- Licensees can create leads but cannot edit existing leads created by others
- Implement row-level security or query filtering based on `licensee_id` in all data queries
- Use same database tables as admin system but filter by licensee assignment

**Integration with Existing Systems**
- Extend existing `users` table to support "Licensee" role (add to role enum or user_roles table)
- Reuse existing lead list components from `/admin/leads` for licensee dashboard
- Reuse existing customer list components from `/admin/customers` for licensee dashboard
- Reuse existing filter/search functionality from admin dashboard
- Reuse existing CSV/Excel export functionality from admin system
- Maintain data consistency: same lead and customer tables used by both admin and licensee systems

**Admin Region Management Interface**
- Add region management section to `/admin` dashboard
- Create form to define new regions: name, type (dropdown: postal_code_range, city, state), definition value
- Display list of existing regions with edit/delete actions
- Create interface to assign regions to licensees: select licensee, select region, save assignment
- Show which regions are assigned to which licensees in admin view
- Validate region definitions (e.g., postal code format, city name exists)

**Design & UI Consistency**
- Follow existing design system: Inter font for body, Major Mono Display for headlines, gold accent color #D7A94B
- Use shadcn/ui components (New York style) consistent with admin dashboard
- Apply Tailwind CSS with existing color palette: white #FFFFFF, light gray #F5F5F5, medium gray #E0E0E0, black #000000
- Maintain responsive design: mobile-first approach, single-column on mobile
- Use Material Icons (thin style) for consistency, no emojis
- Ensure accessibility: WCAG 2.1 AA compliance, contrast ≥ 4.5, keyboard navigation

**Database Schema Extensions**
- Add `licensee_id` foreign key to `leads` table referencing `users.id` where role is Licensee
- Add `licensee_id` foreign key to `customers` table referencing `users.id` where role is Licensee
- Create new `regions` table: id (primary key), name (text), type (enum: postal_code_range, city, state), definition (text or JSON), created_at, updated_at
- Create `user_regions` junction table: user_id, region_id, assigned_at (for future multi-region support, but V1 uses one region per licensee)
- Add indexes on `licensee_id` columns in `leads` and `customers` tables for query performance
- Add timestamps (created_at, updated_at) to all new tables following existing conventions

## Visual Design

**`planning/visuals/Screenshot 2025-11-09 at 09.54.49.png`**
- Typography reference showing Inter font usage for body text
- Color palette reference indicating gold accent color (#D7A94B) usage
- Mood board style guide for dashboard interface design
- Layout structure showing clean, minimal design approach
- Use as reference for overall visual style and color application

**`planning/visuals/Screenshot 2025-11-09 at 09.55.12.png`**
- Additional typography and color palette reference
- Design direction for headline typography (Major Mono Display style)
- Mood board elements showing professional, clean aesthetic
- Use as reference for maintaining design consistency with existing system
- Apply visual style to licensee dashboard while keeping it distinct from admin dashboard

## Existing Code to Leverage

**Admin Dashboard Structure (`/admin`)**
- Follow existing admin dashboard route structure and layout patterns
- Reuse dashboard layout components, navigation structure, and page organization
- Reference existing admin authentication and authorization patterns
- Use same data fetching patterns (TanStack Query for server state)
- Apply existing error handling and loading state patterns

**Lead Management Components (`/admin/leads`)**
- Reuse lead list table component structure and styling
- Reference lead filtering and search functionality implementation
- Use same lead status management and workflow logic
- Apply existing lead form components for licensee lead creation
- Reuse lead export functionality (CSV/Excel generation)

**Customer Management Components (`/admin/customers`)**
- Reuse customer list table component with columns and sorting
- Reference customer detail view patterns (if applicable)
- Use same customer filtering and search implementation
- Apply existing customer status management logic
- Reuse customer export functionality

**Authentication & Authorization System**
- Extend existing role-based access control (RBAC) implementation
- Add "Licensee" role to existing role enum or user_roles table
- Reuse existing authentication middleware and session management
- Apply same security patterns (2FA support if implemented for admin)
- Use existing protected route patterns for licensee dashboard

**Filter, Search, and Export Functionality**
- Reuse existing filter component implementations (date range, status dropdown, etc.)
- Reference search input component and search logic
- Use existing CSV/Excel export utility functions
- Apply same filter state management patterns (React Context or Zustand)
- Reuse existing pagination and sorting logic

## Out of Scope
- Cross-licensee visibility: Licensee A cannot see Licensee B's customers or data
- Licensee-to-licensee communication: No chat, messaging, or communication features between licensees
- Complex commission/royalty calculation: No automated commission tracking or royalty payment system
- Full onboarding/training LMS: No learning management system for licensee training
- Multi-region management per licensee: V1 supports only one region per licensee (extendable later)
- Native/mobile app: Web portal only, no iOS or Android applications
- Custom geographic territories (polygons): No complex geographic boundary definitions, keep simple formats
- Offline functionality: No offline mode or data synchronization for offline use
- Licensee profile management: Licensees cannot edit their own profile information (admin-managed)
- Advanced analytics: No drill-down analytics, benchmarking, or advanced reporting beyond basic metrics

