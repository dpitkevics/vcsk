# Secrets Management

How to securely handle API keys, tokens, and sensitive data.

## Environment Variables

### Server-Only Secrets

```bash
# .env.local
STRIPE_SECRET_KEY=sk_live_...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
```

**Never** prefix with `NEXT_PUBLIC_` - these stay on server.

### Client-Safe Variables

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

Only public, non-sensitive values use `NEXT_PUBLIC_` prefix.

## Validation

All environment variables are validated at startup:

```typescript
// src/config/env.ts
const envSchema = z.object({
  STRIPE_SECRET_KEY: z.string().startsWith('sk_'),
  // ...
});

export const env = envSchema.parse(process.env);
```

## Accessing Variables

### Server-Side

```typescript
import { env } from '@/config/env';

const apiKey = env.STRIPE_SECRET_KEY; // Server only
```

### Client-Side

```typescript
const publicUrl = process.env.NEXT_PUBLIC_SUPABASE_URL; // Client accessible
```

## Deployment

### Vercel

1. Go to Project Settings → Environment Variables
2. Add each variable
3. Select environment (Production, Preview, Development)
4. Redeploy

### DigitalOcean

1. Go to App → Settings → Environment Variables
2. Add variables
3. Redeploy app

## Best Practices

- **Never commit** `.env.local` to git
- **Validate** all env vars at startup
- **Use different keys** for dev/staging/production
- **Rotate keys** regularly
- **Never log** secrets
- **Use secret managers** for production (AWS Secrets Manager, etc.)

## Forbidden Patterns

```typescript
// FORBIDDEN - Hardcoded secret
const apiKey = 'sk_live_abc123';

// FORBIDDEN - Public secret
const apiKey = process.env.NEXT_PUBLIC_SECRET_KEY;

// FORBIDDEN - Logging secret
console.log('API Key:', process.env.STRIPE_SECRET_KEY);
```

## Key Rotation

1. Generate new key in service dashboard
2. Update environment variable
3. Deploy with new key
4. Verify app works
5. Revoke old key

