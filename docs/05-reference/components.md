# Component Library Reference

Complete reference for all UI Kit components.

## Primitives

### Button

```tsx
import { Button } from '@/components/ui/button';

<Button variant="default" size="default">Click me</Button>
```

**Variants:** default, destructive, outline, secondary, ghost, link
**Sizes:** default, sm, lg, icon

### Input

```tsx
import { Input } from '@/components/ui/input';

<Input type="email" placeholder="Email" />
```

### Card

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

### Link

```tsx
import { Link } from '@/components/ui/link';

<Link href="/about">About</Link>
<Link href="https://external.com" external>External</Link>
```

### Badge

```tsx
import { Badge } from '@/components/ui/badge';

<Badge variant="default">New</Badge>
```

**Variants:** default, secondary, destructive, outline

### Spinner

```tsx
import { Spinner } from '@/components/ui/spinner';

<Spinner size="md" />
```

**Sizes:** sm, md, lg

### Skeleton

```tsx
import { Skeleton } from '@/components/ui/skeleton';

<Skeleton className="h-4 w-full" />
```

## Advanced Components

### Dialog

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    Content
  </DialogContent>
</Dialog>
```

### Table

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Alert

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

<Alert>
  <AlertTitle>Title</AlertTitle>
  <AlertDescription>Description</AlertDescription>
</Alert>
```

### Tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

<Tabs>
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content</TabsContent>
</Tabs>
```

## Layout Components

### Navbar

```tsx
import { Navbar } from '@/components/layouts/navbar';

<Navbar
  brand={{ name: 'My Brand', href: '/' }}
  items={[
    { label: 'About', href: '/about' },
  ]}
  actions={<Button>Login</Button>}
/>
```

## Usage Patterns

### Composing Components

```tsx
<Card>
  <CardHeader>
    <CardTitle>User Profile</CardTitle>
  </CardHeader>
  <CardContent>
    <div className="space-y-4">
      <Input placeholder="Name" />
      <Button>Save</Button>
    </div>
  </CardContent>
</Card>
```

### Styling

All components accept `className`:

```tsx
<Button className="custom-class">Click</Button>
```

### Variants

Use `cva` for component variants (see component source).

## Best Practices

- Always use UI Kit components
- Compose components for complex UIs
- Use design tokens for styling
- Follow accessibility guidelines
- Test with different brand configurations

