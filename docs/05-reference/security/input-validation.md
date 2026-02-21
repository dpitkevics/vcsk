# Input Validation Guide

All user input MUST be validated with Zod schemas.

## Basic Validation

```typescript
import { z } from 'zod';

const emailSchema = z.string().email();
const ageSchema = z.number().int().min(13).max(120);
```

## Form Validation

```typescript
const registerSchema = z.object({
  email: z.string().email().max(255),
  name: z.string().min(2).max(100),
  password: z.string().min(8).regex(/[A-Z]/).regex(/[a-z]/).regex(/[0-9]/),
});

type RegisterInput = z.infer<typeof registerSchema>;
```

## Server Action Validation

```typescript
'use server';

export async function registerAction(formData: FormData) {
  const input = registerSchema.safeParse({
    email: formData.get('email'),
    name: formData.get('name'),
    password: formData.get('password'),
  });
  
  if (!input.success) {
    return { error: input.error.flatten() };
  }
  
  // Proceed with validated data
  return await authService.register(input.data);
}
```

## API Route Validation

```typescript
export async function POST(request: Request) {
  const body = await request.json();
  const input = schema.safeParse(body);
  
  if (!input.success) {
    return NextResponse.json(
      { error: input.error.flatten() },
      { status: 400 }
    );
  }
  
  // Use validated input
}
```

## Common Validation Patterns

### Email
```typescript
z.string().email('Invalid email address').max(255)
```

### URL
```typescript
z.string().url('Invalid URL')
```

### UUID
```typescript
z.string().uuid('Invalid UUID format')
```

### Enum
```typescript
z.enum(['option1', 'option2', 'option3'])
```

### Optional Fields
```typescript
z.string().optional()
z.string().nullable()
```

## Best Practices

- Validate ALL user input
- Use strict schemas (no `.optional()` unless needed)
- Provide clear error messages
- Validate on both client and server
- Never trust client-side validation alone

