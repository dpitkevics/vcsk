import type { Metadata } from 'next';
import { Header } from '@/components/shared/header';
import { CheckCircle2, Bot, Sparkles } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckoutButton } from '@/components/pricing/checkout-button';
// Removed fake countdown timer to build trust

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Get lifetime access to the Vibe Coding Starter Kit. One-time purchase for $99.',
  openGraph: {
    title: 'Pricing - Vibe Coding Starter Kit',
    description: 'One-time payment. No recurring fees. Lifetime access.',
  },
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background-dark">
      <Header />

      <main className="flex-1 flex flex-col items-center w-full">
        <section className="w-full max-w-4xl px-4 pt-16 pb-8 text-center flex flex-col items-center gap-6">
          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em] text-white drop-shadow-sm">
            Launch your startup this weekend. <span className="text-primary">Just Vibe.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
            The all-in-one Next.js starter kit built by a developer with 12+ years of experience. 
            <span className="font-semibold text-white">Save weeks of development time.</span>
          </p>
        </section>

        {/* Removed fake countdown timer section to build trust */}

        <section className="w-full max-w-[960px] px-4 py-10 flex flex-col items-center">
          <div className="relative w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-white/10 bg-surface p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="flex flex-col gap-2 text-center border-b border-white/10 pb-6">
              <h3 className="text-xl font-bold leading-tight text-white">Lifetime Access</h3>
              <div className="flex items-center justify-center gap-3 mt-2">
                <span className="text-5xl font-black tracking-[-0.033em] text-white">$99</span>
                <span className="text-lg text-gray-400">one-time</span>
              </div>
              <p className="text-gray-400 text-sm font-medium mt-1">One-time payment • No monthly fees</p>
            </div>
            
            <CheckoutButton />
            <p className="text-center text-xs text-gray-500 -mt-2">30-day money-back guarantee. No questions asked.</p>
            
            <div className="flex flex-col gap-3 mt-2">
              <p className="text-sm font-bold text-white uppercase tracking-wider mb-2">What&apos;s included:</p>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">Production-ready Next.js 16.1 & Supabase setup</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">Stripe payments & webhooks integration</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">50+ UI components & 7 pre-built pages</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">Resend emails, Google Analytics, n8n ready</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">Powerful AI commands & rules for Cursor & Claude Code</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-primary/20 p-1 rounded-full text-primary shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <span className="text-sm md:text-base text-gray-200">Free updates to all future features</span>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col items-center gap-6">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Powering next-gen startups</p>
            <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6">
              <a 
                href="https://www.caliverse.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-60 grayscale transition-all duration-300 hover:grayscale-0 hover:opacity-100"
              >
                <img 
                  src="https://www.caliverse.app/build/images/logo-primary.png" 
                  alt="Caliverse" 
                  className="h-8 w-auto"
                />
              </a>
              <a 
                href="https://copyagent.co" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg font-bold text-gray-400 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:[color:rgb(12,170,233)]"
              >
                <Bot className="h-6 w-6" />
                Copy Agent
              </a>
              <a 
                href="https://scriptpal.ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg font-bold text-gray-400 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:text-white"
              >
                <svg width="24" height="24" viewBox="0 0 48 48" fill="#fe1817">
                  <path d="M24 4.5c-1.4 0-2.77.16-4.09.45l10.94 17.14 6.37-12.22C33.8 6.55 29.14 4.5 24 4.5zm-4.74.59c-6.1 1.57-11.03 6.09-13.16 11.95l20.74 0-7.58-11.95zm18.45 5.26l-9.73 18.59 14.26 0c.5-1.71.8-3.53.8-5.4 0-5.13-2.04-9.77-5.33-13.19zM5.91 17.7c-.6 1.85-.93 3.81-.93 5.85 0 4.62 1.66 8.86 4.4 12.15l10.28-17.79.07-.07.1-.14-13.92 0zm10.94 6.37l-6.99 12.15c3.49 3.9 8.52 6.37 14.16 6.37 1.41 0 2.77-.16 4.09-.45l-11.26-18.07zm4.19 5.51l7.76 12.4c6.24-1.62 11.24-6.32 13.26-12.4l-21.02 0z"/>
                </svg>
                ScriptPal
              </a>
              <a 
                href="https://gardlink.no" 
                target="_blank" 
                rel="noopener noreferrer"
                className="grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
              >
                <img 
                  src="https://gardlink.no/images/logo.svg" 
                  alt="GårdLink" 
                  className="h-5 w-auto"
                />
              </a>
              <a 
                href="https://aimockupgenerator.co" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg font-bold text-gray-400 grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:text-white group"
              >
                <div className="h-6 w-6 rounded-lg bg-gray-600 group-hover:bg-[oklab(0.585_0.0252147_-0.202436/0.5)] flex items-center justify-center transition-colors">
                  <Sparkles className="h-4 w-4 text-gray-300 group-hover:text-white transition-colors" />
                </div>
                AI Mockup Generator
              </a>
            </div>
          </div>
        </section>

        <section className="w-full max-w-3xl px-4 py-16">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">What exactly do I get?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                You get the Vibe Coding Starter Wizard - a native app that generates fully configured Next.js projects tailored to your needs. Each generated project includes Stripe payments, Supabase database, Resend emails, Google Analytics, 50+ UI components, and powerful AI rules for both Cursor and Claude Code. Just run the wizard, configure your project, and start building.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">Is this a subscription?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                No! This is a one-time purchase. You pay $99 once and get lifetime access to the code and all future updates. No recurring fees, no hidden costs.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">Do I need coding experience?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                Not really! The kit is designed to work with Cursor and Claude Code. You describe what you want in plain English, and the AI writes the code using our pre-configured patterns. Basic familiarity with how websites work is helpful, but you don&apos;t need to be a developer.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-4" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">Can I use this for client projects?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                Absolutely! Your license allows you to build unlimited personal and commercial projects. Use it for your own startups, freelance work, or agency clients. You own the code.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-5" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">What if I&apos;m not satisfied?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                We offer a 30-day money-back guarantee, no questions asked. If the kit doesn&apos;t meet your expectations, just email us at hello@vibecodingstarterkit.io and we&apos;ll refund you in full.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-6" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">What tech stack is included?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                The kit uses a modern, battle-tested stack: Next.js 16.1 (App Router), TypeScript, Tailwind CSS, Supabase (database & auth), Stripe (payments), and Resend (emails). It&apos;s the same stack trusted by thousands of startups and products serving millions of users worldwide.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-7" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">Do I get support?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                Yes! The kit includes comprehensive documentation that guides you through every step. If you get stuck, you can reach out via email at hello@vibecodingstarterkit.io and we&apos;ll help you out.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-8" className="rounded-lg bg-surface border border-white/5 p-6 data-[state=open]:bg-surface-light">
              <AccordionTrigger className="text-white font-medium">Will I get future updates?</AccordionTrigger>
              <AccordionContent className="mt-4 leading-relaxed text-gray-400">
                Yes! Your purchase includes free access to all future updates. As we add new integrations, components, and improvements, you&apos;ll get them at no extra cost.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <section className="w-full max-w-4xl px-4 pb-20">
          <div className="relative rounded-2xl bg-surface border border-white/10 p-8 md:p-12 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to launch your startup?
              </h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Join founders who are shipping products faster with the Vibe Coding Starter Kit.
              </p>
              <CheckoutButton />
              <p className="text-xs text-gray-500 mt-4">30-day money-back guarantee</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
