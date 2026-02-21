# Authentication Best Practices

This project uses Supabase Auth for all authentication needs.

## Implementation

### Server-Side

```typescript
import { createClient } from '@/lib/supabase/server';

export async function getSession() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}
```

### Client-Side

```typescript
import { useAuth } from '@/hooks/use-auth';

export function MyComponent() {
  const { user, loading } = useAuth();
  // Use user data
}
```

## Security Requirements

1. **Password Requirements**
   - Minimum 8 characters
   - Must contain uppercase, lowercase, number
   - Validated with Zod schema

2. **Session Management**
   - HttpOnly cookies
   - Secure flag (HTTPS only)
   - SameSite=Strict
   - Automatic refresh

3. **Password Storage**
   - Never store plain text
   - Supabase handles hashing (bcrypt)
   - Never log passwords

## Common Patterns

### Require Authentication

```typescript
// In middleware or page
const session = await getSession();
if (!session) {
  redirect('/login');
}
```

### Check User Role

```typescript
const userRole = session.user.user_metadata?.role;
if (userRole !== 'admin') {
  throw new Error('Forbidden');
}
```

## Best Practices

- Always verify session on protected routes
- Use middleware for route protection
- Never trust client-side auth checks alone
- Implement proper logout (clear session)
- Use secure password reset flows

