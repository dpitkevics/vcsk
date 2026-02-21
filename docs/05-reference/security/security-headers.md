# Security Headers Configuration

Security headers are configured in `next.config.ts` and middleware.

## Headers in next.config.ts

```typescript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];
```

## Content Security Policy

CSP is configured in `next.config.ts`:

```typescript
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https:;
  font-src 'self';
  connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.stripe.com;
  frame-src 'self' https://js.stripe.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`;
```

## Header Explanations

### Strict-Transport-Security (HSTS)
Forces HTTPS connections. Prevents downgrade attacks.

### X-Frame-Options
Prevents clickjacking. `SAMEORIGIN` allows same-site embedding.

### X-Content-Type-Options
Prevents MIME type sniffing. Forces declared content type.

### Referrer-Policy
Controls referrer information sent with requests.

### Permissions-Policy
Restricts browser features (camera, microphone, etc.).

### Content-Security-Policy
Controls resource loading. Prevents XSS attacks.

## Testing Headers

Use browser DevTools:
1. Open Network tab
2. Reload page
3. Check Response Headers

Or use online tools:
- https://securityheaders.com
- https://observatory.mozilla.org

## Best Practices

- Keep CSP strict but functional
- Test after adding new external resources
- Update CSP when adding new integrations
- Monitor CSP violations in console
- Use report-uri for CSP violation reporting

