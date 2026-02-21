# PostHog Integration Plugin

## What This Plugin Provides

Product analytics and feature flags with PostHog.

## Generated Files

```
src/lib/analytics/
└── client.ts          # PostHog initialization

src/components/
└── analytics-provider.tsx  # React provider component
```

## Environment Variables Required

```env
POSTHOG_KEY=phc_...
POSTHOG_HOST=https://us.i.posthog.com  # Optional, defaults to US
```

## Usage Patterns

### Tracking Events

```typescript
'use client';
import { posthog } from '@/lib/analytics/client';

export function TrackedButton() {
  const handleClick = () => {
    posthog.capture('button_clicked', {
      button_name: 'signup',
      page: 'landing',
    });
  };

  return <button onClick={handleClick}>Sign Up</button>;
}
```

### Identifying Users

```typescript
'use client';
import { posthog } from '@/lib/analytics/client';
import { useAuth } from '@/hooks/use-auth';

export function UserTracker() {
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      posthog.identify(user.id, {
        email: user.email,
        name: user.name,
      });
    }
  }, [user]);

  return null;
}
```

### Feature Flags

```typescript
'use client';
import { posthog } from '@/lib/analytics/client';
import { useState, useEffect } from 'react';

export function FeatureFlag({ flag, children }: { flag: string; children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    posthog.onFeatureFlags(() => {
      setEnabled(posthog.isFeatureEnabled(flag));
    });
  }, [flag]);

  if (!enabled) return null;
  return <>{children}</>;
}
```

## Setup Steps

1. Create account at posthog.com
2. Get project API key
3. Add to `.env.local`
4. The `AnalyticsProvider` is automatically included in layout

## Common Extensions

### Custom Event Tracking Hook

```typescript
// src/hooks/use-track.ts
import { posthog } from '@/lib/analytics/client';

export function useTrack() {
  return {
    track: (event: string, properties?: Record<string, unknown>) => {
      posthog.capture(event, properties);
    },
    identify: (userId: string, traits?: Record<string, unknown>) => {
      posthog.identify(userId, traits);
    },
  };
}
```

## Best Practices

- Track meaningful user actions
- Include relevant context in event properties
- Don't track sensitive data (passwords, tokens)
- Use consistent event naming (snake_case)
- Test feature flags before deploying

