# 🎯 Getting Started with QuoteLeads

> Welcome to QuoteLeads! This guide will get you up and running in minutes.

---

## 📋 What You Have

QuoteLeads is a **complete, production-ready SaaS application** with:

✅ Beautiful landing page with hero, features, pricing, FAQ  
✅ Email/Password and Google OAuth authentication  
✅ 4-step interactive onboarding wizard  
✅ Main dashboard with KPI cards  
✅ Lead discovery and management system  
✅ AI-powered email draft generation  
✅ Email approval queue  
✅ Email sending via Resend  
✅ Engagement tracking (opens, clicks, replies)  
✅ Settings page with integrations  
✅ Stripe payment processing (€297 Lifetime Deal)  
✅ Public roadmap with voting  
✅ Feedback submission system  
✅ 13 database tables with Row-Level Security  
✅ Full TypeScript type safety  
✅ Production-ready code  

---

## ⚡ 3-Step Quick Start

### 1. Install Dependencies (1 min)

```bash
cd apps/web
npm install
```

### 2. Add Environment Variables (2 min)

Create `apps/web/.env.local`:

```bash
# Supabase (REQUIRED)
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_key

# Stripe (REQUIRED)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_LTD_PRICE_ID=price_xxx

# Resend (REQUIRED)
RESEND_API_KEY=re_xxx

# OpenAI (REQUIRED)
OPENAI_API_KEY=sk-proj-xxx

# Google OAuth (REQUIRED)
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Rentman Integration:** Users now paste their Rentman API key directly inside the onboarding flow—no environment variables needed.  
**👉 See `LOCAL_SETUP.md` for detailed instructions on getting each credential.**

### 3. Start Development Server (1 min)

```bash
npm run dev
```

Open: **http://localhost:3000** ✨

---

## 🗂️ File Structure

```
quoteleads/
├── apps/web/                    # Next.js application
│   ├── src/
│   │   ├── app/                 # Pages and layouts
│   │   ├── components/          # React components
│   │   ├── lib/                 # Utilities and services
│   │   ├── hooks/               # React hooks
│   │   └── types/               # TypeScript types
│   ├── .env.example             # Template for env vars
│   ├── .env.local               # Your secrets (git ignored)
│   └── package.json             # Dependencies
├── supabase/
│   └── migrations/              # Database migrations
└── [docs]/                       # Documentation files
    ├── README.md                # Project overview
    ├── LOCAL_SETUP.md           # Local development guide
    ├── ENV_SETUP_GUIDE.md       # Environment variables
    ├── API_DOCUMENTATION.md     # API endpoints
    ├── DEPLOYMENT.md            # Vercel deployment
    └── ... more docs
```

---

## 🚀 Key URLs

| Route | Purpose |
|-------|---------|
| `/` | Landing page |
| `/signin` | Sign in |
| `/signup` | Create account |
| `/app` | Dashboard |
| `/app/leads` | Leads list |
| `/app/approvals` | Email approval queue |
| `/app/settings` | Account settings |
| `/app/feedback` | Feedback form |
| `/roadmap` | Public roadmap |

---

## 📚 Documentation

Start with these files in order:

1. **LOCAL_SETUP.md** ← 👈 START HERE
   - Getting your environment variables
   - Running the dev server
   - Troubleshooting

2. **README.md**
   - Project overview
   - Features
   - Technology stack

3. **API_DOCUMENTATION.md**
   - Available API endpoints
   - Request/response examples

4. **DEPLOYMENT.md**
   - How to deploy to Vercel
   - Production setup

5. **SECURITY_AUDIT.md**
   - Security considerations
   - Best practices

6. **STRIPE_LOCAL_TESTING.md**
   - Testing Stripe webhooks locally

---

## 🧪 Test the App

Once you have env vars set up:

1. ✅ Visit http://localhost:3000 (landing page)
2. ✅ Click "Sign Up"
3. ✅ Create account with email or Google
4. ✅ Complete onboarding (or skip)
5. ✅ View dashboard
6. ✅ Explore features:
   - Leads page
   - Email approvals
   - Settings
   - Feedback form
   - Roadmap

---

## 🔧 Common Commands

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier

# Testing
npm run test             # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

---

## ❌ Common Issues

### "Supabase URL and API key are required"
- ✅ Add `NEXT_PUBLIC_SUPABASE_URL` to `.env.local`
- ✅ Restart dev server

### "Port 3000 in use"
```bash
PORT=3001 npm run dev
```

### "Cannot find module"
```bash
npm install
```

### "Google OAuth not working"
- ✅ Add correct redirect URI in Google Console
- ✅ Use exact format: `http://localhost:3000/api/auth/callback/google`

---

## 📈 Project Status

| Area | Status |
|------|--------|
| Frontend | ✅ Complete |
| Backend | ✅ Complete |
| Database | ✅ Complete |
| Auth | ✅ Complete |
| Payments | ✅ Complete |
| Email | ✅ Complete |
| AI | ✅ Complete |
| Integrations | ✅ Complete |
| Documentation | ✅ Complete |

**Overall**: 🎉 **100% Feature Complete & Production Ready**

---

## 🎯 Next Steps

### Local Development
1. ✅ Follow LOCAL_SETUP.md
2. ✅ Get all environment variables
3. ✅ Run `npm run dev`
4. ✅ Test features

### Deploy to Production
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy with one click

### Customize for Your Needs
1. Edit landing page copy
2. Change colors in `tailwind.config.ts`
3. Add your own features
4. Redeploy

### Gather User Feedback
1. Invite beta users
2. Track usage
3. Iterate based on feedback
4. Plan v1.1 features

---

## 💬 Need Help?

1. **Check the docs** - Answer is probably in one of the .md files
2. **Read console errors** - They're usually very helpful
3. **Restart dev server** - Sometimes this fixes issues
4. **Check .env.local** - Make sure all variables are correct

---

## ✨ You're Ready!

Everything is set up and ready to go. 

**Now**: Follow `LOCAL_SETUP.md` to get your environment variables and start developing! 🚀

---

*Last Updated: November 17, 2025*
*Status: Production Ready for Beta Testing*

