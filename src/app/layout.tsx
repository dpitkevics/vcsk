import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import { Footer } from '@/components/shared/footer';
import './globals.css';
import { GoogleAnalyticsProvider } from '@/components/analytics';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Vibe Coding Starter Kit - Build Your Business In Hours, Not Weeks',
    template: '%s | Vibe Coding Starter Kit',
  },
  description: 'The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready. Launch your MVP this weekend.',
  keywords: [
    'Next.js starter kit', 'Next.js boilerplate', 'SaaS boilerplate', 'Next.js SaaS template',
    'Cursor AI', 'Claude Code', 'vibe coding', 'AI coding',
    'Stripe integration', 'Supabase', 'TypeScript',
    'ShipFast alternative', 'Supastarter alternative',
    'no-code founder', 'non-technical founder', 'MVP starter kit',
    'Next.js 16', 'App Router boilerplate', 'shadcn ui template',
  ],
  authors: [{ name: 'Daniels Pitkevics' }],
  creator: 'Daniels Pitkevics',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://vibecodingstarterkit.io'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://vibecodingstarterkit.io',
    siteName: 'Vibe Coding Starter Kit',
    title: 'Vibe Coding Starter Kit - Build Your Business In Hours, Not Weeks',
    description: 'The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vibe Coding Starter Kit - Build Your Business In Hours, Not Weeks',
    description: 'The all-in-one starter kit for non-tech founders using Cursor & Claude Code. Zero config, SEO optimized, and Stripe ready.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Vibe Coding Starter Kit',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      url: 'https://vibecodingstarterkit.io',
      description: 'The all-in-one Next.js starter kit for non-tech founders using Cursor and Claude Code. Pre-built auth, Stripe payments, emails, SEO, and 17+ AI commands.',
      offers: {
        '@type': 'Offer',
        price: '99',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        priceValidUntil: '2026-12-31',
      },
      featureList: [
        'Next.js 16.1 App Router',
        'Supabase Authentication',
        'Stripe Payment Integration',
        'Resend Email Service',
        '50+ UI Components',
        '17+ AI Commands for Cursor and Claude Code',
        'Design-to-Code from Figma and Google Stitch',
        'SEO Optimization',
        'TypeScript',
        'Tailwind CSS',
      ],
    },
    {
      '@type': 'Organization',
      name: 'Vibe Coding Starter Kit',
      url: 'https://vibecodingstarterkit.io',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@vibecodingstarterkit.io',
        contactType: 'customer support',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do I need to know how to code?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not really! While basic knowledge helps, the kit is designed to work with Cursor and Claude Code. You describe what you want in plain English, and the AI writes the code using pre-configured patterns.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I use this for client projects?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Absolutely. Once you buy the kit, you have a commercial license to build unlimited projects for yourself or your clients. There are no recurring fees.',
          },
        },
        {
          '@type': 'Question',
          name: 'What tech stack does it use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Next.js 16.1 (App Router), TypeScript, Tailwind CSS, Supabase (database and auth), Stripe (payments), and Resend (emails).',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a money-back guarantee?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! 30-day money-back guarantee, no questions asked. If the kit does not meet your expectations, just reach out and we will refund you in full.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will I get future updates?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! Your purchase includes free access to all future updates, new integrations, components, and improvements at no extra cost.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background-dark text-text-main">
        <div className="flex min-h-screen flex-col">
          <main className="flex-1">
            <GoogleAnalyticsProvider>
              {children}
            </GoogleAnalyticsProvider>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
