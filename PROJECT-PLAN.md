# Vibe Coding Starter Kit - Implementation Plan

## Overview

A marketing website for the Vibe Coding Starter Kit - a tool that allows vibe coders (both technical and non-technical) to quickly start their new business. The website showcases the tool and allows users to purchase it with a one-time payment of $249 (limited-time offer, regular price $499).

## Plan

### Project Vision

**What it is:** Vibe Coding Starter Kit is a tool that allows vibe coders to quickly start their new business. The website showcases this tool and enables users to purchase it.

**Target Audience:** Anyone who wants to start a business - both coders and non-coders. The tool is made beginner-friendly, so it appeals to people without technical backgrounds who want to build their business.

**Problem it solves:** Provides a complete starter kit with all necessary instructions and Cursor integrations, eliminating the need to set up everything from scratch. Saves 100+ hours of development time.

### Features

**Priority Order (Most to Least Important):**

1. **Hero Section** - Sales-focused, compelling hero that encourages users to continue browsing
2. **Demo Video** - Prominent video section showing the tool in action
3. **View Information and Pricing** - Clear information about the kit and pricing details
4. **Comparison Table** - Comparison between Vibe Coding Starter Kit and existing tools (Lovable, Bolt.new) showing why to choose Vibe Coding Starter Kit
5. **Testimonials** - Social proof from users
6. **Contact** - Contact form for inquiries

**Unique Selling Points:**
- Everyone can use it, even non-technical people
- All necessary instructions included
- Cursor integrations help with setup
- Beginner-friendly approach
- Build your business in hours, not weeks

### Pages

**Pages Selected in Wizard:**
- Landing page (Homepage)
- Pricing page
- Contact page
- Style Guide page

**Additional Pages:** None needed at this time

### Navigation Menu

**Main Navigation Links (in order):**
- Home
- Pricing
- Contact

### Pricing Details

**Pricing Structure:** Single one-time purchase

**Pricing Plans:**
- **Regular Price:** $499 (one-time payment)
- **Limited-Time Offer:** $249 (one-time payment)
- **Payment Type:** One-time payment only (no subscriptions)

**What's Included (to be displayed on pricing page):**
- Full Next.js 14 Boilerplate
- Stripe & Authentication pre-built
- Database schema & UI Components
- Lifetime Updates
- Cursor AI integration ready
- Zero config setup
- SEO optimized
- Beautiful UI Kit

### Protected Pages

The following pages must NEVER be deleted during UI rebuilds:
- `/getting-started` - Contains helpful AI prompts and development guides

Before making any UI changes, the AI will remind you to visit `/getting-started` if you haven't already.

### Design & UI

**Design Source:** Google Stitch (AI-generated)

**Stitch Project Location:** `external-designs/stitch-design/stitch_vibe_coding_starter_kit_pricing/`

**Design Analysis (extracted from Stitch HTML + Screenshots):**

**Pages Designed:**
1. **Homepage** (`vibe_coding_starter_kit_homepage/`)
   - Hero section with code preview
   - Demo video section
   - Features grid (6 features)
   - Comparison table with competitors
   - Pricing preview section
   - FAQ section
   - Footer

2. **Pricing Page** (`vibe_coding_starter_kit_pricing/`)
   - Countdown timer (limited-time offer)
   - Single pricing card with $249 (strikethrough $499)
   - Feature list
   - Trust indicators
   - FAQ section
   - Footer

3. **Contact Page** (`vibe_coding_starter_kit_contact/`)
   - Two-column layout (contact info + form)
   - Contact form with fields (name, email, subject, message)
   - Map placeholder
   - FAQ cards section
   - Footer

4. **Style Guide Page** (`vibe_coding_starter_kit_style_guide/`)
   - Design system documentation
   - Color swatches
   - Typography examples
   - Component examples

**Layout Structure:**

