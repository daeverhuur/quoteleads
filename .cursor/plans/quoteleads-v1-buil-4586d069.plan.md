<!-- 4586d069-7a1d-40be-bb92-038ba8bb5273 c376063c-bba5-4765-838f-2cdb2de09985 -->
# QuoteLeads V1 Implementation Plan

## Phase 1: Project Foundation & Setup

### 1.1 Initialize Project Structure

- Create Next.js 15 app with TypeScript, App Router, and Tailwind CSS
- Install core dependencies: Supabase client, Stripe, Resend, OpenAI, Zod, React Hook Form
- Install lead discovery dependencies: Playwright (for web scraping), Cheerio (HTML parsing), axios, email-validator
- Install animation libraries: Framer Motion for smooth transitions and micro-interactions
- Configure shadcn/ui with **light theme** and #009de0 accent color (professional but approachable)
- Add commonly needed shadcn components (button, input, form, table, badge, card, dialog, etc.)
- Set up project folder structure: `apps/web/app`, `apps/web/lib`, `apps/web/components`, `apps/web/types`, `apps/web/lib/scrapers`

### 1.2 Environment & Configuration

- Create `.env.local` with all required environment variables (Supabase, Stripe, Resend, OpenAI, OAuth credentials for Gmail/Outlook/Rentman, Lead Enrichment API)
- Set up TypeScript configuration with path aliases (@/*)
- Configure Next.js for dark mode, metadata API for SEO
- Create environment variable validation utility using Zod

### 1.3 Database Schema & Migrations

- Initialize Supabase and create initial migration (`supabase/migrations/[timestamp]_initial_schema.sql`)
- Create tables: users (extends auth.users), leads, email_sequences, email_drafts, email_events, lead_criteria, rentman_customers, email_style_samples, feedback_requests
- Add RLS policies for all tables (user_id isolation)
- Create indexes: Lead(user_id, status, created_at), EmailDraft(user_id, status), EmailEvent(lead_id, timestamp), LeadCriteria.location_center (GiST), FeedbackRequest(status, votes_count)
- Set up Supabase Storage bucket for email samples with encryption
- Generate TypeScript types from schema

## Phase 2: Authentication & Core UI Framework

### 2.1 Authentication System

- Implement Supabase Auth with Email/Password and Google OAuth
- Create auth API routes: `/api/auth/signin`, `/api/auth/signup`, `/api/auth/signout`, `/api/auth/callback/google`
- Build auth pages: `/auth/signin` with beautiful dark-themed UI
- Implement session management and protected route middleware
- Create auth context/hooks for client-side auth state

### 2.2 Core UI Components & Layout

- Build main app layout with navigation sidebar (dark theme, #009de0 accents)
- Create reusable components: DashboardCard, LeadTable, ApprovalQueueItem, StatusBadge, ProgressBar
- Implement responsive design (mobile, tablet, desktop)
- Add loading states, skeletons, and empty state illustrations
- Create consistent typography and spacing system

### 2.3 SEO-Optimized Marketing Landing Page

- Build `/` route with compelling hero section featuring LTD offer
- Add sections: Features, Competitive Comparison Table, Demo Video embed, Testimonials (placeholder), Pricing (LTD vs Future Pro), FAQ
- Implement Next.js Metadata API for SEO: Open Graph tags, Twitter cards, structured data (JSON-LD)
- Optimize images with Next.js Image component, add alt texts
- Create sitemap.xml and robots.txt
- Add call-to-action buttons with clear conversion paths

## Phase 3: Onboarding Wizard & Integrations

### 3.1 Onboarding Flow

- Create `/onboarding` wizard route with step indicator (Step 1: Rentman, Step 2: Email Style, Step 3: Criteria, Step 4: Preview Leads)
- Build step 1: Rentman OAuth connection with visual feedback
- Build step 2: Email style learning (3 options: Connect Gmail, Connect Outlook, Manual Upload)
- Build step 3: Lead criteria form with smart defaults from imported Rentman customers
- Build step 4: Preview discovered leads with "wow moment" messaging
- Implement progress persistence (resume onboarding if incomplete)

### 3.2 Rentman OAuth Integration

- Create `/api/rentman/connect` and `/api/rentman/callback` routes for OAuth flow
- Implement token storage in Supabase Vault (encrypted)
- Build `/api/rentman/customers` endpoint to fetch and sync customers
- Create background sync job (weekly cron) for Rentman data updates
- Add Rentman connection status UI in `/settings` with reconnect option

### 3.3 Email Style Learning (Gmail/Outlook/Manual)

- Implement Gmail OAuth: `/api/email/connect-gmail`, `/api/email/callback/gmail` with gmail.readonly scope
- Implement Outlook OAuth: `/api/email/connect-outlook`, `/api/email/callback/outlook` with Mail.Read scope
- Build manual upload flow: `/api/email/upload-samples` accepting .eml/.txt/.pdf files (max 5, stored in Supabase Storage)
- Create `/api/email/analyze-style` endpoint using OpenAI GPT-4 to analyze user's writing patterns (tone, structure, closings)
- Build `/api/email/style-status` endpoint returning {learned, confidence, sample_count}
- Display confidence score (0-100%) in UI with visual feedback
- Show transparent log of accessed emails in `/settings`

## Phase 4: Lead Discovery & Scoring

### 4.1 Lead Discovery System

- Build `/api/leads/discover` endpoint integrating with Lead Enrichment API (Apollo/Hunter)
- Implement criteria matching algorithm (industry, location radius, company size)
- Create background job (daily cron) for automated lead discovery
- Add rate limiting: 10 requests/hour per user
- Store discovered leads in database with source tracking

### 4.2 AI Lead Scoring

- Implement `/api/leads/score` using OpenAI GPT-4 to analyze patterns in user's RentmanCustomers
- Calculate similarity scores (0-100) comparing new leads to best existing customers
- Prioritize leads by score, last_contacted_at, and engagement
- Build lead scoring UI with visual score indicators (badges, progress bars)

### 4.3 Leads Management UI

- Create `/app/leads` route with filterable table (status, score, date added)
- Build `/app/leads/[id]` detail page with contact info, engagement timeline, notes, actions
- Implement status updates: new → contacted → replied → qualified → lost
- Add bulk actions: select multiple leads, add to sequence, export CSV
- Create empty state with compelling copy and CTA

## Phase 5: Email Sequence Builder

### 5.1 Sequence Management

- Create `/app/sequences` route listing all user's sequences with performance stats
- Build `/app/sequences/[id]` sequence builder with step editor
- Implement 3 template types: cold outreach, follow-up, nurture (pre-populated with best practices)
- Allow customization: subject, body with variables {contact_name}, {company_name}, delays between steps
- Create `/api/sequences` CRUD endpoints (create, read, update, delete)

### 5.2 Email Draft Generation (AI-Powered)

- Build `/api/drafts/generate` endpoint that creates personalized email drafts using OpenAI GPT-4
- Use learned email style (from EmailStyleSamples) + lead context + sequence template
- Generate subject and body with confidence scoring
- Store drafts in email_drafts table with status=pending
- Implement `/api/sequences/[id]/enroll` to add leads to sequence and queue draft generation

## Phase 6: Approval Queue (Core Differentiator)

### 6.1 Approval Queue UI

- Create `/app/approvals` route with prominent navigation badge showing pending count
- Build side-by-side preview: left panel (lead info, score, company details), right panel (email draft with subject/body)
- Implement actions: Approve, Edit & Approve, Reject with visual feedback
- Add bulk approval: select multiple drafts, approve all
- Show AI confidence score per draft
- Display "Nothing sent without permission" messaging prominently

### 6.2 Draft Management API

- Build `/api/drafts` endpoint with query filters (status, lead_id, sequence_id)
- Implement `/api/drafts/[id]` PATCH for status updates (approved/rejected) and inline edits
- Create `/api/drafts/[id]/send` endpoint that sends approved emails via Resend API
- Track user edits (store edited_body, edited_by_user=true) for future style learning improvements
- Create EmailEvent records on send with tracking metadata

## Phase 7: Email Sending & Tracking

### 7.1 Email Queue Processor

- Implement background job using Upstash QStash for processing approved emails
- Respect daily sending limits: 50 emails/day for LTD users
- Schedule emails intelligently (9am user's timezone by default)
- Handle Resend API errors gracefully with retry logic (3x exponential backoff)
- Create EmailEvent records for each sent email

### 7.2 Email Tracking & Webhooks

- Build `/api/webhooks/resend` endpoint to receive open/click/reply/bounce events
- Validate webhook signatures for security
- Update Lead status automatically (replied → mark as "replied")
- Create EmailEvent records for each interaction type
- Display engagement timeline in lead detail page

## Phase 8: Dashboard & Analytics

### 8.1 Main Dashboard

- Create `/app` route (main dashboard) with KPI cards: New Leads This Week, Pending Approvals, Active Sequences, Response Rate
- Build quick actions section: Discover More Leads, Create Sequence, Review Approvals
- Add recent activity feed: latest leads, recent replies, upcoming scheduled emails
- Implement onboarding checklist (dismissible): Connect Rentman → Set Criteria → Discover Leads → Create Sequence → Send First Campaign
- Show LTD user badge and "Suggest Feature" button (only for LTD users)

### 8.2 Analytics & Reporting

- Calculate and display: total leads discovered, emails sent, open rate, click rate, reply rate
- Build engagement history visualization (simple charts using Recharts or similar)
- Add filters by date range, sequence, lead status
- Export reports as CSV

## Phase 9: Settings & User Management

### 9.1 Settings Page

- Create `/settings` route with tabs: Profile, Connections, Criteria, Plan, Danger Zone
- Profile tab: name, email (read-only), timezone selector
- Connections tab: Rentman status with reconnect button, Gmail/Outlook status with disconnect option, show email style confidence
- Criteria tab: edit lead discovery criteria (industries, location, company size)
- Plan tab: current plan (Free/LTD), usage stats (leads this month, emails sent today), upgrade CTA for free users
- Danger Zone: Export All Data (JSON download), Delete Account (soft delete with 30-day grace)

### 9.2 Data Export & Privacy

- Implement `/api/user/export` endpoint generating JSON with all user data (GDPR compliance)
- Build `/api/user/delete` endpoint for account deletion (cascades to all owned entities, revokes OAuth tokens)
- Show data retention policies in settings
- Display OAuth token revocation confirmations

## Phase 10: Stripe Payment Integration & LTD

### 10.1 Checkout Flow

- Create `/checkout` route with Stripe Checkout integration
- Build one-time payment product for LTD (€297)
- Implement `/api/checkout/create-session` endpoint creating Stripe checkout sessions
- Add success/cancel redirect URLs
- Show compelling LTD offer messaging: "First 100 customers only", "17-month ROI vs competitors"

### 10.2 Webhook & Fulfillment

- Build `/api/webhooks/stripe` endpoint for checkout.session.completed events
- Validate webhook signatures
- Update User.plan to 'ltd' on successful payment
- Send welcome email to LTD customers with onboarding instructions
- Trigger LTD-specific UI changes (remove upgrade CTAs, show feedback button)

### 10.3 Plan Enforcement

- Implement middleware checking User.plan on protected API routes
- Enforce limits: Free (5 leads max, 1 sequence, 7-day trial), LTD (500 leads/month, unlimited sequences, 50 emails/day)
- Show upgrade banner for free users on dashboard and key action points
- Block actions exceeding limits with clear upgrade messaging

## Phase 11: Feedback System & Public Roadmap

### 11.1 Feedback Submission (LTD Users Only)

- Create `/app/feedback` route with submission form (title, description, category dropdown)
- Build `/api/feedback` POST endpoint storing FeedbackRequest records
- Send email notification to owner on new submission
- Implement `/api/feedback` GET endpoint returning user's own feedback with status updates
- Add persistent "💡 Suggest Feature" button in navigation (LTD users only)

### 11.2 Public Roadmap

- Create `/roadmap` public page (no auth required) displaying all feedback requests
- Sort by votes_count DESC, filter by status (submitted/reviewed/planned/in_progress/shipped)
- Implement `/api/feedback/[id]/vote` endpoint (LTD users only, max 1 vote per request)
- Show status badges: Submitted (gray), Reviewed (blue), Planned (yellow), In Progress (purple), Shipped (green)
- Display submission date and vote count per request

## Phase 12: Testing & Quality Assurance

### 12.1 Unit Tests

- Write tests for pure functions: lead scoring algorithm, email template variable substitution, criteria matching
- Test utility functions: date formatting, token encryption/decryption, validation schemas
- Use Vitest as test runner

### 12.2 Integration Tests

- Create API integration tests: Auth (signup → session), Leads (discover → score → update), Sequences (create → enroll → generate drafts), Limits (free plan enforcement)
- Mock external APIs: Rentman, Gmail, Outlook, Lead Enrichment, OpenAI
- Test RLS policies: ensure user_id isolation works correctly
- Test Stripe webhook handling with test events

### 12.3 E2E Smoke Tests

- Implement Playwright tests for critical user flows:

1. Signup → Onboarding (skip Rentman, manual email upload) → Set criteria → Discover leads → Preview
2. Create sequence → Enroll leads → Generate drafts → Approve draft → Email queued
3. Upgrade flow: Click upgrade → Stripe checkout (test mode) → Webhook → Plan updated

- Test on Chrome and Safari (mobile + desktop viewports)

### 12.4 Acceptance Criteria Verification

- Time the onboarding flow: confirm new user reaches "wow moment" within 15 minutes
- Verify all free plan limits are enforced correctly
- Test Rentman OAuth with dev account (import customers, sync works)
- Confirm email style learning achieves >70% confidence with 10+ sample emails
- Verify approval queue workflow end-to-end (generate → approve → send)

## Phase 13: SEO Optimization & Performance

### 13.1 SEO Enhancements

- Implement Next.js Metadata API on all public routes (/, /roadmap)
- Add JSON-LD structured data for Organization, Product, SoftwareApplication schemas
- Create optimized meta titles and descriptions (keyword research: "AI lead generation", "Rentman integration", "approval-based email automation")
- Generate sitemap.xml dynamically including /roadmap entries
- Add canonical URLs, hreflang tags (if multi-language planned for v2)

### 13.2 Performance Optimization

- Optimize images: compress, convert to WebP, use Next.js Image with proper sizes
- Implement route-level code splitting (App Router does this by default, verify bundle sizes)
- Add loading.tsx files for instant loading states
- Enable Vercel Analytics and Core Web Vitals monitoring
- Lazy load non-critical components (modal dialogs, charts)
- Implement React Server Components where appropriate (fetch data server-side)

### 13.3 Accessibility & UX Polish

- Add ARIA labels to interactive elements
- Ensure keyboard navigation works throughout app
- Test color contrast ratios (WCAG AA compliance)
- Add focus indicators for keyboard users
- Implement error boundaries for graceful error handling
- Add tooltips for complex features (e.g., confidence scores, lead scoring)

## Phase 14: Documentation & DevOps

### 14.1 README & Documentation

- Write comprehensive README.md with:
- Quickstart guide (prerequisites, installation, env setup, running locally)
- Required environment variables table with instructions to obtain each
- Architecture diagram (user → Next.js → Supabase/Stripe/Resend → external APIs)
- How to run tests (unit, integration, e2e)
- Deployment instructions (Vercel)
- Create docs/architecture.md documenting v1 choices and v2+ extensibility
- Document API endpoints in docs/api.md (or use OpenAPI spec)

### 14.2 Scripts & Automation

- Create `scripts/verify-setup.ts` to check all services are configured correctly
- Build `scripts/seed-demo-data.ts` for seeding 3 sample customers, 5 leads, 1 sequence
- Add `scripts/stripe-seed.ts` for creating Stripe LTD product/price (dry-run mode)
- Create `scripts/generate-types.sh` for updating Supabase types
- Add npm scripts in package.json: dev, build, test, test:e2e, lint, format

### 14.3 CI/CD & Deployment

- Configure Vercel deployment (automatic previews on PR, production on main branch)
- Set up environment variables in Vercel dashboard (production + preview)
- Configure Supabase production project and apply migrations
- Set up Stripe live mode product and update env vars
- Configure custom domain DNS (quoteleads.ai)
- Enable Vercel Analytics and error tracking

## Phase 15: Final Polish & Launch Prep

### 15.1 UI/UX Final Pass

- Review all pages for consistent dark theme (#009de0 accents)
- Ensure custom icons match house style per brand guidelines
- Add micro-interactions: button hover states, smooth transitions, success animations
- Test responsive design on real devices (iPhone, Android, iPad, laptop)
- Verify empty states have compelling copy and clear CTAs
- Polish form validation messages (helpful, not technical)

### 15.2 Security Audit

- Review all API routes for proper authentication checks
- Verify RLS policies prevent cross-user data access
- Test OAuth token encryption in Supabase Vault
- Confirm email samples are auto-deleted after 90 days
- Check rate limiting is enforced (lead discovery, email sending, API endpoints)
- Review audit logging (EmailEvent, EmailDraft approval/rejection tracking)

### 15.3 Launch Checklist

- Create demo video showcasing onboarding flow and "wow moments"
- Write launch announcement blog post
- Prepare social media assets (screenshots, GIFs, testimonials)
- Set up monitoring: PostHog for product analytics, Vercel Analytics for web vitals
- Configure health check endpoint (`/api/health`)
- Test backup restoration from Supabase
- Prepare AppSumo/ProductHunt launch materials (if launching there)
- Set up support email and create initial FAQ based on anticipated questions

## Implementation Notes

**Key Files to Create:**

- `apps/web/app/layout.tsx` - Main layout with SEO metadata
- `apps/web/app/page.tsx` - Landing page
- `apps/web/app/(auth)/signin/page.tsx` - Auth pages
- `apps/web/app/(app)/layout.tsx` - Authenticated app layout
- `apps/web/app/(app)/app/page.tsx` - Dashboard
- `apps/web/app/(app)/app/approvals/page.tsx` - Approval queue (core feature!)
- `apps/web/app/(app)/app/leads/page.tsx` - Leads table
- `apps/web/app/(app)/app/sequences/page.tsx` - Sequences
- `apps/web/app/(app)/app/feedback/page.tsx` - Feedback submission
- `apps/web/app/(app)/settings/page.tsx` - Settings
- `apps/web/app/roadmap/page.tsx` - Public roadmap
- `apps/web/lib/supabase/` - Supabase client utilities
- `apps/web/lib/integrations/rentman.ts` - Rentman API client
- `apps/web/lib/integrations/gmail.ts` - Gmail API client
- `apps/web/lib/integrations/outlook.ts` - Outlook API client
- `apps/web/lib/ai/style-learning.ts` - Email style analysis
- `apps/web/lib/ai/lead-scoring.ts` - Lead scoring logic
- `apps/web/lib/ai/draft-generation.ts` - Email draft generation
- `supabase/migrations/[timestamp]_initial_schema.sql` - Database schema

**Critical Success Factors:**

1. **Approval Queue is the hero feature** - must be intuitive, fast, and visually appealing
2. **Email style learning "wow moment"** - show user AI writes in THEIR voice (not generic)
3. **Dark theme consistency** - every page, every component (#009de0 accents)
4. **15-minute activation time** - ruthlessly optimize onboarding flow
5. **SEO excellence** - landing page must rank for target keywords
6. **Security transparency** - users must trust OAuth permissions (clear messaging)

**Extensibility Considerations for V2+:**

- Approval queue component should accept generic `ApprovalItem` interface (works for emails today, quotes tomorrow)
- AI generation functions should be modular (style learning can apply to quotes, social posts, not just emails)
- Database schema allows for future entities (Quote, ContentItem, etc.) without major refactoring
- Keep "AI prepares, human approves" pattern consistent across all features

### To-dos

- [ ] Initialize Next.js 15 project, install dependencies, configure shadcn/ui with dark theme
- [ ] Create .env.local with all API credentials and environment variable validation
- [ ] Create Supabase migration with all tables, RLS policies, indexes, and storage bucket
- [ ] Implement Supabase Auth with Email/Password and Google OAuth, protected routes
- [ ] Build SEO-optimized marketing landing page with hero, features, pricing, and metadata
- [ ] Create main app layout with navigation sidebar, dark theme, and responsive design
- [ ] Build 4-step onboarding wizard with progress indicator and visual feedback
- [ ] Implement Rentman OAuth flow, customer sync, and connection status UI
- [ ] Build Gmail/Outlook OAuth and manual upload flows with AI style analysis
- [ ] Create lead discovery API with enrichment integration and automated cron job
- [ ] Implement OpenAI-powered lead scoring based on Rentman customer patterns
- [ ] Build leads table, detail pages, filters, and bulk actions
- [ ] Create email sequence builder with templates and step editor
- [ ] Build AI-powered email draft generation using learned user style
- [ ] Create approval queue UI with side-by-side preview and approve/reject actions
- [ ] Implement email queue processor with Resend API and daily limit enforcement
- [ ] Build Resend webhook handler for open/click/reply tracking and engagement timeline
- [ ] Create main dashboard with KPIs, quick actions, and onboarding checklist
- [ ] Build settings page with profile, connections, criteria, plan, and data export
- [ ] Implement Stripe checkout flow for LTD purchase with webhook fulfillment
- [ ] Add middleware for plan limits (Free vs LTD) with upgrade CTAs
- [ ] Build feedback submission form and public roadmap with voting
- [ ] Write unit, integration, and E2E tests; verify acceptance criteria
- [ ] Optimize SEO metadata, images, performance, and accessibility
- [ ] Write README, architecture docs, API documentation, and setup scripts
- [ ] Configure Vercel deployment, production environment, and monitoring
- [ ] UI/UX polish, security audit, and launch preparation