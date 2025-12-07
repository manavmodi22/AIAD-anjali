/**
 * Email configuration for support ticket notifications
 */

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean; // true for 465, false for other ports
  auth: {
    user: string;
    pass: string;
  };
  from: string;
  to: string; // Default recipient (anjali.sinha@cdk.com)
}

export function getEmailConfig(): EmailConfig {
  // For development, you can use environment variables or a service like SendGrid, Mailgun, etc.
  // For production, use a proper email service
  
  // Default configuration (can be overridden with environment variables)
  // NOTE: For Gmail, you need to:
  // 1. Enable 2-factor authentication on your Google account
  // 2. Generate an App Password: https://myaccount.google.com/apppasswords
  // 3. Use the App Password (not your regular password) in SMTP_PASS
  
  return {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '', // For Gmail, use App Password here
    },
    from: process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@cdk.com',
    to: process.env.SUPPORT_EMAIL || 'anjali.sinha@cdk.com',
  };
}

