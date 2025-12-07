# Email Setup Guide

## Gmail Configuration

To send support ticket emails via Gmail, you need to configure authentication.

### Steps:

1. **Enable 2-Factor Authentication** on your Google account:
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate an App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and your device
   - Click "Generate"
   - Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

3. **Set Environment Variables**:
   
   Create a `.env` file in the `server` directory (or add to existing `.env`):
   
   ```env
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   SMTP_FROM=your-email@gmail.com
   SUPPORT_EMAIL=anjali.sinha@cdk.com
   ```
   
   **Important:** 
   - Use your full Gmail address for `SMTP_USER`
   - Use the App Password (not your regular Gmail password) for `SMTP_PASS`
   - Remove spaces from the App Password when pasting

4. **Restart the server** after setting environment variables

### Alternative: Use Other Email Services

You can also use other SMTP services like SendGrid, Mailgun, or your company's SMTP server:

```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=your-sendgrid-api-key
SMTP_FROM=noreply@cdk.com
SUPPORT_EMAIL=anjali.sinha@cdk.com
```

### Testing

After configuration, try submitting a support ticket through the chatbot. If authentication fails, check:
- Environment variables are set correctly
- App Password is correct (no spaces)
- 2FA is enabled on the Google account
- Server was restarted after setting variables

