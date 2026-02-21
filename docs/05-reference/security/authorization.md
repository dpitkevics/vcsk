# Authorization Patterns

Role-based access control (RBAC) implementation guide.

## Role Definition

Roles are stored in user metadata:

```typescript
interface UserMetadata {
  role: 'user' | 'admin';
}
```

## Authorization Helpers

### Require Authentication

```typescript
// src/lib/auth.ts
export async function requireAuth() {
  const supabase = await createClient();
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error || !session) {
    redirect('/login');
  }
  
  return session;
}
```

### Require Role

```typescript
export async function requireRole(allowedRoles: string[]) {
  const session = await requireAuth();
  const userRole = session.user.user_metadata?.role;
  
  if (!userRole || !allowedRoles.includes(userRole)) {
    throw new Error('Forbidden');
  }
  
  return session;
}
```

## Usage Patterns

### In Server Actions

```typescript
'use server';

export async function adminAction() {
  await requireRole(['admin']);
  // Admin-only logic
}
```

### In API Routes

```typescript
export async function GET(request: Request) {
  const session = await requireAuth();
  
  if (session.user.user_metadata?.role !== 'admin') {
    return new Response('Forbidden', { status: 403 });
  }
  
  // Admin logic
}
```

### In Pages

```typescript
export default async function AdminPage() {
  await requireRole(['admin']);
  // Page content
}
```

## Resource-Level Authorization

Always verify ownership:

```typescript
export async function updateDocument(documentId: string, userId: string) {
  const document = await documentRepo.findById(documentId);
  
  if (document.userId !== userId && !isAdmin(userId)) {
    throw new Error('Forbidden');
  }
  
  return documentRepo.update(documentId, updates);
}
```

## Best Practices

- Check authorization at multiple layers
- Verify resource ownership
- Use middleware for route-level checks
- Implement row-level security in database
- Log authorization failures

