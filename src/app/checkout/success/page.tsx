import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Mail } from 'lucide-react';
import { CheckoutSuccessClient } from '@/components/checkout/checkout-success-client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Payment Successful',
  description: 'Thank you for your purchase!',
};

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <CheckoutSuccessClient sessionId={params.session_id} />
      <Header />
      <div className="min-h-screen bg-background-dark flex items-center justify-center px-4">
        <div className="max-w-2xl w-full text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 text-primary mb-6">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          
          <h1 className="text-4xl font-black text-white mb-4">
            Payment Successful!
          </h1>
          
          <p className="text-lg text-gray-400 mb-8">
            Thank you for purchasing the Vibe Coding Starter Kit. You now have lifetime access to all features and updates.
          </p>
          
          <div className="bg-surface rounded-2xl p-8 border border-white/10 mb-8 text-left">
            <h2 className="text-xl font-bold text-white mb-4">What&apos;s Next?</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5">1.</span>
                <div>
                  <p className="font-semibold">Check your email</p>
                  <p className="text-sm text-gray-400">We&apos;ve sent you an email with your license key and download links for macOS, Windows, and Linux.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5">2.</span>
                <div>
                  <p className="font-semibold">Download the Starter Wizard</p>
                  <p className="text-sm text-gray-400">Click the download link for your platform and install the Vibe Coding Starter Wizard.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5">3.</span>
                <div>
                  <p className="font-semibold">Enter your license key</p>
                  <p className="text-sm text-gray-400">When you launch the wizard, enter the license key from your email to activate it.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold mt-0.5">4.</span>
                <div>
                  <p className="font-semibold">Generate your project</p>
                  <p className="text-sm text-gray-400">Configure your project settings and let the wizard generate your complete Next.js application.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-8">
            <div className="flex items-center gap-3 text-primary">
              <Mail className="h-5 w-5 shrink-0" />
              <p className="text-sm">
                <span className="font-semibold">Didn&apos;t receive the email?</span>{' '}
                <span className="text-gray-400">Check your spam folder or contact us at{' '}</span>
                <a href="mailto:hello@vibecodingstarterkit.io" className="text-primary hover:underline">
                  hello@vibecodingstarterkit.io
                </a>
              </p>
            </div>
          </div>
          
          <Button 
            size="lg"
            variant="outline"
            className="border-white/10 bg-white/5 hover:bg-white/10"
            asChild
          >
            <Link href="/">
              <ArrowRight className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
