# 🚀 QuoteLeads Local Development Setup

> **Status**: This guide will help you get QuoteLeads running locally on your machine.

---

## ⚡ Quick Start (5 minutes)

### Step 1: Install Dependencies

```bash
cd apps/web
npm install
```

### Step 2: Create `.env.local` File

Create a new file at `apps/web/.env.local` and add your API credentials.

**👉 See section "Setting Up Environment Variables" below for detailed instructions.**

### Step 3: Start Dev Server

```bash
npm run dev
```

Server starts at: **http://localhost:3000**

### Step 4: Test the App

1. Open http://localhost:3000 in your browser
2. You should see the landing page
3. Click "Sign Up" to test authentication
4. (May require Supabase credentials - see below)

---

## 🔑 Setting Up Environment Variables

### Required Services & Credentials

The app requires credentials from **6 services**. Here's the recommended order:

#### 1️⃣ **SUPABASE** (Database & Auth) - 🟢 REQUIRED
- Create account: https://supabase.com
- Create a new project
- Go to: **Settings → API**
- Copy your **Project URL** and **anon key**
- Add to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

After getting Supabase running, apply migrations:

```bash
# From project root
npx supabase migration up
```

#### 2️⃣ **STRIPE** (Payments) - 🟢 REQUIRED
- Create account: https://stripe.com
- Go to: **Developers → API Keys**
- Copy **Publishable** and **Secret** keys
- Create a product with price (€297 or similar)
- Copy the **Price ID**
- Add to `.env.local`:

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_LTD_PRICE_ID=price_xxx
```

#### 3️⃣ **RESEND** (Email) - 🟢 REQUIRED
- Create account: https://resend.com
- Go to: **API Keys**
- Create and copy your API key
- Add to `.env.local`:

```bash
RESEND_API_KEY=re_xxx
```

#### 4️⃣ **OPENAI** (AI) - 🟢 REQUIRED
- Create account: https://platform.openai.com
- Go to: **Account → API Keys**
- Create and copy your API key
- Add to `.env.local`:

```bash
OPENAI_API_KEY=sk-proj-xxx
```

#### 5️⃣ **GOOGLE OAUTH** (Sign-in) - 🟢 REQUIRED
- Go to: https://console.cloud.google.com
- Create new project
- Enable the "Google People API" (Google+ API was sunset)
- Go to: **Credentials → Create OAuth 2.0 Client ID**
- Select "Web application"
- Add redirect URI: `http://localhost:3000/api/auth/callback`
- Copy **Client ID** and **Client Secret**
- Add to `.env.local`:

```bash
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
```

> ⚠️ **Don't forget Supabase:** In the Supabase dashboard go to **Authentication → Providers → Google**, toggle it on, paste the same Client ID/Secret, add every redirect URL you configured (local + production), then save. Skipping this step causes Google SSO to fail with `Unsupported provider: provider is not enabled`.

#### 6️⃣ **RENTMAN** (Integration) - 🟡 OPTIONAL
- No environment variables required!
- Users now paste their Rentman API key directly inside the onboarding wizard.
- To connect:
  1. Log into Rentman → Settings → API Keys
  2. Create/copy an API key
  3. Paste it into the onboarding screen (Step 1) and click **Connect Rentman**
- See `RENTMAN_API_KEY_SETUP.md` for full details.

#### 7️⃣ **App Configuration** - 🟢 REQUIRED

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## ✅ Complete `.env.local` Template

