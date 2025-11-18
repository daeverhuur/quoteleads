# Environment Variables Setup Guide

## 📋 Complete `.env.local` Template

Copy this entire content to `apps/web/.env.local` and fill in your credentials.

```bash
# ============================================================================
# SUPABASE - Database & Authentication
# ============================================================================
# Get these from: https://supabase.com/dashboard/project/[your-project]/settings/api

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ============================================================================
# STRIPE - Payment Processing
# ============================================================================
# Get these from: https://dashboard.stripe.com/apikeys

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51234567890abcdefghijk
STRIPE_SECRET_KEY=sk_test_1234567890abcdefghijklmnopqrstuvwxyz
STRIPE_WEBHOOK_SECRET=whsec_1234567890abcdefghijklmnopqrstuvwxyz
STRIPE_LTD_PRICE_ID=price_1234567890abcdefghijk

# ============================================================================
# RESEND - Email Delivery & Webhooks
# ============================================================================
# Get this from: https://resend.com/api-keys

RESEND_API_KEY=re_1234567890abcdefghijklmnopqrstuvwxyz

# ============================================================================
# OPENAI - AI Email Generation
# ============================================================================
# Get this from: https://platform.openai.com/account/api-keys

OPENAI_API_KEY=sk-proj-1234567890abcdefghijklmnopqrstuvwxyz

# ============================================================================
# GOOGLE OAUTH - Sign in with Google
# ============================================================================
# Get these from: https://console.cloud.google.com/apis/credentials

GOOGLE_CLIENT_ID=1234567890-abcdefghijklmnopqrstuvwxyzabcdefgh.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-1234567890abcdefghijklmnopqrstu

# Don't forget to toggle Google on inside Supabase (Authentication → Providers → Google),
# paste these credentials, add the same redirect URLs (e.g. http://localhost:3000/api/auth/callback),
# and click Save. Otherwise Supabase will respond with "Unsupported provider: provider is not enabled".

# ============================================================================
# MICROSOFT OAUTH - Sign in with Microsoft (Future)
# ============================================================================
# Get these from: https://portal.azure.com/

MICROSOFT_CLIENT_ID=12345678-1234-1234-1234-123456789012
MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret_here

# APPLICATION
# ============================================================================

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🔧 Step-by-Step Setup

### 1️⃣ **SUPABASE Setup** (Database & Auth)

1. Go to https://supabase.com and create an account
2. Create a new project
3. Go to **Settings → API**
4. Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
5. Copy **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Go to **Settings → API → Service Role** (scroll down)
7. Copy **service_role key** → `SUPABASE_SERVICE_ROLE_KEY`
8. Apply database migrations:
   ```bash
   npx supabase migration up
   ```

---

### 2️⃣ **STRIPE Setup** (Payments)

1. Go to https://stripe.com and create account
2. Go to **Developers → API keys**
3. Copy **Publishable key (test)** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
4. Copy **Secret key (test)** → `STRIPE_SECRET_KEY`
5. Go to **Webhooks** section
6. Add endpoint:
   - URL: `http://localhost:3000/api/webhooks/stripe`
   - Events: Select `checkout.session.completed` and `charge.refunded`
7. Copy **Signing secret** → `STRIPE_WEBHOOK_SECRET`
8. Create a product:
   - Go to **Products → Add product**
   - Name: "QuoteLeads Lifetime Deal"
   - Price: 297 (in euros/dollars)
   - Copy the **Price ID** → `STRIPE_LTD_PRICE_ID`

---

### 3️⃣ **RESEND Setup** (Email)

1. Go to https://resend.com and create account
2. Go to **API Keys**
3. Create new API key
4. Copy the key → `RESEND_API_KEY`
5. Go to **Webhooks**
6. Add endpoint:
   - URL: `http://localhost:3000/api/webhooks/resend`
   - Events: Select all email events

---

### 4️⃣ **OPENAI Setup** (AI)

1. Go to https://platform.openai.com
2. Go to **Account → API keys**
3. Create new API key
4. Copy the key → `OPENAI_API_KEY`

---

### 5️⃣ **GOOGLE OAUTH Setup** (Sign in)

