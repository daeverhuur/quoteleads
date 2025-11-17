# How to Get Stripe Webhook Secret

## 🔐 Complete Step-by-Step Guide

### Step 1: Go to Stripe Dashboard

1. Open https://dashboard.stripe.com
2. Sign in with your account
3. Make sure you're in **Test mode** (toggle in top right)

---

### Step 2: Navigate to Webhooks

1. In left sidebar, go to **Developers** (or click "Developers" in top menu)
2. Click **Webhooks** (or **Events** depending on version)
3. You'll see "Endpoints" section

---

### Step 3: Create New Webhook Endpoint

1. Click **Add endpoint** button (or **Create endpoint**)
2. A form appears asking for:
   - **URL to send events to**: Enter your webhook URL
   - **Events to send**: Select which events to listen for

---

### Step 4: Enter Webhook URL

**For Local Development:**
```
http://localhost:3000/api/webhooks/stripe
```

**For Production (Vercel):**
```
https://your-app-name.vercel.app/api/webhooks/stripe
```

---

### Step 5: Select Events

Click on **Select events** and search for:

1. **checkout.session.completed**
   - Triggered when payment succeeds
   - Used to upgrade user to LTD plan

2. **charge.refunded**
   - Triggered when customer gets refund
   - Used to downgrade back to free plan

---

### Step 6: Create the Endpoint

1. Click **Add endpoint** button
2. You'll see success message
3. The endpoint is now created

---

### Step 7: Get the Webhook Secret

1. Your new endpoint appears in the list
2. Click on it to open details
3. Look for **Signing secret** section
4. You'll see a value like: `whsec_1234567890abcdefghijk`
5. Click **Reveal** if it's hidden
6. Click **Copy** to copy to clipboard

---

## 🔑 What You Get

**Webhook Secret Format:**
```
whsec_1234567890abcdefghijklmnopqrstuvwxyz
```

**Example for .env.local:**
```env
STRIPE_WEBHOOK_SECRET=whsec_test_1234567890abcdefghijklmnopqrstuvwxyz
```

---

## 📝 Add to `.env.local`

In `apps/web/.env.local`, add:

```bash
STRIPE_WEBHOOK_SECRET=whsec_YOUR_SECRET_HERE
```

Replace `whsec_YOUR_SECRET_HERE` with the secret you copied.

---

## 🧪 Test the Webhook

### Method 1: Use Stripe CLI (Recommended)

**Install Stripe CLI:**
- macOS: `brew install stripe/stripe-cli/stripe`
- Windows: Download from https://stripe.com/docs/stripe-cli
- Linux: `curl -s https://documents-cdk.stripe.com/stripe-cli/install.sh | sudo bash`

**Forward webhooks to local:**
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

**You'll get:**
```
> Ready! Your webhook signing secret is: whsec_test_1234567890...
```

Use this secret in your `.env.local`!

### Method 2: Manual Testing

1. In Stripe dashboard, find your endpoint
2. Click **Send a test event**
3. Select event type (e.g., `checkout.session.completed`)
4. Click **Send event**
5. Check if your app received it

---

## ✅ Verify It Works

1. Start dev server: `npm run dev`
2. Make sure `.env.local` has `STRIPE_WEBHOOK_SECRET`
3. Test payment flow:
   - Go to http://localhost:3000/checkout
   - Use Stripe test card: `4242 4242 4242 4242`
   - Expiry: any future date (e.g., 12/25)
   - CVC: any 3 digits (e.g., 123)
4. Check browser console - payment should succeed
5. Check database - user plan should update to "ltd"

---

## 🔄 Stripe Test Credit Cards

Use these for testing:

| Number | Type | Expiry | CVC |
|--------|------|--------|-----|
| 4242 4242 4242 4242 | Visa (Success) | Any future | Any 3 digits |
| 4000 0000 0000 0002 | Visa (Decline) | Any future | Any 3 digits |
| 5555 5555 5555 4444 | Mastercard | Any future | Any 3 digits |

---

## 🆘 Troubleshooting

### "Webhook secret not showing"
- Make sure endpoint is created
- Refresh page
- Try clicking the endpoint again
- Look for "Signing secret" section

### "Webhook not being received"
- Check URL is correct
- Make sure dev server is running
- Check network tab in browser
- Verify `.env.local` has secret

### "Signing secret is invalid"
- Copy entire secret including `whsec_` prefix
- Don't add extra spaces
- Restart dev server after updating `.env.local`

### "Different secret on test vs live"
- Test and Live modes have different secrets
- Always use Test mode for development
- Use Live mode only for production

---

## 📋 Complete Setup Checklist

- [ ] Go to Stripe dashboard
- [ ] Switch to Test mode (top right toggle)
- [ ] Go to Developers → Webhooks
- [ ] Click "Add endpoint"
- [ ] Enter webhook URL (`http://localhost:3000/api/webhooks/stripe`)
- [ ] Select events (`checkout.session.completed`, `charge.refunded`)
- [ ] Click "Add endpoint"
- [ ] Click the new endpoint to open it
- [ ] Find "Signing secret" section
- [ ] Click "Reveal" if hidden
- [ ] Click "Copy" to copy secret
- [ ] Add to `apps/web/.env.local`: `STRIPE_WEBHOOK_SECRET=whsec_...`
- [ ] Restart dev server (`npm run dev`)
- [ ] Test with checkout flow
- [ ] Verify payment succeeds

---

## 🔗 Reference

- **Stripe Webhooks Doc**: https://stripe.com/docs/webhooks
- **Stripe CLI Setup**: https://stripe.com/docs/stripe-cli
- **Test Cards**: https://stripe.com/docs/testing

---

## 💡 Quick Copy-Paste

**Local Development Webhook URL:**
```
http://localhost:3000/api/webhooks/stripe
```

**Events to Select:**
```
1. checkout.session.completed
2. charge.refunded
```

**Example .env.local Entry:**
```env
STRIPE_WEBHOOK_SECRET=whsec_test_1234567890abcdefghijklmnopqrstuvwxyz
```

---

*Last Updated: January 11, 2025*

