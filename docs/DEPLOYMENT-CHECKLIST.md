# Deployment Checklist

This document outlines everything you need to check before deploying your application to production.

## ✅ Pre-Deployment Checks

### 1. Build Test

- ✅ **Status**: Build completes successfully
- **Command**: `npm run build`
- **Result**: All pages compile without errors

### 2. TypeScript Errors

- ✅ **Status**: No TypeScript errors
- **Fixed Issues**:
  - Updated `checkout/success/page.tsx` to handle async `searchParams` (Next.js 15)
  - Fixed `resizable.tsx` component imports
  - Updated Stripe API version to `2025-02-24.acacia`
  - Added missing `description` field to `kit.config.json`

### 3. Security Audit

- ✅ **Status**: No hardcoded secrets found
- **Verified**:
  - All API keys use environment variables
  - No secrets in `NEXT_PUBLIC_` variables
  - Server-side secrets properly isolated

### 4. Environment Variables

- ✅ **Status**: All required variables documented
- **Required Variables** (see below for full list)

### 5. Database Migrations

- ⚠️ **Status**: Optional (only if using Supabase)
- **Note**: If using Supabase, run migrations before deployment
- **File**: `supabase/blog-schema.sql` (optional blog schema)

---

## 📋 Required Environment Variables

Add these to your production environment (Vercel, DigitalOcean, etc.):

### Core App

```bash
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Stripe (Required for payments)

```bash
# Get from https://dashboard.stripe.com/apikeys (use LIVE keys for production)
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx  # Your production price ID
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx  # From production webhook endpoint
```

### Email (Resend)

```bash
# Get from https://resend.com/api-keys
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=your@email.com
```

### Google Analytics (Optional)

```bash
NEXT_PUBLIC_GA_ID=G-xxxxxxxxxxxxx
```

### Supabase (Optional - only if using)

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

---

## 🔧 Manual Tasks to Complete

### 1. Set Up Production Stripe Account

- [ ] Switch to **Live mode** in Stripe Dashboard
- [ ] Create a **Product** and **Price** for your one-time purchase ($249/$499)
- [ ] Copy the **Price ID** (starts with `price_`) and add to `NEXT_PUBLIC_STRIPE_PRICE_ID`
- [ ] Get your **Live API keys** from https://dashboard.stripe.com/apikeys
- [ ] Add live keys to production environment variables

### 2. Configure Stripe Webhooks (Production)

- [ ] Go to https://dashboard.stripe.com/webhooks
- [ ] Click **"Add endpoint"**
- [ ] Set **Endpoint URL**: `https://yourdomain.com/api/webhooks/stripe`
- [ ] Select events:
  - `checkout.session.completed`
- [ ] Copy the **Webhook signing secret** (starts with `whsec_`)
- [ ] Add to `STRIPE_WEBHOOK_SECRET` in production environment

### 3. Set Up Domain DNS

- [ ] Point your domain to your hosting provider
- [ ] Configure SSL certificate (usually automatic on Vercel/DigitalOcean)
- [ ] Update `NEXT_PUBLIC_APP_URL` with your production domain

### 4. Configure Email Service (Resend)

- [ ] Create account at https://resend.com
- [ ] Verify your domain (if sending from custom domain)
- [ ] Get API key from https://resend.com/api-keys
- [ ] Add to `RESEND_API_KEY` in production environment
- [ ] Set `CONTACT_EMAIL` to your contact email address

### 5. Set Up Google Analytics (Optional)

- [ ] Create Google Analytics 4 property
- [ ] Get Measurement ID (starts with `G-`)
- [ ] Add to `NEXT_PUBLIC_GA_ID` in production environment

### 6. Database Setup (Only if using Supabase)

- [ ] Create Supabase project at https://supabase.com
- [ ] Run migrations: `supabase db push`
- [ ] Add Supabase environment variables to production

### 7. Test Production Build Locally

```bash
npm run build
npm start
```

- [ ] Verify all pages load correctly
- [ ] Test checkout flow (use Stripe test mode first)
- [ ] Test contact form
- [ ] Verify email delivery

---

## 🚀 Deployment Platforms

### Vercel (Recommended)

1. Connect your GitHub repository
2. Add all environment variables in Project Settings
3. Deploy automatically on push to main branch

### DigitalOcean App Platform

1. Connect your GitHub repository
2. Add environment variables in App Settings
3. Configure build command: `npm run build`
4. Configure run command: `npm start`

### Other Platforms

- Ensure Node.js 18+ is available
- Set build command: `npm run build`
- Set start command: `npm start`
- Add all environment variables

---

## ⚠️ Important Notes

1. **Never commit `.env.local`** - It's already in `.gitignore`
2. **Use different keys for dev/staging/production** - Never use production keys locally
3. **Test webhooks** - Make sure production webhooks are working
4. **Monitor errors** - Set up error tracking (Sentry, etc.) for production
5. **Backup database** - If using Supabase, enable automatic backups

---

## ✅ Post-Deployment Verification

After deploying, verify:

- [ ] Homepage loads correctly
- [ ] Pricing page displays correctly
- [ ] Checkout button works (test with Stripe test card first)
- [ ] Webhook receives events (check Stripe Dashboard → Webhooks → Recent events)
- [ ] Contact form sends emails
- [ ] Google Analytics tracks page views
- [ ] All links work correctly
- [ ] Mobile responsive design works
- [ ] SSL certificate is active (HTTPS)

---

## 🆘 Troubleshooting

### Build Fails

- Check TypeScript errors: `npm run build`
- Verify all dependencies are installed: `npm install`
- Check Node.js version (requires 18+)

### Webhooks Not Working

- Verify webhook URL is correct
- Check webhook secret matches
- Ensure endpoint is accessible (not behind firewall)
- Check server logs for errors

### Payments Not Processing

- Verify Stripe keys are LIVE keys (not test)
- Check price ID is correct
- Verify webhook is receiving events
- Check Stripe Dashboard for errors

### Emails Not Sending

- Verify Resend API key is correct
- Check domain is verified (if using custom domain)
- Check Resend dashboard for delivery status
- Verify `CONTACT_EMAIL` is set

---

## 📚 Additional Resources

- **Stripe Setup**: See `docs/STRIPE-WEBHOOK-SETUP.md`
- **Quick Start**: See `docs/QUICK-START-STRIPE.md`
- **Project Structure**: See `docs/01-getting-started/project-structure.md`
- **Deployment Guides**: See `docs/04-deployment/`
