-- Blog Schema for Supabase
-- Run this SQL in your Supabase SQL Editor to set up the blog tables

-- Create blog_categories table
CREATE TABLE IF NOT EXISTS blog_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image_url TEXT,
  read_time_minutes INTEGER NOT NULL DEFAULT 5,
  category TEXT NOT NULL,
  category_id UUID REFERENCES blog_categories(id) ON DELETE SET NULL,
  tags TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT FALSE,
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  author_id UUID,
  author_name TEXT DEFAULT 'Admin',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_is_featured ON blog_posts(is_featured) WHERE is_featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published) WHERE published = TRUE;
CREATE INDEX IF NOT EXISTS idx_blog_categories_slug ON blog_categories(slug);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blog_categories_updated_at ON blog_categories;
CREATE TRIGGER update_blog_categories_updated_at
  BEFORE UPDATE ON blog_categories
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (optional but recommended)
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
DROP POLICY IF EXISTS "Public can read published posts" ON blog_posts;
CREATE POLICY "Public can read published posts" ON blog_posts
  FOR SELECT USING (published = TRUE);

DROP POLICY IF EXISTS "Public can read categories" ON blog_categories;
CREATE POLICY "Public can read categories" ON blog_categories
  FOR SELECT USING (TRUE);

-- Insert sample categories
INSERT INTO blog_categories (name, slug, description) VALUES
  ('Tutorial', 'tutorial', 'Step-by-step guides and tutorials'),
  ('Guide', 'guide', 'In-depth guides and best practices'),
  ('News', 'news', 'Latest news and announcements'),
  ('Tips', 'tips', 'Quick tips and tricks')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample blog posts
