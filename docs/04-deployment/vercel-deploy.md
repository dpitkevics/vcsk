# Deploy to Vercel

Complete guide for deploying to Vercel.

## Prerequisites

- Vercel account (free tier works)
- Git repository (GitHub, GitLab, or Bitbucket)
- Project builds successfully locally

## Method 1: Vercel Dashboard (Recommended)

1. **Go to Vercel**
   Visit https://vercel.com and sign in

2. **Import Project**
   - Click "Add New Project"
   - Connect your Git repository
   - Select your project

3. **Configure**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

4. **Environment Variables**
   - Add all variables from `.env.local`
   - Prefix with `NEXT_PUBLIC_` for client-side vars
   - Click "Deploy"

5. **Wait for Deployment**
   - First deploy takes 2-3 minutes
   - You'll get a URL like `your-project.vercel.app`

## Method 2: Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login

```bash
vercel login
```

Opens browser for authentication.

### Step 3: Deploy

```bash
vercel
```

Follow prompts:
- Link to existing project? (No for first deploy)
- Project name: (use your project name)
- Directory: `./`
- Override settings? No

### Step 4: Production Deploy

```bash
vercel --prod
```

### Step 5: Environment Variables

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
# ... add all your env vars
```

## Domain Setup

### Add Domain in Vercel

1. Go to Project Settings → Domains
2. Add your domain: `yourdomain.com`
3. Follow DNS configuration instructions

### Configure DNS

At your domain registrar, add:

**For root domain:**
- Type: A
- Name: @
- Value: 76.76.21.21

**For www subdomain:**
- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com

## Continuous Deployment

Vercel automatically deploys on:
- Push to main branch → Production
- Push to other branches → Preview

## Troubleshooting

**Build fails?**
- Check build logs in Vercel dashboard
- Run `npm run build` locally first
- Verify all dependencies in `package.json`

**Environment variables not working?**
- Ensure they're set in Vercel dashboard
- Redeploy after adding variables
- Check variable names match exactly

**Domain not connecting?**
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Check Vercel domain settings

