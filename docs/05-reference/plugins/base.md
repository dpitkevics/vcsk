# Base Plugin

## What This Plugin Provides

Essential project infrastructure: utilities, types, configuration, and base files.

## Generated Files

```
src/utils/
├── cn.ts              # Class name utility (clsx + tailwind-merge)
└── result.ts          # Result type for error handling

src/types/
└── common.ts          # Common TypeScript types

src/config/
├── env.ts             # Environment variable validation
└── brand.config.ts    # Brand design system config

src/lib/
└── rate-limit.ts      # Rate limiting utility

src/styles/
└── brand.css          # CSS custom properties for design tokens

src/app/
├── layout.tsx         # Root layout
└── page.tsx           # Home page
```

## Usage Patterns

### Class Name Utility

```typescript
import { cn } from '@/utils/cn';

<div className={cn(
  'base-classes',
  condition && 'conditional-class',
  className // from props
)} />
```

### Result Type for Error Handling

```typescript
import { ok, err, type Result } from '@/utils/result';

async function fetchUser(id: string): Promise<Result<User, Error>> {
  try {
    const user = await getUser(id);
    return ok(user);
  } catch (error) {
    return err(error as Error);
  }
}

// Usage
const result = await fetchUser('123');
if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error);
}
```

### Environment Variables

```typescript
import { env } from '@/config/env';

// Type-safe access
const apiKey = env.STRIPE_SECRET_KEY; // TypeScript knows it's string | undefined
```

### Rate Limiting

```typescript
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const limit = await checkRateLimit(ip);
  
  if (!limit.success) {
    return new Response('Too Many Requests', { status: 429 });
  }
  
  // Process request...
}
```

## Brand Configuration

The brand config is generated from wizard settings:

```typescript
import { createBrandConfig } from '@/config/brand.config';

const brand = createBrandConfig({
  brand: { name: 'My App' },
  colors: { primary: '#0066FF', accent: '#FF6B4A', neutral: '#0A0A0B' },
  typography: { display: 'Inter', body: 'Inter', mono: 'JetBrains Mono' },
});
```

## Common Extensions

### Additional Utilities

```typescript
// src/utils/format.ts
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
```

### Custom Types

```typescript
// src/types/api.ts
export interface ApiResponse<T> {
  data: T;
  error?: string;
  timestamp: string;
}
```

