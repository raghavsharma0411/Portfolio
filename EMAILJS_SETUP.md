# EmailJS Setup Instructions

To enable the contact form to send actual emails to `raghavsharma0411@gmail.com`, you need to set up EmailJS. Follow these steps:

## Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Create Email Service

1. In your EmailJS dashboard, click "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail is recommended)
4. For Gmail:
   - Service ID: Create a unique ID (e.g., `gmail_service`)
   - User ID: Your Gmail address (`raghavsharma0411@gmail.com`)
   - Follow the OAuth setup to connect your Gmail account
5. Save the service

## Step 3: Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Template ID: Create a unique ID (e.g., `contact_form`)
4. Set up the template with these variables:

```
Subject: {{subject}} - Portfolio Contact Form

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
This message was sent from your portfolio contact form.
Reply-to: {{from_email}}
```

5. Save the template

## Step 4: Get Your Public Key

1. Go to "Account" in your dashboard
2. Find your "Public Key" (starts with something like `user_...`)
3. Copy this key

## Step 5: Update Your Portfolio

Open `script.js` and replace the placeholder values:

```javascript
// Replace 'YOUR_PUBLIC_KEY' with your actual public key
emailjs.init('your_actual_public_key_here');

// Replace 'YOUR_SERVICE_ID' with your service ID
// Replace 'YOUR_TEMPLATE_ID' with your template ID
emailjs.send('your_service_id', 'your_template_id', templateParams)
```

## Example Configuration

If your values are:
- Public Key: `user_abc123def456`
- Service ID: `gmail_service`
- Template ID: `contact_form`

Then update script.js like this:

```javascript
emailjs.init('user_abc123def456');

emailjs.send('gmail_service', 'contact_form', templateParams)
```

## Step 6: Test the Contact Form

1. Open your portfolio website
2. Fill out the contact form
3. Submit the form
4. Check your Gmail inbox for the email
5. The email should come from your connected Gmail account to `raghavsharma0411@gmail.com`

## Security Notes

- The public key is safe to expose in client-side code
- EmailJS provides 200 free emails per month
- All emails will be sent from your connected Gmail account
- The sender's email will be included in the message content and reply-to field

## Troubleshooting

1. **Form not sending**: Check browser console for errors
2. **Email not received**: Check spam folder
3. **Authentication issues**: Re-authorize Gmail in EmailJS dashboard
4. **Template errors**: Verify all variables are correctly spelled in the template

## Alternative: Fallback Email Link

If EmailJS setup fails, the form will show an error message with your direct email address, so users can still contact you manually.

---

**Note**: Replace the placeholder values in `script.js` with your actual EmailJS credentials to enable email functionality.
