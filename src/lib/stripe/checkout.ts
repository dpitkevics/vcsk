import { stripe } from './client';

export interface CreateCheckoutSessionParams {
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  customerId?: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
  mode?: 'subscription' | 'payment';
}

export async function createCheckoutSession(params: CreateCheckoutSessionParams) {
  return await stripe.checkout.sessions.create({
    mode: params.mode || 'subscription',
    line_items: [
      {
        price: params.priceId,
        quantity: 1,
      },
    ],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
    customer: params.customerId,
    customer_email: params.customerId ? undefined : params.customerEmail,
    metadata: params.metadata,
    
    // Allow promotional/discount codes
    allow_promotion_codes: true,
    
    // Collect billing address only when needed (less friction for individuals)
    billing_address_collection: 'auto',
    
    // Allow customers to enter tax ID (VAT number for EU businesses)
    tax_id_collection: {
      enabled: true,
    },
    
    // Automatic tax calculation (requires Stripe Tax to be enabled)
    // automatic_tax: {
    //   enabled: true,
    // },
    
    // Create invoice for one-time payments (useful for B2B)
    invoice_creation: params.mode === 'payment' ? {
      enabled: true,
      invoice_data: {
        description: 'Vibe Coding Starter Kit - Lifetime License',
        metadata: params.metadata,
        footer: 'Thank you for your purchase!',
      },
    } : undefined,
    
    // Collect phone number (optional - uncomment if needed)
    // phone_number_collection: {
    //   enabled: true,
    // },
    
    // Custom text on checkout page
    custom_text: {
      submit: {
        message: 'Your purchase includes lifetime access and all future updates.',
      },
    },
    
    // Consent collection for terms and privacy (optional - uncomment if needed)
    // consent_collection: {
    //   terms_of_service: 'required',
    // },
  });
}

export async function createPortalSession(customerId: string, returnUrl: string) {
  return await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}