**Homepage:**
- Sticky navigation with glassmorphism effect
- Hero section: Two-column grid (text left, code preview right)
- Demo video section with play button overlay
- Features section: 3-column grid (6 feature cards)
- Comparison table: Full-width table comparing Vibe vs Lovable vs Dev Agency
- Pricing preview: Two-column layout with pricing card
- FAQ: Accordion-style questions
- Footer: Multi-column with links

**Pricing Page:**
- Header with countdown timer
- Centered pricing card with badge
- Feature checklist
- Trust indicators (company logos)
- FAQ section
- Footer

**Contact Page:**
- Two-column layout (info left, form right)
- Contact information cards
- Map placeholder
- Contact form with icon inputs
- FAQ cards grid
- Footer

**Components Identified:**

**Navigation:**
- Sticky header with backdrop blur
- Logo with icon (terminal/code symbol)
- Navigation links with hover effects
- CTA button (primary color)
- Mobile menu button

**Buttons:**
- Primary: `bg-primary` with shadow effects, hover scale/translate
- Secondary: Border style with hover effects
- Ghost: Transparent with hover background
- Sizes: h-10, h-12, h-14 (small, medium, large)
- Border radius: rounded-lg, rounded-xl, rounded-2xl

**Cards:**
- Background: `bg-surface` or `bg-surface-light`
- Border: `border border-white/5` or `border-white/10`
- Padding: p-6, p-8
- Border radius: rounded-xl, rounded-2xl
- Shadow: shadow-lg, shadow-xl
- Hover: hover:bg-surface-light, hover:border-primary/20

**Forms:**
- Input height: h-14
- Border: border with focus:ring-2 focus:ring-primary
- Border radius: rounded-xl
- Icon inputs: Left icon with padding-left
- Select dropdowns with custom styling

**Typography:**
- Headings: font-black, font-bold with tracking-tight
- H1: text-4xl to text-6xl
- H2: text-3xl to text-4xl
- H3: text-xl to text-2xl
- Body: text-base, text-lg
- Muted text: text-gray-400, text-gray-500

**Visual Patterns:**

**Spacing:**
- Section padding: py-20, py-28 (desktop), py-12 (mobile)
- Container max-width: max-w-7xl, max-w-4xl, max-w-3xl
- Gap between elements: gap-4, gap-6, gap-8, gap-12
- Card padding: p-6, p-8, p-10

**Border Radius:**
- Small: rounded-lg (0.5rem)
- Medium: rounded-xl (0.75rem)
- Large: rounded-2xl (1rem)
- Full: rounded-full

**Shadows:**
- Cards: shadow-lg, shadow-xl
- Buttons: shadow-[0_0_20px_rgba(132,204,22,0.25)] (glow effect)
- Primary buttons: shadow-primary/20, shadow-primary/30

**Colors (from Stitch - will use brand colors from config):**
- Primary: #84CC16 (matches brand config)
- Accent: #22C55E (matches brand config)
- Background dark: #0f1510, #0d1109, #1b2111
- Surface: #161b14, #1a2012, #232a18
- Text: #f0fdf4 (light), #161b0e (dark)
- Muted: #a1a1aa, #7a974e, #9ca3af

**Note:** Stitch design uses colors that match the brand configuration. We'll use the brand colors from `kit.config.json`:
- Primary: #84CC16
- Accent: #22C55E
- Neutral: #1C2B21

**Special Effects:**
- Glassmorphism: backdrop-blur-md with semi-transparent backgrounds
- Gradient text: `bg-clip-text bg-gradient-to-r from-primary via-lime-400 to-accent`
- Glow effects: `shadow-[0_0_20px_rgba(132,204,22,0.25)]`
- Animated badges: `animate-pulse` on status indicators
- Hover transforms: `hover:scale-105`, `hover:-translate-y-0.5`

**Screenshots Reference:**
- `vibe_coding_starter_kit_homepage/screen.png`
- `vibe_coding_starter_kit_pricing/screen.png`
- `vibe_coding_starter_kit_contact/screen.png`
- `vibe_coding_starter_kit_style_guide/screen.png`

