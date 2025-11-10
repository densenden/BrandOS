# Franchise Partner Dashboard - User Guide

## Overview

The Franchise Partner Dashboard enables licensees (franchise and regional partners) to view and manage their assigned customers and leads through a dedicated, secure interface. Administrators can define regions and assign them to licensees, ensuring proper customer distribution and data isolation.

## User Roles

### Licensee (Franchise Partner)
- View dashboard with performance metrics
- See assigned customers with filtering and search
- Export customer data as CSV
- Create and manage leads
- View only their own data (strict data isolation)

### Admin
- Manage regions (create, edit, delete)
- Assign regions to licensees
- Full access to all customer and lead data
- Manage licensee accounts

## Getting Started

### For Licensees

1. **Login**
   - Navigate to `/partner-login`
   - Enter your email and password
   - You will be redirected to your dashboard

2. **Dashboard**
   - View key metrics:
     - Total leads count
     - Conversion rate (leads to customers)
     - Total revenue
     - Average package value
   - Quick actions to view customers or create leads

3. **View Customers**
   - Click "Customers" in navigation
   - Filter by:
     - Month (assigned date)
     - Status (active, inactive)
     - Search by name, company, or email
   - Export data as CSV

4. **Manage Leads**
   - Click "Leads" in navigation
   - View all your assigned leads
   - Click "Create New Lead" to add a lead
   - Fill in lead details (name, company, email, phone, notes)
   - Lead is automatically assigned to you

### For Admins

1. **Manage Regions**
   - Navigate to `/admin/regions`
   - Click "Create Region"
   - Enter:
     - Name (e.g., "Frankfurt Region")
     - Type (postal_code_range, city, or state)
     - Definition (e.g., "60xxx-64xxx" or "Frankfurt am Main")
   - Regions can be edited or deleted

2. **Assign Regions to Licensees**
   - Navigate to `/admin/licensees`
   - Select a licensee from the dropdown
   - Select a region from the dropdown
   - Click "Assign Region"
   - Note: V1 allows one region per licensee (will replace existing assignment)

## Region Types

### Postal Code Range
- Format: `60xxx-64xxx`
- Matches customers by postal code prefix
- Example: Covers postal codes 60000-64999

### City
- Format: `Frankfurt am Main`
- Exact match on customer city field
- Case-insensitive matching

### State
- Format: `Hessen`
- Matches customers in the specified state
- Simplified matching (can be enhanced)

## Customer Assignment

Customers are assigned to licensees in three ways:

1. **Automatic Assignment**
   - Based on customer postal code or city
   - Matches against licensee's assigned region
   - Happens when customer is created or updated

2. **Manual Assignment**
   - Admin can manually assign customers to licensees
   - Useful for out-of-region acquisitions

3. **Acquisition-Based Assignment**
   - When a licensee creates a lead
   - If lead converts to customer, automatically assigned to that licensee

## Data Isolation

Critical security feature:
- Licensees can ONLY see their assigned customers and leads
- No cross-licensee data visibility
- Enforced at API level for security
- Admins have full visibility

## Export Functionality

### CSV Export
- Available in customer list view
- Click "Export CSV" button
- Downloads file with:
  - Customer details (name, company, email, phone, status, revenue, assigned date)
  - Summary metrics (total leads, conversion rate, total revenue, avg package value)
- Respects current filters (month, status, search)

## API Endpoints

### Licensee Endpoints
```
GET  /api/licensee/dashboard/metrics
GET  /api/licensee/customers
GET  /api/licensee/customers/export
GET  /api/licensee/leads
POST /api/licensee/leads
```

### Admin Endpoints
```
GET    /api/admin/regions
POST   /api/admin/regions
GET    /api/admin/regions/:id
PUT    /api/admin/regions/:id
DELETE /api/admin/regions/:id
GET    /api/admin/licensees
GET    /api/admin/licensees/:userId/regions
POST   /api/admin/licensees/:userId/regions
```

## Database Schema

### Tables
- `users` - Extended with Licensee role
- `regions` - Region definitions
- `user_regions` - Licensee-region assignments
- `leads` - Extended with licenseeId
- `customers` - Extended with licenseeId and assignedAt

### Key Relationships
- User → UserRegion → Region (many-to-many)
- User → Leads (one-to-many as licensee)
- User → Customers (one-to-many as licensee)

## Environment Setup

Required environment variables (`.env.local`):
```bash
NEXT_PUBLIC_SUPABASE_URL=https://utbsrmgaumtcekhjxhsa.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
SUPABASE_JWT_SECRET=<your-jwt-secret>
DATABASE_URL=<your-database-url>
```

## Development

### Run Development Server
```bash
npm run dev
```

### Run Tests
```bash
npm test
```

### Build for Production
```bash
npm run build
```

### Database Commands
```bash
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run migrations
npm run db:studio    # Open Prisma Studio
```

## Design System

### Typography
- Body: Inter (sans-serif)
- Headlines: Major Mono Display (monospace)

### Colors
- Background: White #FFFFFF
- Light Gray: #F5F5F5
- Medium Gray: #E0E0E0
- Text: Black #000000
- Accent: Gold #D7A94B

### Responsive Breakpoints
- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## Troubleshooting

### Cannot Login
- Verify Supabase credentials in `.env.local`
- Check user role is set to "Licensee" in database
- Ensure user exists in Supabase Auth

### No Customers Showing
- Verify licensee has been assigned a region
- Check if customers exist with matching postal codes/cities
- Ensure customer assignedAt date is set

### Export Not Working
- Check browser console for errors
- Verify API endpoint is accessible
- Ensure licensee has customers to export

### Region Assignment Fails
- Verify user role is "Licensee"
- Check region exists in database
- Ensure only one region per licensee (V1 limitation)

## Support

For issues or questions:
1. Check this documentation
2. Review error messages in browser console
3. Check server logs for API errors
4. Verify database state in Prisma Studio

## Version History

### V1.0 (Current)
- Licensee login and dashboard
- Customer list with filtering and export
- Lead creation and management
- Admin region management
- Admin licensee-region assignment
- One region per licensee
- Automatic, manual, and acquisition-based customer assignment
- Strict data isolation
- Responsive design

### Future Enhancements
- Multi-region support per licensee
- Advanced analytics and benchmarking
- Commission tracking
- Licensee communication features
- Mobile app
- Offline functionality

## License

Proprietary - All rights reserved
