# Environment Variables

This document describes the configurable environment variables for the SenFunding application.

## Application Configuration

These variables allow you to customize branding and contact information throughout the application.

### NEXT_PUBLIC_APP_NAME
- **Type:** String
- **Default:** `SenFunding`
- **Description:** The application name displayed throughout the site (navigation, footer, email templates, page titles)
- **Usage:** Public - accessible in both client and server components

### NEXT_PUBLIC_APP_EMAIL
- **Type:** String (email address)
- **Default:** `dev@sen.studio`
- **Description:** Primary contact email address displayed in footer, emails, and contact forms
- **Usage:** Public - accessible in both client and server components

### NEXT_PUBLIC_APP_DOMAIN
- **Type:** String (domain without protocol)
- **Default:** `foerderwerk.de`
- **Description:** Application domain used for email sender addresses
- **Usage:** Public - accessible in both client and server components

## Configuration File

All configuration is centralized in `/lib/config.ts`:

```typescript
import { config } from '@/lib/config'

// Use the full config object
config.appName        // => "SenFunding"
config.appEmail       // => "dev@sen.studio"
config.appDomain      // => "foerderwerk.de"
config.emailFrom      // => "SenFunding <noreply@foerderwerk.de>"
config.emailMeetingsFrom // => "SenFunding Meetings <noreply@foerderwerk.de>"

// Or import individual constants
import { APP_NAME, APP_EMAIL, APP_DOMAIN } from '@/lib/config'
```

## Usage Examples

### In Server Components (layout.tsx)
```typescript
import { APP_NAME } from '@/lib/config'

export const metadata: Metadata = {
  title: `${APP_NAME} - Förderung trifft Innovation`,
}
```

### In Client Components (navigation.tsx)
```typescript
'use client'
import { APP_NAME } from '@/lib/config'

export default function Navigation() {
  return (
    <span>{APP_NAME}</span>
  )
}
```

### In API Routes (schedule-meeting/route.ts)
```typescript
import { config } from '@/lib/config'

await resend.emails.send({
  from: config.emailFrom,
  to: config.appEmail,
  subject: `Contact from ${config.appName}`,
})
```

### In Email Templates (resend.ts)
```typescript
import { config } from '@/lib/config'

html: `
  <h1>Welcome to ${config.appName}</h1>
  <p>Contact us: ${config.appEmail}</p>
`
```

## White-Labeling

To rebrand the application for a different organization:

1. Update `.env.local`:
```env
NEXT_PUBLIC_APP_NAME=YourCompanyName
NEXT_PUBLIC_APP_EMAIL=contact@yourcompany.com
NEXT_PUBLIC_APP_DOMAIN=yourcompany.com
```

2. Replace logo files in `/public`:
   - `logo-white.svg` (white version for dark backgrounds)
   - `logo-dark.svg` (dark version for light backgrounds)

3. Restart the development server to reload environment variables

## Files Using Configuration

The following files import and use the configuration:

- `/app/layout.tsx` - Page title metadata
- `/app/_components/navigation.tsx` - Logo alt text and brand name
- `/app/_components/footer.tsx` - Contact email and copyright
- `/lib/resend.ts` - Email sender addresses and branding
- `/app/api/schedule-meeting/route.ts` - Meeting notification emails

## Notes

- Environment variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Changes to `.env.local` require a server restart
- The configuration object provides computed values like `emailFrom` and `emailMeetingsFrom`
- All instances of hardcoded "SenFunding" have been replaced with the config variable
