# Deploy to DigitalOcean

Complete guide for deploying to DigitalOcean App Platform.

## Prerequisites

- DigitalOcean account
- `doctl` CLI installed
- Git repository

## Step 1: Install doctl CLI

**macOS:**
```bash
brew install doctl
```

**Windows:**
```bash
choco install doctl
```

**Linux:**
Download from https://github.com/digitalocean/doctl/releases

## Step 2: Authenticate

```bash
doctl auth init
```

This requires an API token:
1. Go to https://cloud.digitalocean.com/account/api/tokens
2. Create new token with read/write access
3. Paste token when prompted

## Step 3: Create App Spec

Create `app.yaml` in project root:

```yaml
name: your-app-name
services:
  - name: web
    github:
      repo: your-username/your-repo
      branch: main
    build_command: npm run build
    run_command: npm start
    envs:
      - key: NEXT_PUBLIC_SUPABASE_URL
        scope: RUN_AND_BUILD_TIME
        value: ${NEXT_PUBLIC_SUPABASE_URL}
      - key: NEXT_PUBLIC_SUPABASE_ANON_KEY
        scope: RUN_AND_BUILD_TIME
        value: ${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      # Add all your env vars
    http_port: 3000
    instance_count: 1
    instance_size_slug: basic-xxs
```

## Step 4: Deploy App

```bash
doctl apps create --spec app.yaml
```

This returns an App ID. Save it.

## Step 5: Check Status

```bash
doctl apps list
doctl apps get <app-id>
```

Wait for deployment to complete (5-10 minutes).

## Step 6: Add Domain

Update `app.yaml`:

```yaml
domains:
  - domain: yourdomain.com
    type: PRIMARY
```

Then update:
```bash
doctl apps update <app-id> --spec app.yaml
```

## Step 7: Configure DNS

At your domain registrar:

**Option 1: A Record**
- Type: A
- Name: @
- Value: [IP from app details]

**Option 2: CNAME**
- Type: CNAME
- Name: @
- Value: [CNAME from app details]

Or use DigitalOcean nameservers:
- Update nameservers at registrar
- DNS managed by DigitalOcean

## Environment Variables

Set in DigitalOcean dashboard:
1. Go to App → Settings → App-Level Environment Variables
2. Add each variable
3. Redeploy app

## Troubleshooting

**Deployment fails?**
- Check build logs in DigitalOcean dashboard
- Verify `app.yaml` syntax
- Ensure GitHub repo is accessible

**App not starting?**
- Check `run_command` is correct
- Verify port is 3000
- Check environment variables

**Domain not working?**
- Wait for DNS propagation (24-48 hours)
- Verify DNS records
- Check app domain settings

