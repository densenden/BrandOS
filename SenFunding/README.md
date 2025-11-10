# SenFunding - Franchise/Partner Dashboard

Franchise and regional partner management system for SenFunding.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
- Copy `.env.example` to `.env.local`
- Fill in your Supabase credentials

3. Set up the database:
```bash
npm run db:generate
npm run db:push
```

4. Run the development server:
```bash
npm run dev
```

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key (server-side only)
- `SUPABASE_JWT_SECRET` - Supabase JWT secret (server-side only)
- `DATABASE_URL` - PostgreSQL connection string

## Project Structure

- `app/` - Next.js app router pages and API routes
- `lib/` - Utility functions and clients
- `prisma/` - Database schema and migrations
- `components/` - React components

## Features

- Licensee authentication and dashboard
- Region management (admin)
- Customer assignment and tracking
- Lead creation and management
- Metrics and reporting
- CSV export functionality

