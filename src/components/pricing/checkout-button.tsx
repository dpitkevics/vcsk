'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { event } from '@/components/analytics/google-analytics';

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || '',
          mode: 'payment',
          metadata: {
            product: 'vibe-coding-starter-kit',
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create checkout session');
      }

      if (data.data?.url) {
        event('begin_checkout', 'ecommerce', 'vibe-coding-starter-kit', 99);
        window.location.href = data.data.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(
        error instanceof Error 
          ? error.message 
          : 'Unable to start checkout. Please try again.'
      );
      setLoading(false);
    }
  };

  return (
    <Button 
      onClick={handleCheckout}
      disabled={loading}
      className="w-full flex items-center justify-center rounded-xl h-14 px-4 bg-primary hover:bg-primary-hover text-background-dark text-lg font-bold shadow-[0_4px_0_0_#659e0f] active:shadow-none active:translate-y-[4px] transition-all"
    >
      {loading ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          Get Instant Access
          <ArrowRight className="ml-2 h-5 w-5" />
        </>
      )}
    </Button>
  );
}
