'use client';

import { useEffect } from 'react';
import { event } from '@/components/analytics/google-analytics';

export function CheckoutSuccessClient({ sessionId }: { sessionId?: string }) {
  useEffect(() => {
    if (sessionId) {
      event('purchase', 'ecommerce', 'vibe-coding-starter-kit', 99);
    }
  }, [sessionId]);

  return null;
}
