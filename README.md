# QuoteLeads - AI Lead Generation for Business Owners

**AI Prepares. You Approve. Leads Convert.**

QuoteLeads is a SaaS platform that helps business owners discover qualified leads, generate personalized emails in their own voice, and approve everything before sending. Built specifically for rental and event businesses with Rentman integration.

## 🚀 Project Status

**Version**: 0.1.0 (Foundation Phase)
**Status**: Building Phase 1 - Core Infrastructure

### Completed
- ✅ Next.js 15 app structure with TypeScript
- ✅ Tailwind CSS with light theme and animations
- ✅ Landing page with SEO optimization
- ✅ Environment variable validation
- ✅ Comprehensive database schema with RLS policies
- ✅ Supabase client utilities

### In Progress
- 🔄 Authentication system (Email/Password + Google OAuth)
- 🔄 Protected routes and middleware

### Upcoming
- ⏳ Onboarding wizard
- ⏳ Lead discovery with custom scraper
- ⏳ Email style learning (Gmail/Outlook)
- ⏳ Lead scoring with OpenAI
- ⏳ Approval queue (core feature)
- ⏳ Email sending with Resend
- ⏳ Dashboard and analytics
- ⏳ Stripe LTD checkout
- ⏳ Feedback system and roadmap

## 📋 Prerequisites

- Node.js 20+
- pnpm 10+
- Supabase project (free tier available)
- API keys for:
  - Stripe (test mode for dev)
  - Resend
  - OpenAI
  - Gmail OAuth credentials
  - Outlook OAuth credentials
  - Rentman OAuth credentials

## ⚙️ Setup Instructions

### 1. Clone and Install

```bash
cd apps/web
pnpm install
```

### 2. Environment Setup

Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in your credentials:

```bash
# Required for all environments
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
STRIPE_SECRET_KEY=your_stripe_secret

RESEND_API_KEY=your_resend_key
OPENAI_API_KEY=your_openai_key

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

MICROSOFT_CLIENT_ID=your_microsoft_client_id
MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret

RENTMAN_CLIENT_ID=your_rentman_client_id
RENTMAN_CLIENT_SECRET=your_rentman_client_secret

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Apply migrations from `supabase/migrations/` to your project using Supabase CLI or dashboard
4. Copy project URL and keys to `.env.local`

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## 📁 Project Structure

```
apps/web/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── page.tsx      # Landing page
│   │   ├── layout.tsx    # Root layout with SEO
│   │   └── api/          # API routes
│   ├── components/       # Reusable React components
│   │   └── ui/           # UI components (Button, etc.)
│   ├── lib/
│   │   ├── env.ts        # Environment validation
│   │   ├── utils.ts      # Utility functions
│   │   ├── supabase/     # Supabase clients
│   │   ├── integrations/ # Third-party integrations
│   │   ├── ai/           # AI/ML functions
│   │   └── scrapers/     # Lead discovery scrapers
│   └── types/            # TypeScript types
├── supabase/
│   └── migrations/       # SQL migrations
└── public/               # Static assets
```

## 🎨 Design System

- **Theme**: Light mode with animations
- **Primary Color**: #009de0 (electric blue)
- **Typography**: Inter font
- **Components**: Custom with Tailwind CSS
- **Animations**: Framer Motion for smooth transitions

## 🔐 Security Features

- Row Level Security (RLS) on all Supabase tables
- Encrypted OAuth tokens in Supabase Vault
- Email samples auto-deleted after 90 days
- Read-only Gmail/Outlook OAuth scopes
- Rate limiting on API endpoints
- Environment variable validation with Zod

## 📊 Core Features (v1)

### Lead Discovery
- Custom web scrapers (Google Maps, directories, business registries)
- Multi-source lead finding
- AI-powered scoring based on customer patterns
- 50-100 leads per search

### Email Style Learning
- Gmail OAuth integration (read-only)
- Outlook Mail.Read integration
- Manual email upload fallback
- AI analyzes 10+ emails to learn user's voice
- Confidence scoring (0-100%)

### Approval Queue
- AI-generated email drafts for user review
- Side-by-side lead info + draft preview
- Edit before approval
- Bulk approval actions
- Never sends without explicit permission

### Rentman Integration
- OAuth connection to sync customers
- Pattern analysis of existing customers
- Leads ranked by similarity to best customers

### Email Sending
- Resend integration for reliable delivery
- Daily send limits (50/day for LTD)
- Open, click, reply tracking
- Engagement timeline

### Pricing
- **Free Trial**: 5 leads, 7 days, limited features
- **Lifetime Deal**: €297 one-time for all v1+ features

## 📈 Development Workflow

```bash
# Development
pnpm dev

# Build
pnpm build

# Type checking
pnpm type-check

# Linting
pnpm lint

# Tests (when added)
pnpm test
pnpm test:e2e
```

## 🔗 Key API Routes (In Development)

```
POST   /api/auth/signup              - Create new account
POST   /api/leads/discover            - Find leads by criteria
GET    /api/leads                     - List user's leads
POST   /api/drafts/generate           - Generate email drafts
GET    /api/drafts                    - Get pending approvals
PATCH  /api/drafts/[id]              - Approve/reject/edit draft
POST   /api/sequences                 - Create email sequence
POST   /api/rentman/connect           - OAuth with Rentman
POST   /api/email/connect-gmail       - OAuth with Gmail
POST   /api/feedback                  - Submit feature request
GET    /api/feedback/public           - Get public roadmap
```

## 🧪 Testing

Tests will be added as features are implemented:
- Unit tests for lead scoring, email templates
- Integration tests for API endpoints
- E2E tests for critical user flows with Playwright

## 📚 Documentation

- Architecture decisions: `docs/architecture.md` (TODO)
- API reference: `docs/api.md` (TODO)
- Database schema: See `supabase/migrations/`

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Connect your repository to Vercel
# Set environment variables in dashboard
# Deploy automatically on push to main
```

### Manual Deployment

```bash
# Build
pnpm build

# Start
pnpm start
```

## 🐛 Troubleshooting

### Build fails with Tailwind error
→ Make sure `@tailwindcss/postcss` is installed

### Supabase connection fails
→ Check `NEXT_PUBLIC_SUPABASE_URL` and keys are correct

### Environment variable validation error
→ Fill in all required env vars in `.env.local`

## 📝 Roadmap (v1.5 - v3)

**v1.5** (Quick wins, 2-4 weeks):
- Email style tone controls
- Lead enrichment with phone/revenue
- Community template library

**v2** (Core expansion, 2-3 months):
- Rentman quote generator (AI prepares quotes)
- Inbox responder (monitors email, prepares responses)
- Social media feed automation

**v3** (Advanced AI, 4-6 months):
- A/B test simulations (email & Meta ads)
- UGC video generation
- AI video ad creation

## 💬 Contributing

This is an early-stage project. Feedback and contributions welcome!

## 📄 License

MIT

## 🙋 Support

For issues or questions, use the GitHub issues tracker or email support.

---

**Built with ❤️ for business owners who value control and simplicity.**

