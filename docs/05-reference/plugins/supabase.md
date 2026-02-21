# Supabase Integration Plugin

## What This Plugin Provides

The Supabase plugin adds complete authentication, database, and storage capabilities to your project.

## Generated Files

```
src/lib/supabase/
├── client.ts          # Browser client for client components
├── server.ts          # Server client for Server Components/Actions
└── middleware.ts      # Middleware helper for session management

src/middleware.ts      # Main middleware with auth checks
src/hooks/
└── use-auth.ts        # React hook for auth state
```

## Environment Variables Required

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key  # Optional, for admin operations
```

## Usage Patterns

### Client-Side Authentication

```typescript
'use client';
import { useAuth } from '@/hooks/use-auth';
import { createClient } from '@/lib/supabase/client';

export function UserProfile() {
  const { user, loading } = useAuth();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return <div>Welcome, {user.email}</div>;
}
```

### Server-Side Data Access

```typescript
import { createClient } from '@/lib/supabase/server';

export async function getUserData() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return data;
}
```

### Protected Routes

The middleware automatically protects routes defined in `PROTECTED_ROUTES`. To add new protected routes:

```typescript
// src/middleware.ts
const PROTECTED_ROUTES = ['/dashboard', '/settings', '/your-new-route'];
```

## Database Setup

After generating your project:

1. Go to your Supabase dashboard
2. Create tables in the SQL Editor
3. Set up Row Level Security (RLS) policies
4. Generate TypeScript types: `npx supabase gen types typescript --project-id your-project-id > src/types/database.types.ts`

## Common Extensions

### Adding a Repository

```typescript
// src/repositories/user.repository.ts
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database.types';

export class UserRepository {
  async findById(id: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  }
}
```

### Adding a Service

```typescript
// src/services/user.service.ts
import { UserRepository } from '@/repositories/user.repository';

export class UserService {
  constructor(private userRepo: UserRepository) {}

  async getUserProfile(userId: string) {
    return await this.userRepo.findById(userId);
  }
}
```

## Security Notes

- Always use RLS policies in Supabase
- Never expose service role key to client
- Validate user permissions in middleware
- Use parameterized queries (Supabase handles this)

