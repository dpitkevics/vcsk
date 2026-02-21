# Pre-Deployment Checklist for Tomorrow

Quick checklist to ensure everything is ready for deployment.

## ✅ Before You Sign Off Today

### 1. Save Your Work
- [ ] All code changes are saved
- [ ] All files are committed to git
- [ ] Changes are pushed to GitHub

### 2. Verify Build Works
- [ ] Run `npm run build` - should complete successfully
- [ ] No TypeScript errors
- [ ] No build warnings

### 3. Test Locally
- [ ] Run `npm run dev` and test the website
- [ ] Homepage loads correctly
- [ ] Pricing page works
- [ ] Contact form works (test submission)
- [ ] All pages are accessible

---

## 📋 Tomorrow Morning: Pre-Deployment Prep

### 1. Gather Production API Keys

**Stripe (Required):**
- [ ] Switch to **Live mode** in Stripe Dashboard
- [ ] Create **Product** and **Price** for your one-time purchase ($249/$499)
- [ ] Copy **Live Secret Key** (starts with `sk_live_`)
- [ ] Copy **Live Publishable Key** (starts with `pk_live_`)
- [ ] Copy **Price ID** (starts with `price_`)

**Resend (Email):**
- [ ] Get API key from https://resend.com/api-keys
- [ ] Copy API key (starts with `re_`)
- [ ] Set your contact email address

**Google Analytics (Optional):**
- [ ] Get Measurement ID (starts with `G-`)

### 2. Review Deployment Guide
- [ ] Read `docs/DIGITALOCEAN-DEPLOYMENT-GUIDE.md`
- [ ] Have it open while deploying

### 3. Prepare Your Environment Variables List

Create a text file with all your production keys (for easy copy-paste):

```
NEXT_PUBLIC_APP_URL=https://your-app-name.ondigitalocean.app
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
NEXT_PUBLIC_STRIPE_PRICE_ID=price_...
RESEND_API_KEY=re_...
CONTACT_EMAIL=your@email.com
NEXT_PUBLIC_GA_ID=G-... (optional)
```

---

## 🚀 Deployment Steps (Tomorrow)

### Step 1: Create DigitalOcean App
- [ ] Go to https://cloud.digitalocean.com/apps
- [ ] Connect GitHub repository
- [ ] Configure build settings

### Step 2: Add Environment Variables
- [ ] Add all variables from your list
- [ ] Set correct scopes (Build Time for `NEXT_PUBLIC_*`)

### Step 3: Deploy
- [ ] Choose plan (Basic-XXS $5/month recommended)
- [ ] Click "Create Resources"
- [ ] Wait for deployment (5-10 minutes)

### Step 4: Get Your App URL
- [ ] Copy your app URL from DigitalOcean
- [ ] Update `NEXT_PUBLIC_APP_URL` in environment variables
- [ ] Redeploy

### Step 5: Set Up Stripe Webhooks
- [ ] Go to Stripe Dashboard → Webhooks
- [ ] Add endpoint: `https://your-app-url/api/webhooks/stripe`
- [ ] Select event: `checkout.session.completed`
- [ ] Copy webhook secret
- [ ] Add `STRIPE_WEBHOOK_SECRET` to DigitalOcean
- [ ] Redeploy

### Step 6: Test Everything
- [ ] Homepage loads
- [ ] Pricing page works
- [ ] Test checkout (use test card: `4242 4242 4242 4242`)
- [ ] Contact form sends emails
- [ ] Webhooks receive events

---

## 📚 Documentation Reference

All guides are ready:
- ✅ `docs/DIGITALOCEAN-DEPLOYMENT-GUIDE.md` - Full deployment guide
- ✅ `docs/DEPLOYMENT-CHECKLIST.md` - Complete checklist
- ✅ `docs/STRIPE-WEBHOOK-SETUP.md` - Stripe setup details
- ✅ `docs/QUICK-START-STRIPE.md` - Quick Stripe reference

---

## ⚠️ Important Reminders

1. **Use LIVE Stripe keys** - Not test keys for production
2. **Set up webhooks AFTER deployment** - You need your app URL first
3. **Update `NEXT_PUBLIC_APP_URL`** - After you get your DigitalOcean URL
4. **Test with Stripe test card first** - Before going fully live
5. **Keep your API keys secure** - Never commit them to git

---

## 🆘 If You Get Stuck Tomorrow

1. Check the troubleshooting section in the deployment guide
2. Review DigitalOcean build/runtime logs
3. Verify all environment variables are set correctly
4. Ask for help - I'm here to assist!

---

## 🎯 Quick Reference

**Your GitHub Repo:** `https://github.com/dpitkevics/vibecodingstarterkit-web`

**Deployment Guide:** `docs/DIGITALOCEAN-DEPLOYMENT-GUIDE.md`

**DigitalOcean Dashboard:** https://cloud.digitalocean.com/apps

**Stripe Dashboard:** https://dashboard.stripe.com

---

Good luck with deployment tomorrow! 🚀
