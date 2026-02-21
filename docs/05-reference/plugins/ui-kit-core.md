# UI Kit Core Plugin

## What This Plugin Provides

Complete UI component library built on design tokens. All components are accessible, typed, and follow the brand design system.

## Generated Components

```
src/components/ui/
├── alert.tsx          # Alert/notification component
├── badge.tsx          # Badge/tag component
├── button.tsx         # Button with variants
├── card.tsx           # Card container
├── dialog.tsx         # Modal dialog
├── input.tsx          # Text input
├── link.tsx           # Link component (internal/external)
├── skeleton.tsx       # Loading skeleton
├── spinner.tsx        # Loading spinner
├── table.tsx          # Data table
└── tabs.tsx           # Tab navigation
```

## Usage Patterns

### Always Use UI Kit Components

```typescript
// ✅ CORRECT
import { Button, Card, Input } from '@/components/ui';

// ❌ WRONG
<button className="...">Click</button>
```

### Component Variants

```typescript
import { Button } from '@/components/ui/button';

// Primary button
<Button>Click me</Button>

// Secondary button
<Button variant="outline">Cancel</Button>

// Destructive button
<Button variant="destructive">Delete</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

### Composing Components

```typescript
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    <Button>Action</Button>
  </CardContent>
</Card>
```

## Design Token Usage

All components use design tokens. Never hardcode:

```typescript
// ✅ CORRECT - uses design tokens
<Button className="bg-primary-500 text-white">

// ❌ WRONG - hardcoded colors
<Button className="bg-blue-500 text-white">
```

## Common Extensions

### Custom Component Using UI Kit

```typescript
// src/components/custom/feature-card.tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function FeatureCard({ title, description }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
        <Button>Learn More</Button>
      </CardContent>
    </Card>
  );
}
```

## Accessibility

All components are built with accessibility in mind:
- Keyboard navigation
- ARIA labels
- Focus management
- Screen reader support

## Styling Guidelines

- Use Tailwind classes that reference design tokens
- Extend components via `className` prop
- Don't modify UI kit components directly
- Create wrapper components for customizations