**IMPLEMENTATION APPROACH FOR STITCH:**
- Analyze HTML structure from `external-designs/stitch-design/`
- Reference screenshots for pixel-perfect accuracy
- Build React components matching the visual design EXACTLY
- Use PROJECT CONTENT from this plan (not Stitch placeholder text)
- Use BRAND COLORS from kit.config.json (Primary: #84CC16, Accent: #22C55E, Neutral: #1C2B21)
- NEVER hardcode colors - always use design tokens
- Verify each page matches Stitch screenshots
- After implementation complete, delete `external-designs/` folder

### Data & Content

**What needs to be stored:** Nothing needs to be saved on the website itself.

**Dynamic vs Static:**
- Static: All page content, pricing information, feature descriptions
- Dynamic: Contact form submissions (sent via Resend email, not stored)

**User-Generated Content:** None

### User Flows

**Primary User Journey:**
1. User lands on homepage
2. Reads compelling hero section
3. Watches demo video
4. Scrolls to view information and pricing
5. Reviews comparison table with competitors
6. Reads testimonials for social proof
7. Clicks "Get Started" or navigates to Pricing page
8. Views pricing details ($249 limited-time offer)
9. Clicks "Get Instant Access" button
10. Completes Stripe checkout for one-time $249 purchase
11. Receives confirmation email via Resend

**Alternative Flows:**
- User goes directly to Pricing page from navigation
- User contacts via Contact page before purchasing
- User watches demo video first, then explores other sections

### Integrations

**Selected Integrations (from wizard):**
- Stripe: Enabled
- Resend: Enabled
- Google Analytics: Enabled
- Supabase: Disabled
- PostHog: Disabled
- n8n: Disabled

**How Integrations Will Be Used:**

**Stripe:**
- Purpose: Process one-time $249 payments
- Implementation: Stripe Checkout for one-time payment
- Product: Vibe Coding Starter Kit (one-time purchase)
- Price: $249 (limited-time offer, regular $499)

**Resend:**
- Purpose: Send emails for contact form submissions and purchase confirmations
- Implementation:
  - Contact form: Send inquiry emails when users submit contact form
  - Purchase confirmation: Send email receipt after successful Stripe payment

**Google Analytics:**
- Purpose: Track page views, user behavior, and conversion tracking
- Implementation: Track homepage visits, pricing page views, purchase completions
- Events to track: Demo video plays, pricing page visits, purchase button clicks, completed purchases

### Implementation Phases

**Approach:** Build everything at once (all features and pages simultaneously)

**Phase 1: Complete Implementation**
- Implement all pages from Stitch design:
  - Homepage (hero, demo, features, comparison, pricing preview, FAQ)
  - Pricing page (countdown, pricing card, features, FAQ)
  - Contact page (form, info, FAQ cards)
  - Style Guide page (design system documentation)
- Integrate Stripe checkout for $249 one-time payment
- Set up Resend for contact form and purchase confirmations
- Configure Google Analytics tracking
- Remove all sample/placeholder content
- Apply brand colors and fonts from config
- Ensure responsive design (mobile-first)
- Verify all pages match Stitch design screenshots

## Implementation Todos

- id: analyze-stitch-html
  content: Read and analyze HTML structure from external-designs/stitch-design/. Document layout patterns, component structures, and section organization for all 4 pages.

- id: analyze-stitch-screenshots
  content: Study screenshot images from Stitch download. Note visual details that may not be captured in HTML (spacing nuances, visual hierarchy, hover states if shown) for homepage, pricing, contact, and style guide pages.

- id: extract-stitch-patterns
  content: Extract reusable patterns from Stitch design - navigation style, card layouts, button styles, form designs, footer structure, comparison table design. Document specific CSS patterns and component structures.

- id: remove-sample-content
  content: Remove all default sample content, placeholder text, and example data from all pages. Replace with actual project content or leave empty for user to fill in.

- id: implement-design-system
  content: Match the Stitch design exactly including layout, component styles, and visual patterns. Use brand colors from config (Primary: #84CC16, Accent: #22C55E, Neutral: #1C2B21). Apply glassmorphism effects, gradient text, glow shadows, and hover animations as shown in Stitch design.

- id: verify-fonts
  content: Verify that the selected fonts (display: Inter, body: Inter, mono: JetBrains Mono) are correctly loaded in layout.tsx and applied throughout the site.

- id: build-homepage
  content: Build homepage matching Stitch design - hero section with code preview, demo video section, features grid (6 cards), comparison table (Vibe vs Lovable vs Dev Agency), pricing preview section, FAQ accordion, and footer. Use project content, not placeholder text.

- id: build-pricing-page
  content: Build pricing page matching Stitch design - countdown timer for limited-time offer, single pricing card showing $249 with $499 strikethrough, feature checklist, trust indicators, FAQ section, and footer. Ensure pricing card is prominent and conversion-focused.

- id: build-contact-page
  content: Build contact page matching Stitch design - two-column layout with contact info (email, location) on left, contact form on right, map placeholder, FAQ cards grid, and footer. Form should have icon inputs and proper validation.

- id: build-style-guide-page
  content: Build style guide page matching Stitch design - design system documentation showing colors, typography, and component examples. This is for development reference.

- id: integrate-stripe-checkout
  content: Integrate Stripe Checkout for one-time $249 payment. Create product and price in Stripe, set up checkout session API route, handle successful payment redirect, and display purchase confirmation.

- id: setup-resend-contact
  content: Set up Resend email integration for contact form. Create API route to handle form submissions, send email via Resend with form data, and show success/error messages to user.

- id: setup-resend-purchase-confirmation
  content: Set up Resend email integration for purchase confirmations. After successful Stripe payment, send email receipt to customer with purchase details and next steps.

- id: configure-google-analytics
  content: Configure Google Analytics tracking. Set up page view tracking, track demo video plays, pricing page visits, purchase button clicks, and completed purchases as conversion events.

- id: update-navigation
  content: Update main navigation menu to show: Home, Pricing, Contact (in that order). Ensure navigation matches Stitch design style with hover effects and proper mobile menu.

- id: implement-comparison-table
  content: Build comparison table section showing Vibe Coding Starter Kit vs Lovable vs Dev Agency. Include features: Price, Code Ownership, Setup Time, Recurring Fees, AI Integration. Highlight Vibe's advantages with checkmarks and primary color accents.

- id: implement-demo-video-section
  content: Build demo video section with video player/embed, play button overlay, and proper styling. Section should be prominent and encourage users to watch.

- id: implement-testimonials-section
  content: Build testimonials section for homepage. Display user testimonials with avatars, names, and quotes. Style should match Stitch design patterns.

- id: implement-features-grid
  content: Build features grid section showing 6 key features: Cursor AI Ready, Zero Config Setup, Stripe Integration, SEO Optimized, Database Included, Beautiful UI Kit. Use card design from Stitch with icons and hover effects.

- id: implement-faq-sections
  content: Build FAQ sections for homepage and pricing page using accordion-style components. Include questions about coding skills needed, refund policy, multiple projects usage, and stack details.

- id: implement-hero-section
  content: Build compelling, sales-focused hero section with headline, tagline, CTA buttons, code preview mockup, and trust indicators. Use gradient text effects and glow animations as shown in Stitch design.

- id: implement-footer
  content: Build footer matching Stitch design with logo, navigation links (Product, Resources, Legal), social media icons, and copyright. Ensure consistent footer across all pages.

- id: ensure-responsive-design
  content: Ensure all pages are fully responsive with mobile-first approach. Test navigation menu on mobile, ensure cards stack properly, verify forms work on mobile, and check all sections adapt to smaller screens.

- id: verify-stitch-implementation
  content: Compare built pages with Stitch screenshots. Verify pixel-perfect match for layout and components. Content will differ (using project content) but visual design should match exactly.

- id: cleanup-stitch-files
  content: After implementation verified, delete external-designs/ folder - no longer needed.