INSERT INTO blog_posts (slug, title, excerpt, content, read_time_minutes, category, tags, is_featured, published, published_at) VALUES
(
  'getting-started-with-nextjs',
  'Getting Started with Next.js',
  'Learn how to build modern web applications with Next.js, the React framework for production.',
  '# Getting Started with Next.js

Next.js is a powerful React framework that makes it easy to build fast, SEO-friendly web applications.

## Why Next.js?

- **Server-Side Rendering**: Get better SEO and faster initial page loads
- **File-Based Routing**: Simply create files in the app directory
- **API Routes**: Build your backend API alongside your frontend
- **Built-in Optimizations**: Automatic image optimization, code splitting, and more

## Getting Started

To create a new Next.js app, run:

```bash
npx create-next-app@latest my-app
```

Then start the development server:

```bash
cd my-app
npm run dev
```

## Key Features

### App Router

The App Router is the new way to build Next.js applications. It uses React Server Components by default and supports layouts, loading states, and error handling out of the box.

### Server Components

Server Components let you render components on the server, reducing the JavaScript sent to the client and improving performance.

Happy coding!',
  5,
  'Tutorial',
  ARRAY['nextjs', 'react', 'tutorial', 'web-development'],
  TRUE,
  TRUE,
  NOW() - INTERVAL '2 days'
),
(
  'mastering-tailwind-css',
  'Mastering Tailwind CSS',
  'Discover how to build beautiful, responsive UIs quickly with Tailwind CSS utility classes.',
  '# Mastering Tailwind CSS

Tailwind CSS is a utility-first CSS framework that lets you build custom designs without leaving your HTML.

## Key Benefits

- **Rapid Development**: Style elements directly in your markup
- **Consistent Design**: Use a predefined design system
- **Responsive**: Easy-to-use responsive modifiers
- **Dark Mode**: Built-in dark mode support

## Getting Started

Install Tailwind CSS:

```bash
npm install tailwindcss
npx tailwindcss init
```

## Example Components

### Button

```jsx
<button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90">
  Click Me
</button>
```

### Card

```jsx
<div className="bg-card rounded-lg shadow-md p-6">
  <h3 className="text-lg font-semibold">Card Title</h3>
  <p className="text-muted-foreground">Card content goes here.</p>
</div>
```

## Responsive Design

Tailwind makes responsive design easy with breakpoint prefixes:

```jsx
<div className="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>
```

Start building beautiful interfaces today!',
  8,
  'Guide',
  ARRAY['tailwind', 'css', 'design', 'responsive'],
  FALSE,
  TRUE,
  NOW() - INTERVAL '5 days'
),
(
  'building-with-supabase',
  'Building with Supabase',
  'Learn how to add authentication, database, and real-time features to your app with Supabase.',
  '# Building with Supabase

Supabase is an open-source Firebase alternative that provides all the backend services you need.

## Features

- **Authentication**: Email, social, and magic link auth
- **Database**: PostgreSQL with real-time subscriptions
- **Storage**: File storage with CDN
- **Edge Functions**: Serverless functions

## Quick Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key
3. Install the client:

```bash
npm install @supabase/supabase-js
```

## Authentication Example

```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(url, key);

// Sign up
const { data, error } = await supabase.auth.signUp({
  email: "user@example.com",
  password: "password123",
});
```

## Database Queries

```typescript
// Fetch data
const { data, error } = await supabase
  .from("posts")
  .select("*")
  .order("created_at", { ascending: false });

// Insert data
const { data, error } = await supabase
  .from("posts")
  .insert({ title: "New Post", content: "Hello!" });
```

You are ready to build!',
  6,
  'Tutorial',
  ARRAY['supabase', 'database', 'backend', 'authentication'],
  TRUE,
  TRUE,
  NOW() - INTERVAL '7 days'
),
(
  'stripe-payments-guide',
  'Accepting Payments with Stripe',
  'A comprehensive guide to integrating Stripe payments into your Next.js application.',
  '# Accepting Payments with Stripe

Stripe makes it easy to accept payments online. Here is how to get started.

## Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the dashboard
3. Install the SDK:

```bash
npm install stripe @stripe/stripe-js
```

## Environment Variables

Add these to your `.env.local`:

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## Creating a Checkout Session

```typescript
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const session = await stripe.checkout.sessions.create({
  mode: "payment",
  line_items: [
    {
      price: "price_xxx",
      quantity: 1,
    },
  ],
  success_url: "https://example.com/success",
  cancel_url: "https://example.com/cancel",
});
```

## Handling Webhooks

Webhooks let you know when payments are completed:

```typescript
export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature")!;

  const event = stripe.webhooks.constructEvent(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );

  switch (event.type) {
    case "checkout.session.completed":
      // Handle successful payment
      break;
  }
}
```

Start accepting payments today!',
  10,
  'Guide',
  ARRAY['stripe', 'payments', 'ecommerce', 'checkout'],
  FALSE,
  TRUE,
  NOW() - INTERVAL '10 days'
),
(
  'ai-coding-best-practices',
  'AI Coding Best Practices',
  'Tips and tricks for getting the most out of AI-assisted coding with tools like Cursor.',
  '# AI Coding Best Practices

AI-assisted coding tools like Cursor can dramatically speed up your development workflow. Here are some best practices.

## Writing Good Prompts

### Be Specific

Bad: "Make a dashboard"

Good: "Create a user dashboard page at /dashboard that shows:
- User profile card with avatar and name
- Subscription status (free/pro)
- Recent activity list (last 5 items)
- A button to upgrade to pro plan"

### Include Context

- Mention relevant files
- Reference existing patterns
- Specify technologies to use

### Ask for What You Need

- "Use Zod for validation"
- "Include loading and error states"
- "Follow the existing component patterns"

## Code Review

Always review AI-generated code for:

1. **Security issues**: SQL injection, XSS, etc.
2. **Performance**: Unnecessary re-renders, N+1 queries
3. **Best practices**: Proper error handling, types

## Iterating

Start simple and iterate:

1. Get basic functionality working
2. Add error handling
3. Improve UX with loading states
4. Add tests

Happy coding with AI!',
  7,
  'Tips',
  ARRAY['ai', 'cursor', 'productivity', 'best-practices'],
  FALSE,
  TRUE,
  NOW() - INTERVAL '3 days'
)
ON CONFLICT (slug) DO NOTHING;

