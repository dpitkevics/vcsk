# Adding New Pages

Creating new pages in Next.js App Router is straightforward.

## Basic Page

Create a file in `src/app/`:

```tsx
// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">About Us</h1>
      <p>Your content here...</p>
    </div>
  );
}
```

This automatically creates the route `/about`.

## Page with Layout

Use route groups for shared layouts:

```tsx
// src/app/(marketing)/about/page.tsx
import { Navbar } from '@/components/layouts/navbar';

export default function AboutPage() {
  return (
    <>
      <Navbar brand={{ name: 'My Brand' }} />
      <div className="container mx-auto px-4 py-12">
        <h1>About Us</h1>
      </div>
    </>
  );
}
```

## Dynamic Routes

```tsx
// src/app/blog/[slug]/page.tsx
export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <div>Blog post: {params.slug}</div>;
}
```

## Server Components

Pages are Server Components by default. Fetch data directly:

```tsx
// src/app/products/page.tsx
export default async function ProductsPage() {
  const products = await fetchProducts();
  
  return (
    <div>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## Best Practices

- Use UI Kit components
- Follow the design system
- Keep pages focused (move complex logic to services)
- Use route groups for shared layouts

