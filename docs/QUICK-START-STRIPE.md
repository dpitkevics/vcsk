# Quick Start: Stripe Setup for Local Testing

## Step-by-Step Guide

### 1. Get Stripe API Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Copy your **Secret key** (starts with `sk_test_`)
3. Copy your **Publishable key** (starts with `pk_test_`)

### 2. Create a Product and Price

**Option A: Using Stripe Dashboard**

1. Go to https://dashboard.stripe.com/test/products
2. Click **"Add product"**
3. Name: "Vibe Coding Starter Kit"
4. Price: $249.00 (one-time payment)
5. Copy the **Price ID** (starts with `price_`)

**Option B: Using Stripe CLI**

```bash
# Create product
stripe products create --name="Vibe Coding Starter Kit"

# Create price (replace prod_xxx with your product ID)
stripe prices create --product=prod_xxx --unit-amount=24900 --currency=usd
```

### 3. Set Up Webhooks for Local Testing

**Install Stripe CLI:**

```bash
# Mac
brew install stripe/stripe-cli/stripe

# Windows/Linux: Download from https://github.com/stripe/stripe-cli/releases
```

**Login:**

```bash
stripe login
```

**Forward webhooks (in a NEW terminal):**

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

**Copy the webhook secret** that appears (starts with `whsec_`)

### 4. Create `.env.local` File

Create a file called `.env.local` in your project root with:

```bash
# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Stripe Keys (from step 1)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx

# Stripe Price ID (from step 2)
NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx

# Stripe Webhook Secret (from step 3)
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# Resend (for emails - get from https://resend.com/api-keys)
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=your@email.com
```

### 5. Test It!

1. **Start your dev server:**

   ```bash
   npm run dev
   ```

2. **Keep `stripe listen` running** (from step 3)

3. **Make a test purchase:**
   - Go to http://localhost:3000/pricing
   - Click "Get Instant Access"
   - Use test card: `4242 4242 4242 4242`
   - Expiry: `12/25` (any future date)
   - CVC: `123` (any 3 digits)
   - ZIP: `12345` (any 5 digits)

4. **Check results:**
   - You should see webhook events in the `stripe listen` terminal
   - You should be redirected to a success page
   - A confirmation email should be sent (if Resend is configured)

## Troubleshooting

**Webhook not working?**

- Make sure `stripe listen` is running
- Check that `STRIPE_WEBHOOK_SECRET` matches what `stripe listen` shows
- Restart your dev server after updating `.env.local`

**"No such price" error?**

- Make sure `NEXT_PUBLIC_STRIPE_PRICE_ID` is correct
- Verify the price exists in Stripe Dashboard

**Need more help?**
See the full guide: `docs/STRIPE-WEBHOOK-SETUP.md`
