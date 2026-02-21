import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createCheckoutSession } from '@/lib/stripe/checkout';
import { isStripeConfigured } from '@/lib/stripe/client';
import { checkRateLimit } from '@/lib/rate-limit';

const checkoutSchema = z.object({
  priceId: z.string().min(1, 'Price ID is required'),
  successUrl: z.string().url().optional(),
  cancelUrl: z.string().url().optional(),
  customerId: z.string().optional(),
  metadata: z.record(z.string()).optional(),
  mode: z.enum(['subscription', 'payment']).optional(),
});

export async function POST(request: Request) {
  try {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Stripe is not configured. Please add your Stripe API keys to .env.local',
          code: 'STRIPE_NOT_CONFIGURED'
        },
        { status: 503 }
      );
    }

    const ip = request.headers.get('x-forwarded-for') ?? 'anonymous';
    const { success: rateLimitOk } = checkRateLimit(ip, 10, 60000);
    
    if (!rateLimitOk) {
      return NextResponse.json(
        { success: false, message: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const result = checkoutSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid request data',
          errors 
        },
        { status: 400 }
      );
    }

    const { priceId, successUrl, cancelUrl, customerId, metadata, mode } = result.data;

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 
      request.headers.get('origin') || 
      'http://localhost:3000';

    const session = await createCheckoutSession({
      priceId,
      successUrl: successUrl || `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: cancelUrl || `${baseUrl}/pricing`,
      customerId,
      metadata,
      mode: mode || 'payment',
    });

    return NextResponse.json({
      success: true,
      data: {
        sessionId: session.id,
        url: session.url,
      },
    });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('No such price')) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'The selected plan is not available. Please contact support.',
          code: 'INVALID_PRICE'
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        success: false, 
        message: 'Unable to create checkout session. Please try again.',
        code: 'CHECKOUT_ERROR'
      },
      { status: 500 }
    );
  }
}

