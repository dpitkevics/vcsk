import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { getStripe, isStripeConfigured } from '@/lib/stripe/client';
import { env } from '@/config/env';
import { sendPurchaseConfirmationEmail } from '@/lib/email/templates';
import { createLicense, getDownloadLinks } from '@/lib/license/client';
import type Stripe from 'stripe';

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: 'Stripe is not configured' },
      { status: 503 }
    );
  }

  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature');

  if (!signature || !env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: 'Missing signature or webhook secret' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    const error = err as Error;
    return NextResponse.json({ error: `Webhook Error: ${error.message}` }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerEmail = session.customer_email || session.customer_details?.email;
      const customerName = session.customer_details?.name || 'Customer';
      
      if (customerEmail) {
        try {
          const licenseResult = await createLicense();

          if (!licenseResult.success || !licenseResult.licenseKey || !licenseResult.downloadToken) {
            throw new Error(`License creation failed: ${licenseResult.error}`);
          }

          const downloadResult = await getDownloadLinks(licenseResult.downloadToken);

          if (!downloadResult.success || !downloadResult.links) {
            throw new Error(`Download links failed: ${downloadResult.error}`);
          }

          await sendPurchaseConfirmationEmail({
            to: customerEmail,
            customerName: customerName,
            amount: session.amount_total || 9900,
            licenseKey: licenseResult.licenseKey,
            downloadLinks: downloadResult.links,
          });
        } catch (error) {
          console.error('Failed to process purchase:', error);
        }
      }
      break;
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      // Handle subscription updates if needed
      break;
    }
    default:
      // Unhandled event types are ignored
      break;
  }

  return NextResponse.json({ received: true });
}
