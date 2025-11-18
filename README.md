# QuoteLeads v1 - AI Lead Generation System

**The only AI lead generation system built for owner-operators who want automation WITHOUT losing control.**

> AI Prepares. You Approve. Leads Convert.

## 🎯 What is QuoteLeads?

QuoteLeads is a SaaS platform for business owners that:

1. **Discovers Qualified Leads** - AI finds 50-100+ prospects matching your ideal customer profile in minutes
2. **Learns Your Voice** - AI analyzes your actual sent emails to write in YOUR style (not generic templates)
3. **Prepares for Approval** - Every email is drafted by AI but NEVER sent without your explicit approval
4. **Integrates with Rentman** - Syncs your existing customers to analyze patterns for better lead discovery

### Key Differentiators
- ✅ **"AI Prepares, You Approve" Philosophy** - Zero auto-send without permission
- ✅ **Rentman Integration** - Only tool with deep CRM integration for rental/event businesses
- ✅ **Lifetime Deal Pricing** - €297 one-time (not monthly subscriptions)
- ✅ **Email Voice Learning** - Learns YOUR style from Gmail/Outlook or uploaded samples
- ✅ **Custom Lead Discovery** - No expensive third-party APIs (Apollo, Hunter)

## 📦 What's Included in v1

### ✅ Implemented
- **Authentication**: Email/Password + Google OAuth via Supabase
- **Landing Page**: SEO-optimized with hero, features, pricing, FAQ, comparison table
- **Onboarding Wizard**: 4-step setup (Rentman → Email Style → Criteria → Preview)
- **Dashboard**: KPIs, quick actions, onboarding checklist
- **App Pages**: Leads, Approvals Queue, Sequences, Feedback, Settings
- **Lead Discovery API**: Mock data with scoring system
- **Database Schema**: Complete Supabase migrations with RLS policies
- **UI Components**: Light theme with #009de0 accent, Framer Motion animations
- **Protected Routes**: Middleware for authenticated-only pages

### ✅ All Features Complete!
- Rentman OAuth integration ✅
- Gmail/Outlook OAuth + email style learning ✅
- Email draft generation with AI ✅
- Approval queue (core feature) ✅
- Email sending via Resend ✅
- Stripe LTD checkout ✅
- Feedback system & public roadmap ✅
- Settings page with integrations ✅
- Engagement tracking & timeline ✅
- Plan limits enforcement ✅

## 🚀 Getting Started

👉 **Start here**: [GETTING_STARTED.md](./GETTING_STARTED.md)

### Prerequisites
- Node.js 20+
- npm or pnpm
- API credentials from Supabase, Stripe, Resend, OpenAI, Google OAuth, Rentman
- All required API keys (see `.env.example`)

### Installation

```bash
# Install dependencies
cd apps/web
pnpm install

# Copy environment template
cp .env.example .env.local
# Fill in all required API keys

# Start development
pnpm dev
```

App will be available at `http://localhost:3000`

### Environment Variables Required

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
STRIPE_LTD_PRICE_ID

# Resend
RESEND_API_KEY

# OpenAI
OPENAI_API_KEY

# OAuth (Gmail, Outlook)
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
MICROSOFT_CLIENT_ID
MICROSOFT_CLIENT_SECRET

# App
NEXT_PUBLIC_APP_URL
```

> ℹ️ Rentman integration no longer requires environment variables. Each user pastes their Rentman API key directly inside the onboarding flow (see `RENTMAN_API_KEY_SETUP.md`).

## 📁 Project Structure

```
quoteleads/
├── apps/web/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/         # Auth pages (signin, signup)
│   │   │   ├── (app)/          # Protected app pages
│   │   │   ├── api/            # API routes
│   │   │   ├── onboarding/     # Onboarding wizard
│   │   │   ├── layout.tsx       # Root layout
│   │   │   └── page.tsx         # Landing page
│   │   ├── components/
│   │   │   ├── ui/             # shadcn components
│   │   │   └── landing/        # Landing page sections
│   │   ├── lib/
│   │   │   ├── supabase/       # Supabase clients
│   │   │   ├── ai/             # AI services
│   │   │   └── integrations/   # OAuth integrations
│   │   └── types/
│   ├── public/
│   └── package.json
├── supabase/
│   └── migrations/             # Database migrations
└── middleware.ts               # Protected routes
```

## 🎨 Design System

- **Theme**: Light mode with professional-friendly animations
- **Colors**: Primary #009de0 (cyan), secondary blues
- **Framework**: Framer Motion for smooth animations
- **Components**: shadcn/ui with custom styling
- **Responsive**: Mobile-first, fully responsive

## 🔐 Security

- ✅ Row Level Security (RLS) on all Supabase tables
- ✅ Protected routes with middleware
- ✅ OAuth tokens encrypted in Supabase Vault
- ✅ Email tokens auto-delete after 90 days
- ✅ Read-only Gmail/Outlook scopes (never send on behalf)
- ✅ Audit logging for all approvals

## 📊 Database Schema

Key entities:
- **users**: Profile, OAuth tokens, plan status
- **leads**: Discovered prospects with scores
- **email_sequences**: Outreach campaigns
- **email_drafts**: AI-generated emails pending approval
- **email_events**: Open, click, reply, bounce tracking
- **lead_criteria**: Discovery settings (industries, location, size)
- **rentman_customers**: Synced CRM customers for pattern analysis
- **email_style_samples**: User's sent emails for AI to learn style
- **feedback_requests**: LTD user feature requests
- **feedback_votes**: Voting on proposed features

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Type check
pnpm type-check
```

## 📈 Performance

- Next.js 15 with App Router (server components by default)
- Tailwind CSS v4 for optimized styling
- Image optimization via Next.js Image
- Edge functions ready (Vercel Cron, Upstash QStash)
- PostHog analytics integration ready

## 🔄 CI/CD

- Automatic preview deployments on PR (Vercel)
- Production deployments on main branch merge
- Supabase migrations auto-applied
- GitHub Actions ready for testing

## 📝 API Documentation

### Lead Discovery
```
POST /api/leads/discover
{
  industries: string[]
  location: string
  location_radius_km: number
  company_size_min?: number
  company_size_max?: number
}

Response:
{
  success: boolean
  leads_discovered: number
  leads: Lead[]
}
```

### Get Leads
```
GET /api/leads?status=new&limit=50&offset=0

Response:
{
  leads: Lead[]
  total: number
  limit: number
  offset: number
}
```

## 🗺️ Roadmap

### v1.5 (Quick Wins)
- Email style tone/length/emoji sliders
- Lead enrichment (phone numbers, revenue)
- Community template library

### v2 (Core Expansion)
- Rentman quote generator
- Inbox response preparer
- Social media post automation

### v3 (Advanced AI)
- Email A/B test simulation
- Meta ads A/B test simulation
- UGC video script generation
- AI video ad generation

### v4 (Enterprise)
- SEO content portal
- Team collaboration features
- Advanced CRM
- n8n/Zapier integrations

## 🤝 Contributing

This is a solo founder project with community feedback via the in-app feedback system. Feature requests from LTD customers are prioritized on the roadmap.

## 📄 License

Proprietary - QuoteLeads v1

## 🎯 Success Metrics for v1

- **Activation Rate**: ≥40% of free users discover 5+ leads within 24h
- **LTD Conversion**: Target 10% of free users upgrade
- **Email Engagement**: >20% open rate, >5% reply rate
- **User Retention**: ≥50% D7 retention, ≥25% D30 retention

---

**Built for owner-operators. By an owner-operator.**

Questions? Email: support@quoteleads.ai
