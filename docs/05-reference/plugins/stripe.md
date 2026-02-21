# Stripe Integration Plugin

## What This Plugin Provides

Complete payment processing with Stripe, including checkout sessions, webhooks, and billing portal.

## Generated Files

```
src/lib/stripe/
├── client.ts          # Stripe client instance
└── checkout.ts        # Checkout session helpers

src/app/api/webhooks/stripe/
└── route.ts           # Webhook handler
```

## Environment Variables Required

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...  # For webhook verification
```

## Usage Patterns

### Creating a Checkout Session

```typescript
'use server';
import { createCheckoutSession } from '@/lib/stripe/checkout';

export async function startCheckout(priceId: string) {
  const session = await createCheckoutSession({
    priceId,
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    metadata: {
      userId: 'user-123',
    },
  });

  return session.url; // Redirect user to this URL
}
```

### Handling Webhooks

The webhook handler is already set up. Add your business logic in the switch statement:

```typescript
// src/app/api/webhooks/stripe/route.ts
switch (event.type) {
  case 'checkout.session.completed':
    const session = event.data.object;
    // Update user subscription in database
    await updateUserSubscription(session.customer);
    break;

  case 'customer.subscription.updated':
    // Handle subscription changes
    break;
}
```

### Billing Portal

```typescript
'use server';
import { createPortalSession } from '@/lib/stripe/checkout';

export async function openBillingPortal(customerId: string) {
  const session = await createPortalSession(
    customerId,
    `${process.env.NEXT_PUBLIC_APP_URL}/settings`
  );

  return session.url;
}
```

## Setup Steps

### Step 1: Get Your API Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Navigate to **Developers → API keys**
3. Copy your **Publishable key** and **Secret key**
4. Add them to your `.env.local` file:
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

### Step 2: Create Products and Prices

**Important:** The setup script no longer creates Stripe products automatically. You need to create them manually or use the AI assistant.

#### Option A: Use AI Assistant (Recommended)

Copy this prompt to your AI assistant (Cursor AI):

```
Create Stripe products and prices for my pricing page. I need:
- A "Starter" plan: Free, monthly subscription
- A "Pro" plan: $29/month, monthly subscription
- A "Enterprise" plan: $99/month, monthly subscription

After creating the products:
1. Show me the price IDs (like price_xxx)
2. Update the pricing page at src/app/pricing/page.tsx with these price IDs
3. Add the price IDs to .env.local as STRIPE_STARTER_PRICE_ID, STRIPE_PRO_PRICE_ID, STRIPE_ENTERPRISE_PRICE_ID
```

The AI will:

- Create the products in your Stripe account
- Generate the price IDs
- Update your pricing page code
- Add the price IDs to your environment variables

#### Option B: Manual Setup

1. Go to Stripe Dashboard → **Products**
2. Click **Add product**
3. Create each plan with its pricing
4. Copy the **Price ID** (starts with `price_`)
5. Add price IDs to `.env.local`:
   ```env
   STRIPE_STARTER_PRICE_ID=price_...
   STRIPE_PRO_PRICE_ID=price_...
   STRIPE_ENTERPRISE_PRICE_ID=price_...
   ```
6. Update `src/app/pricing/page.tsx` with the price IDs

### Step 3: Set Up Webhooks

#### For Production:

1. In Stripe Dashboard, go to **Developers → Webhooks**
2. Click **Add endpoint**
3. Endpoint URL: `https://your-domain.com/api/webhooks/stripe`
4. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copy the **Signing secret** (starts with `whsec_`)
6. Add to `.env.local`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

#### For Local Development:

Use Stripe CLI to forward webhooks to your local server:

```bash
# Install Stripe CLI
npm install -g stripe-cli

# Login to Stripe
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

The CLI will display a webhook signing secret. Add it to `.env.local` for local testing.

### Step 4: Update Your Pricing Page

Make sure your pricing page uses the price IDs from environment variables:

```typescript
// src/app/pricing/page.tsx
const starterPriceId = process.env.STRIPE_STARTER_PRICE_ID;
const proPriceId = process.env.STRIPE_PRO_PRICE_ID;
const enterprisePriceId = process.env.STRIPE_ENTERPRISE_PRICE_ID;
```

### Step 5: Test Your Integration

Use Stripe test cards:

- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- Use any future expiry date and any CVC

### Complete Environment Variables

Your `.env.local` should include:

```env
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_ENTERPRISE_PRICE_ID=price_...
```

## Common Extensions

### Subscription Service

```typescript
// src/services/subscription.service.ts
import { stripe } from '@/lib/stripe/client';

export class SubscriptionService {
  async getSubscription(customerId: string) {
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      limit: 1,
    });

    return subscriptions.data[0];
  }

  async cancelSubscription(subscriptionId: string) {
    return await stripe.subscriptions.cancel(subscriptionId);
  }
}
```

## Security Notes

- Always verify webhook signatures
- Never expose secret key to client
- Use metadata for user tracking, not sensitive data
- Validate webhook events server-side only
