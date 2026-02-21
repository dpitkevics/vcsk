# Your First Feature

Let's build a simple "Contact Us" page to understand the workflow.

## Step 1: Create the Page

Create `src/app/contact/page.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <Input placeholder="Your name" />
            <Input type="email" placeholder="Your email" />
            <textarea
              placeholder="Your message"
              className="flex min-h-[120px] w-full rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm"
            />
            <Button type="submit">Send Message</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

## Step 2: Add Navigation

Update your navbar to include the contact link (if you have one).

## Step 3: Test It

1. Run `npm run dev`
2. Visit `http://localhost:3000/contact`
3. You should see your contact form!

## Next Steps

- Add form validation (see `docs/02-building/adding-features.md`)
- Connect to email service (see integration docs)
- Style it with your brand colors

## Tips

- Always use UI Kit components (`Button`, `Input`, `Card`)
- Follow the project structure
- Ask AI in Cursor for help - it knows the patterns!

