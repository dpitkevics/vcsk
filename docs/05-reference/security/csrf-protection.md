# CSRF Protection

Cross-Site Request Forgery (CSRF) prevention.

## Server Actions (Automatic)

Next.js Server Actions have built-in CSRF protection:

```typescript
'use server';

export async function updateProfile(formData: FormData) {
  // CSRF-protected automatically
  // No additional code needed
}
```

## API Routes (Manual)

For API routes, verify origin:

```typescript
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowedOrigin = process.env.NEXT_PUBLIC_APP_URL;
  
  if (origin && origin !== allowedOrigin) {
    return new Response('Forbidden', { status: 403 });
  }
  
  // Process request
}
```

## Cookie Settings

Secure cookies prevent CSRF:

```typescript
// In middleware or API route
response.cookies.set('session', value, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',
  path: '/',
});
```

## SameSite Cookie Attribute

- `Strict` - Best security, cookies only sent in same-site requests
- `Lax` - Cookies sent on top-level navigation
- `None` - Requires Secure flag, allows cross-site

## Best Practices

- Use Server Actions for forms (automatic CSRF protection)
- Verify origin for API routes
- Use SameSite=Strict cookies
- Never use GET for state-changing operations
- Validate referer header (additional check)

## Testing CSRF Protection

1. Create form on external site
2. Try to submit to your API
3. Should be blocked by CSRF protection

