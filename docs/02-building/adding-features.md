# Adding Features

This guide shows how to add complete features following the project's architecture.

## Feature: User Profile with Edit

### Step 1: Create Validator

```tsx
// src/validators/profile.validators.ts
import { z } from 'zod';

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
```

### Step 2: Add Repository Method

```tsx
// src/repositories/user.repository.ts
async updateProfile(userId: string, input: UpdateProfileInput): Promise<User> {
  // Implementation
}
```

### Step 3: Add Service Method

```tsx
// src/services/user.service.ts
async updateUserProfile(userId: string, input: UpdateProfileInput): Promise<Result<User, Error>> {
  // Validation, business logic, call repository
}
```

### Step 4: Create Server Action

```tsx
// src/app/actions/profile.actions.ts
'use server';

export async function updateProfileAction(formData: FormData) {
  const input = updateProfileSchema.safeParse(Object.fromEntries(formData));
  if (!input.success) return { error: input.error.flatten() };
  
  const service = getUserService();
  return service.updateUserProfile(userId, input.data);
}
```

### Step 5: Create Page Component

```tsx
// src/app/profile/page.tsx
import { UpdateProfileForm } from '@/components/forms/update-profile-form';

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <UpdateProfileForm />
    </div>
  );
}
```

## Architecture Flow

```
Page Component
    ↓
Server Action (validates input)
    ↓
Service (business logic)
    ↓
Repository (data access)
    ↓
Database
```

## Key Principles

1. **Always validate** - Use Zod schemas
2. **Separate concerns** - UI, logic, data in different layers
3. **Use Result type** - For operations that can fail
4. **Handle errors** - Every async operation needs error handling

