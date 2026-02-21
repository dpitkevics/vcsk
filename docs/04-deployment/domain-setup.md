# Domain Setup Guide

How to purchase and connect a domain to your deployed app.

## Purchasing a Domain

### Recommended Registrars

1. **Namecheap** - Good prices, easy interface
2. **Google Domains** - Simple, reliable
3. **Cloudflare** - At-cost pricing, great DNS
4. **GoDaddy** - Popular, many options

### Steps

1. Search for your desired domain
2. Add to cart and checkout
3. Complete purchase
4. Access domain management panel

## Connecting Domain to Vercel

### In Vercel Dashboard

1. Go to Project → Settings → Domains
2. Click "Add Domain"
3. Enter your domain: `yourdomain.com`
4. Follow DNS instructions

### DNS Configuration

At your domain registrar, add:

**For root domain (yourdomain.com):**
- Type: A
- Name: @
- Value: 76.76.21.21
- TTL: 3600

**For www (www.yourdomain.com):**
- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com
- TTL: 3600

### Wait for Propagation

- DNS changes take 24-48 hours
- Check status: https://dnschecker.org
- Vercel will show "Valid Configuration" when ready

## Connecting Domain to DigitalOcean

### In DigitalOcean Dashboard

1. Go to App → Settings → Domains
2. Click "Add Domain"
3. Enter domain name
4. Choose DNS configuration method

### Option 1: Use DigitalOcean Nameservers

1. Copy nameservers from DigitalOcean
2. At registrar, update nameservers to DigitalOcean's
3. DNS fully managed by DigitalOcean

### Option 2: Configure DNS Records

At your registrar, add records from DigitalOcean:
- A Record pointing to app IP
- Or CNAME as specified

## SSL Certificate

Both Vercel and DigitalOcean provide free SSL:
- **Vercel**: Automatic via Let's Encrypt
- **DigitalOcean**: Automatic SSL certificates

No action needed - certificates provision automatically.

## Best Practices

- **Use www or non-www** - Choose one and redirect the other
- **Enable HTTPS only** - Force HTTPS in app settings
- **Set proper TTL** - 3600 seconds is standard
- **Keep records updated** - Update if you change hosting

## Troubleshooting

**Domain not connecting?**
- Wait 24-48 hours for DNS propagation
- Verify DNS records are correct
- Check domain status in hosting dashboard

**SSL not working?**
- Wait for certificate provisioning (can take hours)
- Verify domain is properly connected
- Check certificate status in dashboard

**Redirects not working?**
- Configure redirects in hosting dashboard
- Use middleware for custom redirects
- Check DNS records are correct

