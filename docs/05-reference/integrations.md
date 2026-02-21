# Integrations Reference

Complete guide to all available integrations.

## Supabase

**Setup:** Configured in setup wizard

**Usage:**

```typescript
// Server-side
import { createClient } from '@/lib/supabase/server';
const supabase = await createClient();

// Client-side
import { createClient } from '@/lib/supabase/client';
const supabase = createClient();
```

**Features:**
- Authentication
- Database (PostgreSQL)
- Storage
- Real-time subscriptions

**Documentation:** See Supabase docs for detailed usage.

## Stripe

**Setup:** Add `STRIPE_SECRET_KEY` to environment variables

**Usage:**

```typescript
import { createCheckoutSession } from '@/lib/stripe/checkout';

const session = await createCheckoutSession({
  priceId: 'price_...',
  userId: user.id,
  successUrl: 'https://...',
  cancelUrl: 'https://...',
});
```

**Features:**
- Payment processing
- Subscriptions
- Webhooks
- Customer management

## Resend

**Setup:** Add `RESEND_API_KEY` to environment variables

**Usage:**

```typescript
import { sendEmail } from '@/lib/email/templates';

await sendEmail({
  to: 'user@example.com',
  subject: 'Welcome',
  html: '<h1>Welcome!</h1>',
});
```

**Features:**
- Transactional emails
- Email templates
- React Email support

## PostHog

**Setup:** Add `POSTHOG_KEY` and `POSTHOG_HOST` to environment variables

**Usage:**

```typescript
import { trackEvent, identifyUser } from '@/lib/analytics/client';

trackEvent('button_clicked', { button: 'signup' });
identifyUser(userId, { email, name });
```

**Features:**
- Event tracking
- User identification
- Feature flags
- Session replay

## Adding New Integrations

See `docs/03-updating/adding-integrations.md` for guide.

## Environment Variables

All integrations require environment variables. See `.env.local.example` for required variables.

## Best Practices

- Store API keys in environment variables
- Never commit secrets to git
- Use different keys for dev/staging/prod
- Rotate keys regularly
- Monitor API usage