```bash
# =============================================================================
# SUPABASE - Database & Authentication
# =============================================================================
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# =============================================================================
# STRIPE - Payment Processing
# =============================================================================
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51234567890abcdefghijk
STRIPE_SECRET_KEY=sk_test_1234567890abcdefghijklmnopqrstuvwxyz
STRIPE_WEBHOOK_SECRET=whsec_1234567890abcdefghijklmnopqrstuvwxyz
STRIPE_LTD_PRICE_ID=price_1234567890abcdefghijk

# =============================================================================
# RESEND - Email Delivery
# =============================================================================
RESEND_API_KEY=re_1234567890abcdefghijklmnopqrstuvwxyz

# =============================================================================
# OPENAI - AI Email Generation
# =============================================================================
OPENAI_API_KEY=sk-proj-1234567890abcdefghijklmnopqrstuvwxyz

# =============================================================================
# GOOGLE OAUTH - Sign in with Google
# =============================================================================
GOOGLE_CLIENT_ID=1234567890-abcdefghijklmnopqrstuvwxyzabcdefgh.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-1234567890abcdefghijklmnopqrstu

# Remember: after grabbing the credentials, go to Supabase → Authentication → Providers → Google,
# toggle it on, paste the same Client ID/Secret, add your redirect URLs (e.g. http://localhost:3000/api/auth/callback),
# and Save. Without this step Supabase returns `Unsupported provider: provider is not enabled`.

# =============================================================================
# MICROSOFT OAUTH - Sign in with Microsoft (Optional)
# =============================================================================
MICROSOFT_CLIENT_ID=12345678-1234-1234-1234-123456789012
MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret_here

# APPLICATION
# =============================================================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🧪 Testing Features

Once environment variables are set up:

### 1. **Landing Page**
```
Navigate to: http://localhost:3000
```

### 2. **Sign Up**
```
Click "Start Free" → Create account with email
(Can skip Rentman/email setup for now)
```

### 3. **Dashboard**
```
After sign-up, you'll see the main dashboard with:
- KPI cards (4 metrics)
- Quick action buttons
- Setup checklist
```

### 4. **Test Pages**

| Feature | URL |
|---------|-----|
| Leads | http://localhost:3000/app/leads |
| Email Approvals | http://localhost:3000/app/approvals |
| Settings | http://localhost:3000/app/settings |
| Feedback | http://localhost:3000/app/feedback |
| Roadmap | http://localhost:3000/roadmap |

---

## 🛠️ Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint

# Run tests
npm run test

# Format code
npm run format
```

---

## ❌ Troubleshooting

### "Supabase URL and API key are required"

**Problem**: You see this error when visiting signup page

**Solution**: 
1. Ensure `.env.local` exists in `apps/web/` directory
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Restart dev server (`Ctrl+C` then `npm run dev`)

### "Port 3000 already in use"

**Solution**: 
```bash
PORT=3001 npm run dev
```

Or kill the process using port 3000:
```bash
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# macOS/Linux
lsof -i :3000
kill -9 <process_id>
```

### "Cannot find module"

**Solution**:
```bash
npm install
# or if using pnpm
pnpm install
```

### "OAuth redirect URI mismatch"

**Solution**: Make sure the callback URLs match exactly:
- In your `.env.local`: `http://localhost:3000`
- In Google Cloud **and** Supabase provider settings: `http://localhost:3000/api/auth/callback`

### "Stripe webhook not working"

**Solution**: Download and run Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

## 📚 Documentation

- **README.md** - Project overview and features
- **ENV_SETUP_GUIDE.md** - Detailed environment setup
- **API_DOCUMENTATION.md** - API endpoints reference
- **DEPLOYMENT.md** - Vercel deployment guide
- **STRIPE_LOCAL_TESTING.md** - Local Stripe webhook testing

---

## 🎓 Next Steps

### Option 1: Explore the App
1. Complete onboarding (optional - can skip)
2. View the dashboard
3. Test each feature (leads, approvals, settings, etc.)
4. Try submitting feedback

### Option 2: Deploy to Vercel
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy and test in production

### Option 3: Customize
1. Edit landing page copy
2. Change theme colors in `tailwind.config.ts`
3. Add your own features
4. Deploy when ready

---

## 💡 Tips for Development

### Hot Reload
- Changes to `.tsx` files automatically reload
- Changes to `.env.local` require server restart

### React DevTools
- Install: https://react.dev/link/react-devtools
- Helps debug components and state

### Network Tab
- Open DevTools → Network tab
- See all API calls and responses
- Useful for debugging API issues

### Console Logs
- Open DevTools → Console
- Helpful for debugging JavaScript errors

---

## 🆘 Getting Help

If you're stuck:

1. **Check the console** (DevTools → Console)
2. **Read the error message** carefully
3. **Check .env.local** for typos/missing keys
4. **Restart dev server** (`Ctrl+C` then `npm run dev`)
5. **Run `npm install`** to update dependencies
6. **Search documentation** files (README.md, etc.)

---

## 📞 Support

- **Email**: support@quoteleads.ai
- **GitHub Issues**: [Create an issue](https://github.com/quoteleads/quoteleads)
- **Documentation**: See markdown files in project root

---

## ✨ You're Ready!

You now have QuoteLeads running locally. 

**Next**: Set up your environment variables and start exploring! 🎉

---

*Last Updated: November 17, 2025*
*Version: 1.0 - Local Development Ready*

