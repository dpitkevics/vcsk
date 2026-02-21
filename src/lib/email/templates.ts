import { resend } from './client';

export interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(params: SendEmailParams) {
  const fromAddress = params.from || process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
  
  return await resend.emails.send({
    from: fromAddress,
    to: params.to,
    subject: params.subject,
    html: params.html,
  });
}

export async function sendWelcomeEmail(to: string, name: string) {
  return sendEmail({
    to,
    subject: 'Welcome!',
    html: `
      <h1>Welcome, ${name}!</h1>
      <p>Thank you for joining us.</p>
    `,
  });
}

export async function sendPasswordResetEmail(to: string, resetLink: string) {
  return sendEmail({
    to,
    subject: 'Reset Your Password',
    html: `
      <h1>Password Reset</h1>
      <p>Click the link below to reset your password:</p>
      <a href="${resetLink}">${resetLink}</a>
    `,
  });
}

export interface DownloadLinks {
  mac: string;
  win: string;
  linux: string;
}

export interface PurchaseEmailParams {
  to: string;
  customerName: string;
  amount: number;
  licenseKey: string;
  downloadLinks: DownloadLinks;
}

export async function sendPurchaseConfirmationEmail(params: PurchaseEmailParams) {
  const { to, customerName, amount, licenseKey, downloadLinks } = params;
  
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount / 100);

  return sendEmail({
    to,
    subject: `Your Vibe Coding Starter Kit is ready! 🚀`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>Your Vibe Coding Starter Kit is ready!</title>
</head>
<body style="margin: 0; padding: 0; background-color: #010409; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #010409;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #0D1117; border-radius: 12px; border: 1px solid #30363D;">
          
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 30px 40px; text-align: center;">
              <h1 style="margin: 0 0 10px 0; color: #84CC16; font-size: 28px; font-weight: bold;">Welcome to Vibe Coding Starter Kit! 🎉</h1>
              <p style="margin: 0; color: #8B949E; font-size: 16px;">Your purchase of ${formattedAmount} has been confirmed.</p>
            </td>
          </tr>
          
          <!-- License Key Section -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #161B22; border: 1px solid #30363D; border-radius: 8px;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 16px 0; color: #84CC16; font-size: 18px; font-weight: bold;">🔑 Your License Key</h2>
                    <p style="margin: 0 0 12px 0; color: #8B949E; font-size: 14px;">Keep this safe - you'll need it to activate the wizard:</p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #0D1117; border: 1px solid #30363D; border-radius: 6px;">
                      <tr>
                        <td style="padding: 16px; text-align: center; font-family: 'SF Mono', Monaco, 'Courier New', monospace; font-size: 18px; color: #84CC16; letter-spacing: 1px;">
                          ${licenseKey}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Download Section -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #161B22; border: 1px solid #30363D; border-radius: 8px;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 16px 0; color: #84CC16; font-size: 18px; font-weight: bold;">📦 Download the Starter Wizard</h2>
                    <p style="margin: 0 0 16px 0; color: #8B949E; font-size: 14px;">Choose your platform:</p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td width="33%" style="padding: 0 6px 0 0;">
                          <a href="${downloadLinks.mac}" style="display: block; background-color: #84CC16; color: #0D1117; padding: 14px 8px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; text-align: center;">macOS</a>
                        </td>
                        <td width="33%" style="padding: 0 3px;">
                          <a href="${downloadLinks.win}" style="display: block; background-color: #84CC16; color: #0D1117; padding: 14px 8px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; text-align: center;">Windows</a>
                        </td>
                        <td width="33%" style="padding: 0 0 0 6px;">
                          <a href="${downloadLinks.linux}" style="display: block; background-color: #84CC16; color: #0D1117; padding: 14px 8px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; text-align: center;">Linux</a>
                        </td>
                      </tr>
                    </table>
                    <p style="margin: 12px 0 0 0; color: #6E7681; font-size: 12px;">Download links expire in 7 days. Need a new link? Email us.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Getting Started Section -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #161B22; border: 1px solid #30363D; border-radius: 8px;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 16px 0; color: #E6EDF3; font-size: 18px; font-weight: bold;">🚀 Getting Started</h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr><td style="color: #8B949E; font-size: 14px; padding: 4px 0;">1. Download and install the Vibe Coding Starter Wizard</td></tr>
                      <tr><td style="color: #8B949E; font-size: 14px; padding: 4px 0;">2. Enter your license key when prompted</td></tr>
                      <tr><td style="color: #8B949E; font-size: 14px; padding: 4px 0;">3. Configure your project (name, features, integrations)</td></tr>
                      <tr><td style="color: #8B949E; font-size: 14px; padding: 4px 0;">4. Open the generated project in Cursor or Claude Code</td></tr>
                      <tr><td style="color: #8B949E; font-size: 14px; padding: 4px 0;">5. Start building with AI-powered assistance!</td></tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 0 40px 40px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top: 1px solid #30363D;">
                <tr>
                  <td style="padding-top: 24px; text-align: center;">
                    <p style="margin: 0 0 8px 0; color: #8B949E; font-size: 14px;">Need help? We're here for you.</p>
                    <a href="mailto:hello@vibecodingstarterkit.io" style="color: #84CC16; text-decoration: none; font-size: 14px;">hello@vibecodingstarterkit.io</a>
                    <p style="margin: 20px 0 0 0; color: #6E7681; font-size: 12px;">
                      Hi ${customerName}, thank you for choosing Vibe Coding Starter Kit.<br>
                      Happy building! 💚
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `,
  });
}
