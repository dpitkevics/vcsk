# Rate Limiting Setup

Protect your API from abuse with rate limiting.

## Implementation

Rate limiting uses Upstash Redis:

```typescript
// src/lib/rate-limit.ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '10 s'),
});
```

## Usage in API Routes

```typescript
export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
  const { success, limit, remaining, reset } = await ratelimit.limit(ip);
  
  if (!success) {
    return new Response('Too Many Requests', {
      status: 429,
      headers: {
        'X-RateLimit-Limit': limit.toString(),
        'X-RateLimit-Remaining': remaining.toString(),
        'X-RateLimit-Reset': reset.toString(),
        'Retry-After': '60',
      },
    });
  }
  
  // Process request
}
```

## Rate Limit Strategies

### Sliding Window

```typescript
Ratelimit.slidingWindow(10, '10 s') // 10 requests per 10 seconds
```

### Fixed Window

```typescript
Ratelimit.fixedWindow(100, '1 m') // 100 requests per minute
```

### Token Bucket

```typescript
Ratelimit.tokenBucket(10, '10 s', 5) // 10 tokens, refill 5 per 10s
```

## Different Limits

### Public Endpoints

```typescript
const publicLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(100, '1 m'),
});
```

### Auth Endpoints

```typescript
const authLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, '1 m'), // Stricter
});
```

### API Endpoints

```typescript
const apiLimiter = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(1000, '1 h'),
});
```

## Identifier Strategies

### By IP

```typescript
const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
await ratelimit.limit(ip);
```

### By User ID

```typescript
const userId = session.user.id;
await ratelimit.limit(`user:${userId}`);
```

### By Endpoint

```typescript
const endpoint = new URL(request.url).pathname;
await ratelimit.limit(`${ip}:${endpoint}`);
```

## Best Practices

- Use stricter limits on auth endpoints
- Different limits for different user tiers
- Return proper 429 status with headers
- Include Retry-After header
- Log rate limit violations
- Whitelist trusted IPs if needed

