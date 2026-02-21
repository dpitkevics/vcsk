# Stripe Webhook Setup for Local Development

This guide will help you set up Stripe webhooks for local testing.

## Quick Start: Testing Webhooks Locally

The easiest way to test webhooks locally is using the **Stripe CLI**, which forwards webhook events to your local server.

### Step 1: Install Stripe CLI

**Mac (using Homebrew):**

```bash
brew install stripe/stripe-cli/stripe
```

**Windows:**
Download from: https://github.com/stripe/stripe-cli/releases/latest

**Linux:**

```bash
# Download and install
wget https://github.com/stripe/stripe-cli/releases/latest/download/stripe_*_linux_x86_64.tar.gz
tar -xvf stripe_*_linux_x86_64.tar.gz
sudo mv stripe /usr/local/bin
```

### Step 2: Login to Stripe CLI

```bash
stripe login
```

This will open your browser to authenticate with your Stripe account.

### Step 3: Forward Webhooks to Your Local Server

**Open a NEW terminal window** (keep your dev server running in the first one) and run:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

**Important:** You'll see output like this:

```
> Ready! Your webhook signing secret is whsec_xxxxxxxxxxxxx (^C to quit)
```

**Copy that `whsec_xxxxxxxxxxxxx` secret** - you'll need it in the next step!

### Step 4: Add Webhook Secret to Your Environment

Add the webhook secret to your `.env.local` file:

```bash
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
```

**Important:**

- This secret is different every time you run `stripe listen`
- You need to update `.env.local` if you restart `stripe listen`
- Keep `stripe listen` running while testing

### Step 5: Test the Webhook

1. **Make sure your dev server is running:**

   ```bash
   npm run dev
   ```

2. **Make sure `stripe listen` is running** (in a separate terminal)

3. **Test with a fake purchase:**
   - Go to http://localhost:3000/pricing
   - Click "Get Instant Access"
   - Use Stripe test card: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., `12/25`)
   - CVC: Any 3 digits (e.g., `123`)
   - ZIP: Any 5 digits (e.g., `12345`)

4. **Check the results:**
   - You should see webhook events in your `stripe listen` terminal
   - Your server should receive the webhook
   - A confirmation email should be sent (if Resend is configured)

## Complete Testing Setup

You'll need **3 terminal windows** open:

**Terminal 1 - Dev Server:**

```bash
npm run dev
```

**Terminal 2 - Stripe Webhook Forwarding:**

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
# Copy the whsec_xxx secret and add to .env.local
```

**Terminal 3 - (Optional) Watch logs:**

```bash
# You can watch your server logs here
```

## Stripe Test Cards

Use these test cards in Stripe Checkout:

| Card Number           | Scenario                |
| --------------------- | ----------------------- |
| `4242 4242 4242 4242` | Successful payment      |
| `4000 0000 0000 0002` | Card declined           |
| `4000 0025 0000 3155` | Requires authentication |

**For all test cards:**

- Expiry: Any future date (e.g., `12/25`)
- CVC: Any 3 digits (e.g., `123`)
- ZIP: Any 5 digits (e.g., `12345`)

## Setting Up Stripe Product and Price

Before testing, you need to create a product and price in Stripe:

### Option 1: Using Stripe Dashboard

1. Go to https://dashboard.stripe.com/test/products
2. Click **"Add product"**
3. Fill in:
   - **Name**: "Vibe Coding Starter Kit"
   - **Description**: "Build Your Business In Hours Not Weeks"
   - **Pricing**: One-time payment
   - **Price**: $249.00 USD
4. Click **"Save product"**
5. Copy the **Price ID** (starts with `price_`)
6. Add to `.env.local`:
   ```
   NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx
   ```

### Option 2: Using Stripe CLI

```bash
# Create a product
stripe products create \
  --name="Vibe Coding Starter Kit" \
  --description="Build Your Business In Hours Not Weeks"

# Create a one-time price (replace prod_xxx with your product ID)
stripe prices create \
  --product=prod_xxxxxxxxxxxxx \
  --unit-amount=24900 \
  --currency=usd

# Copy the price ID (starts with price_) and add to .env.local
```

## Required Environment Variables

Make sure your `.env.local` file has:

```bash
# Stripe Keys (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx

# Stripe Webhook (from `stripe listen` command)
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx

# Resend (for emails - get from https://resend.com/api-keys)
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=your@email.com

# Google Analytics (optional)
NEXT_PUBLIC_GA_ID=G-xxxxxxxxxxxxx

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Troubleshooting

### "Webhook signature verification failed"

- Make sure `STRIPE_WEBHOOK_SECRET` in `.env.local` matches the secret from `stripe listen`
- Restart your dev server after updating `.env.local`
- Don't use the production webhook secret for local development

### Webhook not received

1. Check that `stripe listen` is running
2. Verify the webhook secret matches
3. Make sure your server is running on port 3000
4. Check server logs for errors

### "No such price" error

- Make sure `NEXT_PUBLIC_STRIPE_PRICE_ID` is set correctly
- Verify the price exists in your Stripe account
- Make sure you're using test mode keys with test mode prices

### Email not sending

- Check that `RESEND_API_KEY` is set
- Verify the API key is valid at https://resend.com/api-keys
- Check server logs for email errors

## Production Setup

For production, you'll set up webhooks in the Stripe Dashboard:

1. Go to https://dashboard.stripe.com/webhooks
2. Click **"Add endpoint"**
3. Set **Endpoint URL**: `https://yourdomain.com/api/webhooks/stripe`
4. Select events:
   - `checkout.session.completed`
5. Click **"Add endpoint"**
6. Click **"Reveal"** next to the signing secret
7. Copy the secret and add to your production environment variables

## Quick Reference Commands

```bash
# Start dev server
npm run dev

# Forward webhooks (in separate terminal)
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Trigger test webhook
stripe trigger checkout.session.completed

# View Stripe events
stripe events list
```
