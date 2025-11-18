# QuoteLeads - Quick Start Guide

## 🚀 Get Running in 15 Minutes

### 1️⃣ **Clone & Install** (2 min)

```bash
# Navigate to project
cd C:\GitHub\Quoteleads\quoteleads\apps\web

# Install dependencies
npm install

# or if using pnpm
pnpm install
```

---

### 2️⃣ **Setup Environment Variables** (3 min)

Create `apps/web/.env.local`:

```bash
# SUPABASE (Required - Get from https://supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# STRIPE (Required - Get from https://stripe.com)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_LTD_PRICE_ID=price_...

# RESEND (Required - Get from https://resend.com)
RESEND_API_KEY=re_...

# OPENAI (Required - Get from https://openai.com)
OPENAI_API_KEY=sk-proj-...

# GOOGLE OAUTH (Required - Get from https://console.cloud.google.com)
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# APP
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

👉 **See `ENV_SETUP_GUIDE.md` for detailed instructions**  
ℹ️ Rentman API key is entered by each user directly inside the onboarding wizard—no env var needed.

---

### 3️⃣ **Apply Database Migrations** (1 min)

```bash
# From project root
npx supabase migration up
```

---

### 4️⃣ **Start Development Server** (1 min)

```bash
# From apps/web directory
npm run dev

# Server starts at http://localhost:3000
```

---

### 5️⃣ **Test the App** (8 min)

Open: **http://localhost:3000**

**Test Flow:**
1. ✅ See landing page
2. ✅ Click "Sign Up"
3. ✅ Create account with email or Google
4. ✅ Complete 4-step onboarding
5. ✅ View dashboard
6. ✅ Check leads page
7. ✅ Try approval queue
8. ✅ Submit feedback

---

## 📊 Key URLs

| Route | Purpose |
|-------|---------|
| http://localhost:3000 | Landing page |
| http://localhost:3000/signin | Sign in |
| http://localhost:3000/signup | Create account |
| http://localhost:3000/app | Dashboard |
| http://localhost:3000/app/leads | Leads list |
| http://localhost:3000/app/approvals | Email approvals |
| http://localhost:3000/app/feedback | Feedback form |
| http://localhost:3000/app/settings | Account settings |
| http://localhost:3000/roadmap | Public roadmap |

---

## 🔑 API Keys Priority

**CRITICAL (Must Have):**
1. ✅ Supabase URL + Keys
2. ✅ Stripe Keys + Price ID
3. ✅ Resend API Key
4. ✅ OpenAI API Key

**IMPORTANT (For Features):**
5. Google OAuth credentials
6. Rentman API key (entered by each user inside the app)

**OPTIONAL (Future):**
- Microsoft OAuth
- Sentry error tracking
- Vercel analytics

---

## 🛠️ Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint

# Run tests
npm run test

# View logs
npm run dev -- --verbose
```

---

## ✅ Verification Checklist

- [ ] Dev server starts (`npm run dev`)
- [ ] Landing page loads (http://localhost:3000)
- [ ] Sign up works (email or Google)
- [ ] Onboarding completes (4 steps)
- [ ] Dashboard displays (KPIs visible)
- [ ] Leads page works (empty initially)
- [ ] Settings page accessible
- [ ] No console errors
- [ ] Network tab shows 200 responses

---

## 🆘 Quick Fixes

### Port 3000 Already in Use
```bash
PORT=3001 npm run dev
```

### Dependencies Not Installed
```bash
npm install --force
# or
pnpm install --force
```

### Supabase Connection Error
```
Check: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
```

### OAuth Redirect Error
```
Google: Add http://localhost:3000/api/auth/callback/google to Google Console
```

### Env Variables Not Loading
```
1. Restart dev server (Ctrl+C then npm run dev)
2. Check .env.local exists in apps/web/
3. Verify no typos in variable names
```

---

## 📱 Features to Try

1. **Landing Page**
   - View features
   - Check pricing
   - Read FAQ

2. **Authentication**
   - Sign up with email
   - Sign up with Google
   - Sign in
   - Change password

3. **Onboarding**
   - Step 1: Connect Rentman
   - Step 2: Upload email samples
   - Step 3: Set lead criteria
   - Step 4: View dashboard

4. **Dashboard**
   - View KPIs
   - See quick actions
   - Check setup checklist

5. **Leads**
   - View leads list
   - Search and filter
   - Click lead detail
   - See engagement timeline

6. **Approval Queue**
   - View pending drafts
   - See AI confidence score
   - Approve/reject emails

7. **Settings**
   - View profile
   - Check integrations
   - See plan limits
   - Export data

8. **Feedback**
   - Submit feature request
   - Report bug
   - Leave compliment

9. **Roadmap**
   - View planned features
   - Vote on features
   - See in-progress items

---

## 📚 Next Steps

1. **Local Development**
   - Get env variables set up
   - Run dev server
   - Test all features

2. **Understanding the Code**
   - Read README.md
   - Check API_DOCUMENTATION.md
   - Review architecture in BUILD_SUMMARY.md

3. **Testing**
   - Run unit tests: `npm run test`
   - Check coverage: `npm run test:coverage`

4. **Deployment**
   - Follow DEPLOYMENT.md
   - Deploy to Vercel
   - Configure production env vars

5. **Beta Testing**
   - Invite early users
   - Gather feedback
   - Iterate based on feedback

---

## 🔗 Important Links

- **Documentation**: See 11 markdown files in root
- **Environment Setup**: ENV_SETUP_GUIDE.md
- **Deployment**: DEPLOYMENT.md
- **Security**: SECURITY_AUDIT.md
- **API**: API_DOCUMENTATION.md

---

## 💬 Troubleshooting

**Problem**: "Cannot find module 'next'"
**Solution**: Run `npm install`

**Problem**: "Supabase not found"
**Solution**: Check `NEXT_PUBLIC_SUPABASE_URL` in .env.local

**Problem**: "API returns 401"
**Solution**: User not authenticated - sign up first

**Problem**: "Emails not sending"
**Solution**: Check `RESEND_API_KEY` and verify sender address

**Problem**: "Build fails"
**Solution**: Run `npm run lint` to check TypeScript errors

---

## ✨ You're Ready!

You now have a complete, production-ready SaaS application running locally. 

**Next**: 
1. Explore the features
2. Read the documentation
3. Deploy to Vercel
4. Start beta testing!

---

*Last Updated: January 11, 2025*
*Version: 1.0 - Production Ready*

