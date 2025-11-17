# Stripe Webhooks: Local Testing Solutions

## ❌ Problem: "URL must be publicly accessible"

You're getting this error because:
```
http://localhost:3000/api/webhooks/stripe
```

This URL only works on **your local machine**. Stripe servers can't reach it from the internet.

---

## ✅ Solution 1: Use Stripe CLI (Recommended) 🌟

### **Best for Development**

The Stripe CLI **forwards webhooks to your local machine** without needing a public URL.

### **Step 1: Install Stripe CLI**

**macOS:**
```bash
brew install stripe/stripe-cli/stripe
```

**Windows:**
1. Download from: https://stripe.com/docs/stripe-cli
2. Or use: `choco install stripe`

**Linux:**
```bash
curl -s https://documents-cdk.stripe.com/stripe-cli/install.sh | sudo bash
```

---

### **Step 2: Login to Stripe**

```bash
stripe login
```

This opens a browser window to authorize the CLI.

---

### **Step 3: Forward Webhooks**

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

**You'll see:**
```
> Getting ready to listen for live events...
> Ready! Your webhook signing secret is: whsec_test_1234567890abcdefg...
```

---

### **Step 4: Copy the Secret**

The CLI shows you the signing secret. Add it to `.env.local`:

```env
STRIPE_WEBHOOK_SECRET=whsec_test_1234567890abcdefg...
```

---

### **Step 5: Start Dev Server**

In another terminal:
```bash
npm run dev
```

---

### **Step 6: Test Payments**

1. Go to http://localhost:3000/checkout
2. Use test card: `4242 4242 4242 4242`
3. Complete payment
4. **Webhooks will automatically reach your local app!**

---

## ✅ Solution 2: Deploy to Vercel (For Public Testing)

### **When You Need Public URL**

If you want a real, publicly accessible URL:

1. Deploy to Vercel first
2. Use the Vercel URL in Stripe webhook

### **Deploy to Vercel:**
```bash
# From project root
git push origin main
```

Then in Stripe dashboard:
```
https://your-app-name.vercel.app/api/webhooks/stripe
```

This URL is publicly accessible!

---

## 🔄 DO NOT Try These

❌ **Don't use ngrok/tunneling services** (unnecessary with Stripe CLI)

❌ **Don't try `http://127.0.0.1`** (still local)

❌ **Don't change Stripe webhook URL while testing** (use CLI instead)

---

## 📋 Recommended Workflow

### **For Local Development** (Stripe CLI)

```bash
# Terminal 1: Forward webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Copy the secret it shows
# Add to .env.local: STRIPE_WEBHOOK_SECRET=whsec_test_...

# Terminal 2: Start dev server
npm run dev

# Terminal 3: Make a test payment
# Go to http://localhost:3000/checkout
# Use test card 4242 4242 4242 4242
# Payment will trigger webhook automatically!
```

### **For Production** (Vercel + Stripe)

```bash
# Deploy to Vercel
git push origin main

# In Stripe dashboard, set webhook URL to:
https://your-app-name.vercel.app/api/webhooks/stripe

# Use production API keys
```

---

## ✨ Why Stripe CLI is Better

| Method | URL | Testing | Setup |
|--------|-----|---------|-------|
| **Stripe CLI** | localhost | ✅ Works perfectly | 2 commands |
| **Vercel Deploy** | Public | ✅ Works | ~5 minutes |
| **Tunneling** | Public | ⚠️ Complex | Complicated |

---

## 🎯 Quick Start (CLI)

### **Copy-Paste Commands:**

```bash
# 1. Install CLI (if not done)
brew install stripe/stripe-cli/stripe

# 2. Login
stripe login

# 3. In Terminal 1: Forward webhooks
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# 4. Copy the secret shown (whsec_test_...)

# 5. Add to apps/web/.env.local
# STRIPE_WEBHOOK_SECRET=whsec_test_YOUR_SECRET

# 6. In Terminal 2: Start dev server
cd apps/web
npm run dev

# 7. In browser: Go to http://localhost:3000/checkout
# Use test card: 4242 4242 4242 4242
```

---

## ✅ Verify It Works

After following CLI setup:

1. ✅ CLI says "Ready! Your webhook signing secret is..."
2. ✅ .env.local has STRIPE_WEBHOOK_SECRET
3. ✅ Dev server starts: `npm run dev`
4. ✅ Make test payment
5. ✅ CLI shows webhook event received
6. ✅ Browser shows success
7. ✅ Database user upgrades to LTD

---

## 🆘 If CLI Not Working

### "Command not found: stripe"
```bash
# Reinstall
brew reinstall stripe/stripe-cli/stripe
# Or download from: https://stripe.com/docs/stripe-cli
```

### "Permission denied"
```bash
# On Mac/Linux
chmod +x /usr/local/bin/stripe
```

### "Cannot connect to Stripe"
```bash
# Try login again
stripe login --interactive
```

---

## 📱 Test Payment Flow

**Using Stripe CLI with QuoteLeads:**

1. **Terminal 1: Start CLI forwarding**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

2. **Terminal 2: Start app**
   ```bash
   npm run dev
   ```

3. **Browser: Make payment**
   - Visit http://localhost:3000/checkout
   - Click "Upgrade Now"
   - Enter test card: `4242 4242 4242 4242`
   - Expiry: `12/25`
   - CVC: `123`
   - Click "Pay"

4. **Watch Terminal 1**
   ```
   Webhook received! charge.created
   Webhook received! checkout.session.completed
   ```

5. **Result**
   - Payment succeeds
   - User upgrades to LTD
   - Database updated

---

## 🎯 Next Steps

1. ✅ **Install Stripe CLI**
   ```bash
   brew install stripe/stripe-cli/stripe
   ```

2. ✅ **Login**
   ```bash
   stripe login
   ```

3. ✅ **Forward webhooks**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

4. ✅ **Copy signing secret** (from CLI output)

5. ✅ **Add to .env.local**
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_test_...
   ```

6. ✅ **Start dev server**
   ```bash
   npm run dev
   ```

7. ✅ **Test payment flow**

---

## 📚 Resources

- **Stripe CLI Docs**: https://stripe.com/docs/stripe-cli
- **Stripe Webhooks**: https://stripe.com/docs/webhooks
- **Testing**: https://stripe.com/docs/testing

---

## 💡 Remember

- Use **Stripe CLI for local testing** (easiest!)
- Use **Vercel URL for production**
- Never try to make `localhost` publicly accessible
- Stripe CLI does all the magic for you! 🎩✨

---

*Last Updated: January 11, 2025*

