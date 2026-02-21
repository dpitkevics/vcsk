# Page Plugins Reference

## Available Page Plugins

### Landing Page (`landing`)

**What it provides:**
- Hero section with CTA buttons
- Features section
- Pricing section
- Navigation bar

**Usage:**
```typescript
// src/app/page.tsx
import { Hero } from '@/components/sections/hero';
import { Features } from '@/components/sections/features';
import { Pricing } from '@/components/sections/pricing';

export default function HomePage() {
  return (
    <>
      <Hero 
        title="Welcome"
        description="Your description"
        primaryAction={{ label: "Get Started", href: "/register" }}
      />
      <Features features={[...]} />
      <Pricing plans={[...]} />
    </>
  );
}
```

### Auth Pages (`auth`)

**What it provides:**
- `/login` - Sign in page
- `/register` - Registration page
- `/forgot-password` - Password reset page

**Customization:**
- Add form validation
- Connect to Supabase auth
- Add social login buttons
- Customize styling

### Dashboard Page (`dashboard`)

**What it provides:**
- Basic dashboard layout
- Placeholder cards

**Common Extensions:**
```typescript
// Add user-specific data
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // Fetch user data
  const userData = await getUserData(user.id);
  
  return (
    <div>
      <h1>Welcome, {userData.name}</h1>
      {/* Dashboard content */}
    </div>
  );
}
```

### Blog Page (`blog`)

**What it provides:**
- Blog listing page
- Sample blog post card

**Extensions:**
- Add blog post detail page
- Connect to CMS or database
- Add pagination
- Add categories/tags

### Pricing Page (`pricing`)

**What it provides:**
- Pricing page using Pricing section component
- Pre-configured plans

**Integration with Stripe:**
```typescript
'use server';
import { createCheckoutSession } from '@/lib/stripe/checkout';

export async function handlePlanSelect(priceId: string) {
  const session = await createCheckoutSession({
    priceId,
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
  });
  
  redirect(session.url!);
}
```

### Contact Page (`contact`)

**What it provides:**
- Contact form
- Form fields for name, email, message

**Extensions:**
- Add form submission handler
- Send email via Resend
- Add form validation
- Show success/error states

## Customizing Pages

All pages are templates - customize them freely:

1. Modify the page component directly
2. Add new sections using UI kit components
3. Connect to your services/repositories
4. Add authentication/authorization checks

## Adding New Pages

1. Create new page in `src/app/your-page/page.tsx`
2. Use UI kit components
3. Follow the same patterns as existing pages
4. Add to navigation if needed

