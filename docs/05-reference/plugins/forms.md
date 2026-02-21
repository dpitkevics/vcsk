# Forms Component Plugin

## What This Plugin Provides

Reusable form field components with consistent styling and error handling.

## Generated Components

```
src/components/forms/
├── form-field.tsx     # Form field wrapper with label/error
└── index.ts           # Exports
```

## Usage Patterns

### Basic Form Field

```typescript
import { FormField } from '@/components/forms';
import { Input } from '@/components/ui/input';

<FormField label="Email" required>
  <Input type="email" placeholder="you@example.com" />
</FormField>
```

### With Error Handling

```typescript
import { FormField } from '@/components/forms';
import { Input } from '@/components/ui/input';

<FormField 
  label="Password" 
  required 
  error={errors.password}
>
  <Input type="password" />
</FormField>
```

### Complete Form Example

```typescript
'use client';
import { useState } from 'react';
import { FormField } from '@/components/forms';
import { Input, Button } from '@/components/ui';

export function LoginForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <form>
      <FormField label="Email" required error={errors.email}>
        <Input type="email" name="email" />
      </FormField>
      
      <FormField label="Password" required error={errors.password}>
        <Input type="password" name="password" />
      </FormField>
      
      <Button type="submit">Sign In</Button>
    </form>
  );
}
```

## Common Extensions

### Form Validation Hook

```typescript
// src/hooks/use-form-validation.ts
import { z } from 'zod';

export function useFormValidation<T>(schema: z.ZodSchema<T>) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: unknown) => {
    const result = schema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  return { errors, validate };
}
```

## Best Practices

- Always use FormField for consistency
- Show validation errors inline
- Mark required fields clearly
- Use proper input types (email, password, etc.)
- Validate with Zod on submit

