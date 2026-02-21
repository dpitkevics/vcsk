import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

const WELCOME_EMAIL_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <title>Your 3 AI Commands Cheat Sheet is here!</title>
</head>
<body style="margin: 0; padding: 0; background-color: #010409; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #010409;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #0D1117; border-radius: 12px; border: 1px solid #30363D;">
          
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 24px 40px; text-align: center;">
              <h1 style="margin: 0 0 8px 0; color: #84CC16; font-size: 26px; font-weight: bold;">Your cheat sheet is here! 🚀</h1>
              <p style="margin: 0; color: #8B949E; font-size: 15px;">Hey! I'm Daniel — I run 5 products as a solo founder using these exact AI commands.</p>
            </td>
          </tr>
          
          <!-- Main Content -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #161B22; border: 1px solid #30363D; border-radius: 8px;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 12px 0; color: #E6EDF3; font-size: 18px; font-weight: bold;">The 3 AI Commands Cheat Sheet</h2>
                    <p style="margin: 0 0 16px 0; color: #8B949E; font-size: 14px; line-height: 1.6;">
                      These are the <strong style="color: #E6EDF3;">3 most powerful AI commands</strong> that let you ship a complete SaaS in a weekend:
                    </p>
                    <ul style="margin: 0 0 16px 0; padding-left: 20px; color: #8B949E; font-size: 14px; line-height: 1.6;">
                      <li><strong style="color: #84CC16;">/project-plan</strong> - Complete technical implementation planning</li>
                      <li><strong style="color: #84CC16;">/figma-to-code</strong> - Design to pixel-perfect React components</li>
                      <li><strong style="color: #84CC16;">/deploy-prep</strong> - Production readiness and security audit</li>
                    </ul>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td align="center">
                          <a href="https://vibecodingstarterkit.io/3-ai-commands-cheat-sheet.pdf" style="display: inline-block; background-color: #84CC16; color: #0D1117; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px;">Download the Cheat Sheet (PDF)</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Social Proof -->
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <p style="margin: 0 0 8px 0; color: #8B949E; font-size: 13px; line-height: 1.6;">
                <strong style="color: #E6EDF3;">Fun fact:</strong> This entire website (vibecodingstarterkit.io) was built using these exact commands. That's the meta proof — the product is its own case study.
              </p>
              <p style="margin: 0; color: #8B949E; font-size: 13px; line-height: 1.6;">
                These commands are all built into the Vibe Coding Starter Kit if you want the full system with 17 total commands, pre-built boilerplate, and everything you need to launch.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 0 40px 40px 40px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top: 1px solid #30363D;">
                <tr>
                  <td style="padding-top: 20px;">
                    <p style="margin: 0 0 8px 0; color: #E6EDF3; font-size: 13px; font-weight: bold;">Daniel Sandnes</p>
                    <p style="margin: 0; color: #6E7681; font-size: 12px;">
                      Founder, Vibe Coding Starter Kit<br>
                      12+ years dev • Built Caliverse, CopyAgent, GårdLink<br><br>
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
`;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = schema.parse(body);

    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const resend = new Resend(resendApiKey);
      const audienceId = process.env.RESEND_AUDIENCE_ID;

      if (audienceId) {
        const { error: resendError } = await resend.contacts.create({
          email,
          audienceId,
          unsubscribed: false,
        });

        if (resendError) {
          throw new Error(resendError.message);
        }
      }

      // Send welcome email with checklist download link
      const fromAddress = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
      await resend.emails.send({
        from: fromAddress,
        to: email,
        subject: 'Your 3 AI Commands Cheat Sheet is here! 🚀',
        html: WELCOME_EMAIL_HTML,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Newsletter signup error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
