# Project Structure

Understanding your project's organization helps you build features faster.

## Directory Overview

```
your-project/
├── .cursor/
│   └── rules/          # AI coding rules (auto-read by Cursor)
├── docs/                # Complete documentation
├── src/
│   ├── app/             # Next.js App Router pages
│   ├── components/      # React components
│   ├── services/        # Business logic
│   ├── repositories/    # Data access
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Infrastructure clients
│   ├── validators/      # Zod schemas
│   ├── types/           # TypeScript types
│   └── utils/           # Utility functions
└── public/              # Static assets
```

## Key Directories Explained

### `src/app/`
Next.js App Router pages. Each folder becomes a route:
- `app/page.tsx` → `/`
- `app/about/page.tsx` → `/about`
- `app/(marketing)/` → Route group (doesn't affect URL)

### `src/components/`
- `ui/` - UI Kit components (Button, Input, Card, etc.)
- `sections/` - Pre-built page sections (Hero, Features, etc.)
- `layouts/` - Layout components (Navbar, Footer, etc.)

### `src/services/`
Business logic layer. Services orchestrate operations:
- `auth.service.ts` - Authentication logic
- `billing.service.ts` - Payment/subscription logic

### `src/repositories/`
Data access layer. Repositories handle all database operations:
- `user.repository.ts` - User data operations

### `src/lib/`
Infrastructure clients:
- `supabase/` - Supabase client setup
- `stripe/` - Stripe integration
- `email/` - Resend email client

## Adding New Features

1. **New page?** → Create in `src/app/`
2. **New component?** → Add to `src/components/`
3. **New data operation?** → Add repository method
4. **New business logic?** → Add service method

See `docs/02-building/` for detailed guides.

