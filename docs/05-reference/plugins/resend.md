# Resend Integration Plugin

## What This Plugin Provides

Email sending capabilities with Resend, including pre-built email templates.

## Generated Files

```
src/lib/email/
├── client.ts          # Resend client instance
└── templates.ts       # Email template functions
```

## Environment Variables Required

```env
RESEND_API_KEY=re_...
```

## Usage Patterns

### Sending a Simple Email

```typescript
'use server';
import { sendEmail } from '@/lib/email/templates';

export async function sendNotificationEmail(to: string, message: string) {
  await sendEmail({
    to,
    subject: 'New Notification',
    html: `<p>${message}</p>`,
  });
}
```

### Using Pre-built Templates

```typescript
'use server';
import { sendWelcomeEmail, sendPasswordResetEmail } from '@/lib/email/templates';

// Welcome email
await sendWelcomeEmail('user@example.com', 'John Doe');

// Password reset
await sendPasswordResetEmail('user@example.com', 'https://app.com/reset?token=abc123');
```

### Custom Email Templates

```typescript
// src/lib/email/templates.ts
export async function sendCustomEmail(to: string, data: CustomData) {
  const html = `
    <!DOCTYPE html>
    <html>
      <body>
        <h1>${data.title}</h1>
        <p>${data.content}</p>
      </body>
    </html>
  `;

  return sendEmail({
    to,
    subject: data.subject,
    html,
    from: 'noreply@yourdomain.com',
  });
}
```

## Setup Steps

1. Create account at resend.com
2. Verify your domain (optional, for custom "from" addresses)
3. Get API key from dashboard
4. Add to `.env.local`

## Common Extensions

### Email Service

```typescript
// src/services/email.service.ts
import { sendEmail, sendWelcomeEmail } from '@/lib/email/templates';

export class EmailService {
  async sendWelcome(userEmail: string, userName: string) {
    return sendWelcomeEmail(userEmail, userName);
  }

  async sendInvoice(userEmail: string, invoiceData: InvoiceData) {
    return sendEmail({
      to: userEmail,
      subject: `Invoice #${invoiceData.number}`,
      html: this.generateInvoiceHTML(invoiceData),
    });
  }
}
```

## Best Practices

- Use HTML templates for better formatting
- Always include plain text fallback
- Verify email addresses before sending
- Handle bounces and unsubscribes
- Use environment-specific "from" addresses

