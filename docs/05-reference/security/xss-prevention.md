# XSS Prevention Guide

Cross-Site Scripting (XSS) prevention strategies.

## React's Built-in Protection

React automatically escapes content:

```tsx
// SAFE - React escapes automatically
<div>{userInput}</div>
```

## When You Need HTML

Use DOMPurify to sanitize:

```tsx
import DOMPurify from 'dompurify';

function SafeHTML({ content }: { content: string }) {
  const clean = DOMPurify.sanitize(content);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

## Server-Side Sanitization

```typescript
import DOMPurify from 'dompurify';

export function sanitizeHTML(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em'],
    ALLOWED_ATTR: [],
  });
}
```

## Never Do This

```tsx
// FORBIDDEN - No sanitization
<div dangerouslySetInnerHTML={{ __html: userContent }} />

// FORBIDDEN - String interpolation
const html = `<div>${userInput}</div>`;

// FORBIDDEN - eval()
eval(userCode);
```

## URL Validation

Always validate URLs before using:

```typescript
function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}
```

## Content Security Policy

CSP is configured in `next.config.ts`:

```typescript
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self';
  style-src 'self' 'unsafe-inline';
  img-src 'self' https:;
`;
```

## Best Practices

- Prefer React's automatic escaping
- Use DOMPurify when HTML is needed
- Validate all URLs
- Never use `eval()` or `Function()`
- Keep CSP strict
- Sanitize on both client and server

