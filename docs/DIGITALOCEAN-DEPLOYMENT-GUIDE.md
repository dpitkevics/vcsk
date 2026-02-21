# Step-by-Step: Deploy to DigitalOcean App Platform

Complete guide for deploying your Vibe Coding Starter Kit to DigitalOcean.

## 🎯 Prerequisites

Before you start, make sure you have:

- ✅ DigitalOcean account (sign up at https://www.digitalocean.com)
- ✅ GitHub repository connected (you have: `dpitkevics/vibecodingstarterkit-web`)
- ✅ Production API keys ready (Stripe, Resend, etc.)

---

## Step 1: Create DigitalOcean Account

1. Go to https://www.digitalocean.com
2. Click **"Sign Up"**
3. Create your account (you can use GitHub to sign up)
4. Verify your email address

---

## Step 2: Create a New App

1. **Go to App Platform**
   - In DigitalOcean dashboard, click **"Create"** → **"Apps"**
   - Or go directly to: https://cloud.digitalocean.com/apps

2. **Connect Your GitHub Repository**
   - Click **"GitHub"** tab
   - Authorize DigitalOcean to access your GitHub account
   - Find and select: `dpitkevics/vibecodingstarterkit-web`
   - Select the **"main"** branch
   - Click **"Next"**

3. **Configure Your App**
   - **App Name:** `vibe-coding-starter-kit` (or your preferred name)
   - **Region:** Choose closest to your users (e.g., `NYC` or `SFO`)
   - **Resource Type:** Select **"Web Service"**
   - Click **"Next"**

4. **Configure Build Settings**
   - **Build Command:** `npm run build` (should auto-detect)
   - **Run Command:** `npm start` (should auto-detect)
   - **HTTP Port:** `3000` (should auto-detect)
   - **Environment Variables:** We'll add these next
   - Click **"Next"**

---

## Step 3: Add Environment Variables

Before deploying, add all your production environment variables:

1. **In the Environment Variables section**, click **"Edit"**

2. **Add each variable one by one:**

   **Core App:**
   ```
   NEXT_PUBLIC_APP_URL=https://your-app-name.ondigitalocean.app
   ```
   *(Update this after deployment with your actual URL)*

   **Stripe (Required):**
   ```
   STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxx
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxx
   NEXT_PUBLIC_STRIPE_PRICE_ID=price_xxxxxxxxxxxxx
   STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
   ```
   *(Add webhook secret after setting up webhooks - see Step 6)*

   **Email (Resend):**
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   CONTACT_EMAIL=your@email.com
   ```

   **Google Analytics (Optional):**
   ```
   NEXT_PUBLIC_GA_ID=G-xxxxxxxxxxxxx
   ```

3. **For each variable:**
   - Click **"Add Variable"**
   - Enter the **Key** (variable name)
   - Enter the **Value** (your API key)
   - Select **"Run Time"** scope (for all variables)
   - For `NEXT_PUBLIC_*` variables, also select **"Build Time"**

4. **Click "Save"** when done

---

## Step 4: Choose Your Plan

1. **Select Instance Size:**
   - **Basic Plan:** `Basic` → `Basic-XXS` ($5/month) - Good for starting
   - Or choose a larger plan if you expect high traffic

2. **Review Your Configuration:**
   - Monthly cost estimate will be shown
   - Review all settings

3. **Click "Create Resources"** or **"Deploy"**

---

## Step 5: Wait for Deployment

1. **Deployment will start automatically**
   - First deployment takes 5-10 minutes
   - You can watch the build logs in real-time

2. **Monitor the Build:**
   - Click on your app to see deployment progress
   - Check the **"Runtime Logs"** tab for any errors
   - The build will show: "Building..." → "Deploying..." → "Live"

3. **Get Your App URL:**
   - Once deployed, you'll get a URL like: `https://your-app-name.ondigitalocean.app`
   - Copy this URL - you'll need it for webhooks

---

## Step 6: Update App URL and Redeploy

1. **Update Environment Variable:**
   - Go to **Settings** → **App-Level Environment Variables**
   - Find `NEXT_PUBLIC_APP_URL`
   - Update it to your actual app URL: `https://your-app-name.ondigitalocean.app`
   - Click **"Save"**

2. **Redeploy:**
   - Go to **Deployments** tab
   - Click **"Create Deployment"** or **"Redeploy"**
   - Wait for deployment to complete

---

## Step 7: Set Up Stripe Webhooks (Production)

After your app is deployed, configure Stripe webhooks:

1. **Get Your Webhook URL**
   - Your webhook endpoint: `https://your-app-name.ondigitalocean.app/api/webhooks/stripe`
   - Copy this URL

2. **Configure in Stripe Dashboard**
   - Go to https://dashboard.stripe.com/webhooks
   - Make sure you're in **Live mode** (toggle in top right)
   - Click **"Add endpoint"**
   - **Endpoint URL:** `https://your-app-name.ondigitalocean.app/api/webhooks/stripe`
   - **Events to send:** Select `checkout.session.completed`
   - Click **"Add endpoint"**

3. **Get Webhook Secret**
   - Click on your newly created webhook
   - Click **"Reveal"** next to "Signing secret"
   - Copy the secret (starts with `whsec_`)

4. **Add to DigitalOcean**
   - Go to your app → **Settings** → **App-Level Environment Variables**
   - Add: `STRIPE_WEBHOOK_SECRET=whsec_...`
   - Select **"Run Time"** scope
   - Click **"Save"**

5. **Redeploy**
   - Go to **Deployments** tab
   - Click **"Create Deployment"** to redeploy with the new variable

---

## Step 8: Test Your Deployment

Test these features to make sure everything works:

- [ ] **Homepage loads:** Visit your app URL
- [ ] **Pricing page displays:** Go to `/pricing`
- [ ] **Checkout works:** Test with Stripe test card `4242 4242 4242 4242`
- [ ] **Webhooks receive events:** Check Stripe Dashboard → Webhooks → Recent events
- [ ] **Contact form sends emails:** Submit the contact form
- [ ] **Google Analytics tracks:** Check GA dashboard (if configured)
- [ ] **Mobile responsive:** Test on mobile device

---

## Step 9: Set Up Custom Domain (Optional)

If you have a custom domain:

1. **In DigitalOcean Dashboard:**
   - Go to your app → **Settings** → **Domains**
   - Click **"Add Domain"**
   - Enter your domain: `yourdomain.com`
   - Click **"Add Domain"**

2. **Configure DNS Records:**
   DigitalOcean will show you the DNS records to add. At your domain registrar:

   **Option A: CNAME (Easiest)**
   - Type: `CNAME`
   - Name: `@` (or leave blank for root domain)
   - Value: `your-app-name.ondigitalocean.app`
   - TTL: `3600`

   **Option B: A Record**
   - Type: `A`
   - Name: `@`
   - Value: [IP address from DigitalOcean]
   - TTL: `3600`

3. **Wait for DNS Propagation:**
   - Can take 24-48 hours
   - Check status in DigitalOcean dashboard

4. **Update Environment Variable:**
   - Update `NEXT_PUBLIC_APP_URL` to your custom domain
   - Redeploy

---

## 🔄 Continuous Deployment

DigitalOcean automatically deploys when you:
- Push to the `main` branch (production)
- Push to other branches (creates preview deployments)

**To trigger a manual deployment:**
- Go to **Deployments** tab
- Click **"Create Deployment"**
- Select branch and click **"Deploy"**

---

## 🆘 Troubleshooting

### Build Fails

**Check build logs:**
1. Go to your app → **Deployments** tab
2. Click on the failed deployment
3. Check the build logs for errors

**Common issues:**
- Missing environment variables → Add them in Settings
- Build command incorrect → Verify it's `npm run build`
- Node version → DigitalOcean should auto-detect (Node 18+)

**Fix:**
- Check that all `NEXT_PUBLIC_*` variables have **"Build Time"** scope
- Verify all required variables are set
- Check build logs for specific error messages

### App Not Starting

**Check runtime logs:**
1. Go to your app → **Runtime Logs** tab
2. Look for error messages

**Common issues:**
- Port mismatch → Verify `http_port` is `3000`
- Missing environment variables → Check Settings
- Run command incorrect → Should be `npm start`

**Fix:**
- Verify all environment variables are set
- Check that `NEXT_PUBLIC_APP_URL` is correct
- Review runtime logs for specific errors

### Webhooks Not Working

**Verify:**
1. Webhook URL is correct in Stripe Dashboard
2. `STRIPE_WEBHOOK_SECRET` is set in DigitalOcean
3. Webhook secret matches in Stripe Dashboard
4. App is accessible (not behind firewall)

**Check:**
- Stripe Dashboard → Webhooks → Recent events
- DigitalOcean → Runtime Logs for webhook errors
- Verify webhook endpoint is receiving requests

### Payments Not Processing

**Check:**
1. Using **Live** Stripe keys (not test keys)
2. Price ID is correct
3. Webhook is receiving events
4. Check Stripe Dashboard for errors

**Verify:**
- All Stripe environment variables are set
- Price ID exists in your Stripe account
- Webhook is configured correctly

### Emails Not Sending

**Check:**
1. Resend API key is correct
2. Domain is verified (if using custom domain)
3. Check Resend dashboard for delivery status

**Verify:**
- `RESEND_API_KEY` is set correctly
- `CONTACT_EMAIL` is a valid email
- Check DigitalOcean runtime logs for email errors

---

## 📊 Monitoring Your App

### View Logs

1. **Runtime Logs:**
   - Go to your app → **Runtime Logs** tab
   - See real-time application logs

2. **Build Logs:**
   - Go to **Deployments** tab
   - Click on any deployment to see build logs

### Monitor Performance

- **Metrics:** View CPU, memory, and request metrics in dashboard
- **Alerts:** Set up alerts for high CPU/memory usage
- **Scaling:** Scale up if needed (Settings → Components)

---

## 💰 Cost Management

**Basic Plan Costs:**
- **Basic-XXS:** $5/month (512MB RAM, 1 vCPU)
- **Basic-XS:** $12/month (1GB RAM, 1 vCPU)
- **Basic-S:** $24/month (2GB RAM, 1 vCPU)

**Additional Costs:**
- Bandwidth: First 1TB free, then $0.01/GB
- Database: If you add a database (optional)

**Tips:**
- Start with Basic-XXS ($5/month)
- Monitor usage and scale up if needed
- Use DigitalOcean's cost estimator

---

## ✅ Post-Deployment Checklist

- [ ] All environment variables added
- [ ] App URL updated in `NEXT_PUBLIC_APP_URL`
- [ ] Stripe webhooks configured
- [ ] Test checkout flow works
- [ ] Contact form sends emails
- [ ] Google Analytics tracking (if configured)
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (HTTPS)
- [ ] All pages load correctly
- [ ] Mobile responsive design works
- [ ] Monitoring and alerts set up

---

## 📚 Additional Resources

- **DigitalOcean Docs:** https://docs.digitalocean.com/products/app-platform/
- **Stripe Setup:** `docs/STRIPE-WEBHOOK-SETUP.md`
- **Deployment Checklist:** `docs/DEPLOYMENT-CHECKLIST.md`

---

## 🎉 You're Live!

Your website is now deployed and ready to accept payments!

**Need help?** Just ask and I'll guide you through any step!