1. Go to https://console.cloud.google.com
2. Create new project
3. Search for **"Google+ API"** and enable it
4. Go to **Credentials → Create Credentials → OAuth 2.0 Client ID**
5. Select **Web application**
6. Add **Authorized redirect URIs** (you can add more than one if you also have a staging/prod URL):
   ```
   http://localhost:3000/api/auth/callback
   ```
7. Copy **Client ID** → `GOOGLE_CLIENT_ID`
8. Copy **Client Secret** → `GOOGLE_CLIENT_SECRET`
9. Head to your Supabase dashboard → **Authentication → Providers → Google**
10. Toggle **Enable** on, and paste the same Client ID/Secret
11. Add the same redirect URL(s) there (`http://localhost:3000/api/auth/callback` locally, plus any deployed domains)
12. Click **Save**. Skip this step and Supabase will reject Google sign-ins with `Unsupported provider: provider is not enabled`.

---

### 6️⃣ **RENTMAN Integration (API Key)**

No environment variables needed! Users now paste their Rentman API key directly inside the onboarding flow.

To connect Rentman:
1. Log into your Rentman account
2. Go to **Settings → API Keys**
3. Create (or copy) an API key
4. Paste it in the onboarding screen (Step 1) and click **Connect Rentman**

See `RENTMAN_API_KEY_SETUP.md` for full instructions.

---

## ✅ Verification Checklist

After filling all variables:

- [ ] `npm run dev` starts without errors
- [ ] http://localhost:3000 loads the landing page
- [ ] Can sign up with email
- [ ] Can sign up with Google OAuth
- [ ] Onboarding 4-step wizard loads
- [ ] Dashboard loads after onboarding
- [ ] API calls return 200 (check Network tab)
- [ ] No errors in browser console

---

## 🔐 Security Best Practices

### DO ✅
- ✅ Use test keys for development
- ✅ Use production keys for production
- ✅ Rotate keys regularly
- ✅ Add `.env.local` to `.gitignore`
- ✅ Use environment secrets on Vercel
- ✅ Review OAuth scopes
- ✅ Monitor API usage

### DON'T ❌
- ❌ Commit `.env.local` to git
- ❌ Share API keys via email
- ❌ Use same keys for dev/prod
- ❌ Log sensitive values
- ❌ Store credentials in code
- ❌ Grant unnecessary OAuth scopes
- ❌ Use weak/default values

---

## 🆘 Troubleshooting

### "Cannot connect to Supabase"
- Check `NEXT_PUBLIC_SUPABASE_URL` is correct
- Verify URL starts with `https://`
- Check `NEXT_PUBLIC_SUPABASE_ANON_KEY` is not empty

### "Google OAuth fails with redirect URI mismatch"
- Add `http://localhost:3000/api/auth/callback/google` to Google Console
- Exact match required (http, not https for localhost)

### "Stripe webhook not working"
- Check webhook URL is accessible
- Verify `STRIPE_WEBHOOK_SECRET` is correct
- Test webhook in Stripe dashboard

### "Email not sending"
- Verify `RESEND_API_KEY` is correct
- Check email is valid format
- Review Resend dashboard for errors

### "Port 3000 already in use"
```bash
# Use different port
PORT=3001 npm run dev

# Or kill process on port 3000
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -i :3000 | grep LISTEN
```

### "OpenAI API errors"
- Verify `OPENAI_API_KEY` starts with `sk-`
- Check API key has access to GPT-4
- Verify account has credits

---

## 📱 Vercel Production Setup

When deploying to Vercel:

1. Go to **Project Settings → Environment Variables**
2. Add all `.env.local` variables
3. Select environment: **Production**, **Preview**, **Development**
4. Save each variable
5. Deploy or redeploy

**Important**: Use production API keys for production environment!

---

## 🔗 Reference Links

| Service | Link |
|---------|------|
| Supabase | https://supabase.com/dashboard |
| Stripe | https://dashboard.stripe.com |
| Resend | https://resend.com/api-keys |
| OpenAI | https://platform.openai.com |
| Google Cloud | https://console.cloud.google.com |
| Vercel | https://vercel.com/dashboard |

---

## 💬 Support

If you encounter issues:

1. Check this guide first
2. Review error messages carefully
3. Check service status pages
4. Contact service support
5. Review deployment logs

---

*Last Updated: January 11, 2025*

