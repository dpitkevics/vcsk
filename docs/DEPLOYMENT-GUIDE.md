# Step-by-Step Deployment Guide

This guide will walk you through deploying your Vibe Coding Starter Kit website to production.

## 🎯 Quick Start

**Your GitHub Repository:** `https://github.com/dpitkevics/vibecodingstarterkit-web.git` ✅

**Build Status:** ✅ All checks passed

---

## Step 1: Choose Your Platform

### Option A: Vercel (Recommended for Beginners)
- ✅ Easiest setup
- ✅ Automatic deployments from GitHub
- ✅ Free tier available
- ✅ Built-in SSL certificates
- ✅ Global CDN

### Option B: DigitalOcean App Platform
- More control and customization
- Advanced features
- Pay-as-you-go pricing

**Which platform would you like to use?** (I recommend Vercel for your first deployment)

---

## Step 2: Prepare Production Environment Variables

Before deploying, you need to gather all your production API keys. Here's what you'll need:

### Required Variables

#### 1. Core App
```bash
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```
*(Update this after you deploy and get your domain)*

#### 2. Stripe (Required for Payments)
You'll need to:
- [ ] Switch to **Live mode** in Stripe Dashboard
- [ ] Create a **Product** and **Price** for your one-time purchase
- [ ] Get your **Live API keys**

```bash
STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx  # (Set up after deployment)
```

**How to get Stripe Live keys:**
1. Go to https://dashboard.stripe.com
2. Make sure you're in **Live mode** (toggle in top right)
3. Go to **Developers → API keys**
4. Copy your **Secret key** and **Publishable key**
5. Go to **Products** and create your product/price
6. Copy the **Price ID**

#### 3. Email (Resend)
```bash
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_EMAIL=your@email.com
```

**How to get Resend API key:**
1. Go to https://resend.com
2. Sign up or log in
3. Go to **API Keys**
4. Create a new API key
5. Copy the key (starts with `re_`)

#### 4. Google Analytics (Optional)
```bash
NEXT_PUBLIC_GA_ID=G-xxxxxxxxxxxxx
```

---

## Step 3: Deploy to Vercel (Recommended)

### Method 1: Using Vercel Dashboard (Easiest)

1. **Go to Vercel**
   - Visit https://vercel.com
   - Sign up or log in (you can use your GitHub account)

2. **Import Your Project**
   - Click **"Add New Project"** or **"Import Project"**
   - Connect your GitHub account if prompted
   - Find and select: `dpitkevics/vibecodingstarterkit-web`
   - Click **"Import"**

3. **Configure Project**
   - **Framework Preset:** Next.js (should be auto-detected)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** `npm run build` (should be auto-filled)
   - **Output Directory:** `.next` (should be auto-filled)
   - Click **"Deploy"** (we'll add environment variables next)

4. **Add Environment Variables**
   After the first deployment (even if it fails), go to:
   - **Project Settings → Environment Variables**
   - Add each variable one by one:
   
   **For Production environment:**
   ```
   NEXT_PUBLIC_APP_URL=https://your-project.vercel.app
   STRIPE_SECRET_KEY=sk_live_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
   NEXT_PUBLIC_STRIPE_PRICE_ID=price_...
   RESEND_API_KEY=re_...
   CONTACT_EMAIL=your@email.com
   ```
   
   *(Add STRIPE_WEBHOOK_SECRET after setting up webhooks - see Step 4)*

5. **Redeploy**
   - Go to **Deployments** tab
   - Click the **"..."** menu on the latest deployment
   - Click **"Redeploy"**
   - This will use your new environment variables

6. **Get Your URL**
   - Your site will be live at: `https://your-project.vercel.app`
   - Update `NEXT_PUBLIC_APP_URL` with this URL
   - Redeploy again

### Method 2: Using Vercel CLI

If you prefer the command line:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy (first time)
vercel

# Add environment variables
vercel env add NEXT_PUBLIC_APP_URL production
vercel env add STRIPE_SECRET_KEY production
vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
vercel env add NEXT_PUBLIC_STRIPE_PRICE_ID production
vercel env add RESEND_API_KEY production
vercel env add CONTACT_EMAIL production

# Deploy to production
vercel --prod
```

---

## Step 4: Set Up Stripe Webhooks (Production)

After your site is deployed, you need to configure Stripe webhooks:

1. **Get Your Webhook URL**
   - Your webhook endpoint will be: `https://your-domain.com/api/webhooks/stripe`
   - Or if using Vercel: `https://your-project.vercel.app/api/webhooks/stripe`

2. **Configure in Stripe Dashboard**
   - Go to https://dashboard.stripe.com/webhooks
   - Make sure you're in **Live mode**
   - Click **"Add endpoint"**
   - **Endpoint URL:** `https://your-domain.com/api/webhooks/stripe`
   - **Events to send:** Select `checkout.session.completed`
   - Click **"Add endpoint"**

3. **Get Webhook Secret**
   - Click on your newly created webhook
   - Click **"Reveal"** next to "Signing secret"
   - Copy the secret (starts with `whsec_`)

4. **Add to Vercel**
   - Go to your Vercel project → **Settings → Environment Variables**
   - Add: `STRIPE_WEBHOOK_SECRET=whsec_...`
   - Select **Production** environment
   - Click **"Save"**

5. **Redeploy**
   - Go to **Deployments** tab
   - Click **"Redeploy"** on the latest deployment

---

## Step 5: Test Your Deployment

After deployment, test these features:

- [ ] Homepage loads correctly
- [ ] Pricing page displays
- [ ] Checkout button works (test with Stripe test card: `4242 4242 4242 4242`)
- [ ] Webhook receives events (check Stripe Dashboard → Webhooks → Recent events)
- [ ] Contact form sends emails
- [ ] Google Analytics tracks (if configured)
- [ ] Mobile responsive design works

---

## Step 6: Set Up Custom Domain (Optional)

If you have a custom domain:

1. **In Vercel Dashboard**
   - Go to **Project Settings → Domains**
   - Click **"Add Domain"**
   - Enter your domain: `yourdomain.com`
   - Follow the DNS configuration instructions

2. **Configure DNS**
   At your domain registrar, add:
   
   **For root domain:**
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
   
   **For www subdomain:**
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

3. **Update Environment Variable**
   - Update `NEXT_PUBLIC_APP_URL` to your custom domain
   - Redeploy

---

## 🆘 Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Make sure all environment variables are set
- Verify `npm run build` works locally

### Webhooks Not Working
- Verify webhook URL is correct
- Check webhook secret matches
- Ensure endpoint is accessible
- Check Vercel function logs

### Payments Not Processing
- Verify you're using **Live** Stripe keys (not test)
- Check price ID is correct
- Verify webhook is receiving events
- Check Stripe Dashboard for errors

### Emails Not Sending
- Verify Resend API key is correct
- Check domain is verified (if using custom domain)
- Check Resend dashboard for delivery status

---

## ✅ Post-Deployment Checklist

- [ ] All environment variables added
- [ ] Stripe webhooks configured
- [ ] Test checkout flow works
- [ ] Contact form sends emails
- [ ] Google Analytics tracking (if configured)
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (HTTPS)
- [ ] All pages load correctly
- [ ] Mobile responsive design works

---

## 📚 Additional Resources

- **Deployment Checklist:** `docs/DEPLOYMENT-CHECKLIST.md`
- **Stripe Setup:** `docs/STRIPE-WEBHOOK-SETUP.md`
- **Vercel Docs:** https://vercel.com/docs

---

## 🎉 You're Live!

Once everything is set up, your website will be live and ready to accept payments!

**Need help?** Just ask and I'll guide you through any step!
