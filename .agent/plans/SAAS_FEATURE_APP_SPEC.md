# BUILD BRIEF — SaaS Feature/APP SPEC

---

## COMPETITIVE ANALYSIS & MARKET POSITIONING

### Direct Competitors (AI Lead Generation + Email Outreach):
1. **Apollo.io** - Lead database + enrichment + sequences ($49-99/mo) - BUT: No Rentman integration, no "approval before send" workflow
2. **Instantly.ai** - Cold email automation ($37/mo) - BUT: Fully automated (no human approval), generic templates
3. **Smartlead.ai** - AI email personalization ($39/mo) - BUT: No CRM integration for rental/event businesses
4. **Reply.io** - Multi-channel outreach ($60-100/mo) - BUT: Monthly SaaS pricing, no LTD
5. **Clay.com** - Lead enrichment + automation ($149/mo) - BUT: Complex for solo operators, expensive

### Adjacent Competitors (Sales Automation):
6. **Lavender.ai** - Email writing assistant ($29/mo) - BUT: Only writes emails, doesn't discover leads or integrate with Rentman
7. **Regie.ai** - AI sales content ($100+/mo) - BUT: Enterprise-focused, no small business fit
8. **Le adIQ** - Lead capture from LinkedIn ($75/mo) - BUT: LinkedIn-only, no multi-source discovery

### Key Market Gaps (YOUR OPPORTUNITY):
✅ **No competitor offers "AI Prepares, Human Approves" as core philosophy**
✅ **No Rentman integration** in any lead gen tool (rental/event businesses are underserved)
✅ **No LTD model** from major players (all are subscription-based)
✅ **No email style learning from user's actual sent emails** (they use generic templates)
✅ **No feedback-driven roadmap** for LTD customers

### Unique Positioning Statement:
**"The only AI lead generation system built for owner-operators who want automation WITHOUT losing control—integrates with your tools, learns YOUR style, never sends without approval, and costs ONCE not monthly."**

---

## PAIN POINT → SOLUTION MAPPING

### Problem 1: "I don't have time to find new leads manually"
**Pain**: Spending 5-10 hours/week searching LinkedIn, Google, industry directories for potential customers
**Solution**: 
- ✅ AI lead discovery finds 20+ qualified leads in 24 hours based on your existing customer patterns
- ✅ Rentman integration analyzes your 30 existing customers to understand your ideal client profile
- ✅ Automated daily discovery (background cron job) means leads appear without you searching

### Problem 2: "I'm not good at writing cold emails / My emails sound too generic"
**Pain**: Staring at blank email, unsure what to write. Generic templates get ignored. Response rates < 5%.
**Solution**:
- ✅ **Email Style Learning**: AI analyzes 10-20 of YOUR actual sent emails (via Gmail/Outlook OAuth OR manual upload)
- ✅ AI writes in YOUR voice (your tone, your structure, your sign-off style) - not generic ChatGPT templates
- ✅ Confidence score shown (85%+) so you know the AI "gets" your style
- ✅ You can edit any AI-generated email before sending (maintains your personal touch)

### Problem 3: "I'm afraid of automation sending wrong messages to customers"
**Pain**: Existing tools (Instantly.ai, Apollo) can auto-send hundreds of emails without approval. Risk of embarrassing mistakes, spamming, damaging reputation.
**Solution**:
- ✅ **"AI Prepares, Human Approves" Core Philosophy**: NOTHING sent without your explicit approval
- ✅ Approval queue dashboard shows pending emails → you review → click "Approve" or "Edit & Approve"
- ✅ Can reject drafts, AI learns from your edits over time
- ✅ Full control, zero risk of automated mistakes

### Problem 4: "I have 30 customers but concentrated revenue (losing 1-2 big clients would hurt)"
**Pain**: 70% of revenue from 3-5 clients. Need to diversify customer base but don't know where to find similar clients.
**Solution**:
- ✅ AI analyzes patterns in your existing Rentman customers (industry, size, location, projects)
- ✅ Scores new leads based on similarity to your BEST customers (those with highest revenue/repeat business)
- ✅ Prioritizes leads most likely to convert into long-term customers like your existing ones
- ✅ Monthly limit (500 leads) prevents overwhelming you with low-quality prospects

### Problem 5: "Monthly SaaS subscriptions add up ($50-200/month forever)"
**Pain**: Apollo ($99/mo), Instantly ($37/mo), Smartlead ($39/mo) = $175/month = €2,100/year. Expensive for small businesses.
**Solution**:
- ✅ **Lifetime Deal (LTD)**: Pay €297 ONCE, own it forever (17-month ROI vs competitors)
- ✅ No monthly fees eating into profits
- ✅ Early adopters get all future v2+ features (quotes, inbox automation, content generation) included
- ✅ Feedback portal means YOUR feature requests get prioritized

### Problem 6: "My industry (rental/events) is unique, generic tools don't fit"
**Pain**: Most lead gen tools built for SaaS/B2B sales. Don't integrate with Rentman. Don't understand project-based businesses.
**Solution**:
- ✅ **Rentman OAuth Integration** (unique differentiator, NO competitor has this)
- ✅ Syncs customers, projects, quotes bidirectionally
- ✅ V2 roadmap: AI prepares Rentman quotes from WhatsApp requests (learns your pricing structure)
- ✅ Built FOR rental/event businesses, not generic B2B sales

---

## 1) Problem & Outcome

- One-line problem: I (business owner) struggle with finding leads, responding to inquiries, and creating quotes—spending hours on repetitive tasks that AI could prepare for my approval instead.
- Why now: I have a few clients that provide me serious revenue. I feel like I might lose them shortly and that will have serious consequences for my finances and future. I need to scale my customer base AND automate my operations without losing the personal touch.
- Outcome to deliver: After shipping v1, a user can discover qualified leads automatically, and the system prepares personalized email outreach for approval (never sends without permission). Future versions will prepare quotes, email responses, and marketing content—all following the "AI prepares, human approves" pattern.

## 2) Target Users & JTBD

- Primary persona: Owners/account managers in various company types and industries that are in a growing phase, don't have time to find new clients and follow up, but does need to do it.
- Secondary persona(s): Sales managers in small-to-medium businesses (5-50 employees) who need to maintain a pipeline but lack dedicated SDR resources.
- Jobs To Be Done (top 3, verb + object + context):
  1. When I look at my finances and see most revenue from a few customers, I want to have more customers, so I are more future-proof
  2. When I spend hours searching for potential clients, I want automated lead discovery, so I can focus on closing deals instead of prospecting
  3. When leads go cold because I forgot to follow up, I want automated nurture sequences, so no opportunity slips through the cracks
- Non-goals (v1 explicitly won't solve): Multi-channel outreach (social, phone calls), advanced CRM features (deal pipeline, forecasting), team collaboration/assignment workflows.

## 3) Value Hypothesis & Differentiators

- Core value promise: This SaaS helps business owners achieve 10+ qualified leads per month AND saves 10+ hours/week by having AI prepare (not auto-send) outreach, quotes, and responses for one-click approval.
- Key differentiators vs status quo: 
  - **AI Prepares, You Approve**: Never sends anything without permission—keeps your personal touch while saving time
  - **Speed**: Get first leads within 24h vs weeks of manual research
  - **Automation**: Set criteria once, system runs continuously vs daily manual search
  - **Rentman Deep Integration**: Syncs customers, learns from your past quotes, prepares new quotes in Rentman format (v2+)
  - **Price**: LTD (Lifetime Deal) for early adopters vs monthly SaaS subscriptions, includes feedback channel to shape product
- Must-win moments (3 "wow" moments in first 15 minutes):
  - **Moment 1 (Integration Magic)**: Import existing 30 customers from Rentman with 1-click → "Analyzing your customer patterns..." progress bar → "We found your sweet spot: event companies, 50-200 employees, within 100km"
  - **Moment 2 (It Writes Like Me!)**: Connect Gmail → "Reading your sent emails..." → 30 seconds later → "✓ Style learned (87% confidence)" → Preview AI-generated email → "Whoa, that sounds like ME, not a robot!"
  - **Moment 3 (Control + Results)**: See 23 discovered leads with scores → Click "Generate Emails for Top 10" → Approval queue shows 10 drafts → Review first one → "This is perfect!" → Click Approve → "Scheduled to send tomorrow 9am" → Dashboard shows: "10 emails pending your approval, 0 sent without permission"

## 4) V1 Scope (Small-But-Complete)

- Include:
  - **Lead discovery** based on industry, location, company size criteria
  - **Rentman OAuth integration** to import existing customers and sync contacts (unique differentiator)
  - **Gmail/Outlook OAuth integration** to learn user's email writing style from sent emails (secure, read-only access)
  - **Email style learning**: AI analyzes 10-20 of user's recent sent emails to learn tone, structure, sign-off patterns
  - **Fallback: Manual email upload** (for users who can't connect email due to company policy) - upload 3-5 PDFs/text files
  - **AI-powered lead scoring** based on user's existing customer patterns
  - **Email sequence builder** with 3 templates (cold outreach, follow-up, nurture) - but customized in user's learned style
  - **Approval queue**: All emails prepared by AI must be reviewed/approved before sending (never auto-send)
  - **Email tracking**: open, click, reply detection with webhooks
  - **Dashboard** showing: active leads, pending approvals, response rate, next actions
  - **LTD payment checkout** (one-time payment, lifetime access)
  - **Feedback submission system** (LTD users can suggest features, vote on roadmap)
- Exclude (explicitly later): LinkedIn/social outreach, phone enrichment, advanced segmentation, team seats, custom email domains/warmup, A/B testing, Zapier/Make integrations, quote generation in Rentman, email inbox monitoring, AI content generation (video/UGC/social), WhatsApp integration, SEO portal, Meta Ads simulation.
- Acceptance: A new user can connect Rentman, define criteria, receive 10+ leads, and queue first email sequence for review/approval within 15 minutes from signup with under 10 clicks.

### V1.5 - V3 Roadmap (Prioritized Backlog)

**Phase V1.5 (Quick Wins, 2-4 weeks post-v1):**
- **Enhanced Email Style Controls**: Manual adjustment sliders for tone (formal/casual), length (brief/detailed), emoji usage
- **Lead Enrichment**: Add phone numbers, company revenue, employee count to discovered leads (via enrichment API upgrade)
- **Email Template Library**: Community-contributed templates (user-submitted, curated) for different industries

**Phase V2 (Core Expansion, 2-3 months):**
- **Rentman Quote Generator**: 
  - Receive customer request via WhatsApp (or manual input)
  - AI analyzes past quotes/projects in Rentman (learns your pricing, item selection, formatting)
  - Generates draft quote in Rentman (not confirmed yet)
  - Prepares message with quote attached for your approval
  - One-click approve → sends to customer + confirms in Rentman
- **Inbox Response Preparer**:
  - Connect email inbox (Gmail/Outlook)
  - AI monitors incoming customer emails
  - Prepares draft responses based on your style (learned from past emails)
  - Notifies you: "3 responses ready for review"
  - You approve/edit → AI sends
- **Social Media Feed Automation**:
  - Based on completed Rentman projects, AI generates social posts (before/after, testimonials)
  - Queues posts for approval → schedule to Instagram/Facebook/LinkedIn

**Phase V3 (Advanced AI Agents, 4-6 months):**
- **Simulated A/B Testing (Meta Ads)**:
  - Define your ideal customer profile
  - AI generates 5+ ad variations (copy + image concepts)
  - Simulates performance using ML models (no real ad spend)
  - Shows predicted winners → you launch only the best
- **Simulated A/B Testing (Email Flows)**:
  - AI generates 3-5 sequence variations
  - Simulates open/click/reply rates based on industry benchmarks + your past data
  - Shows predicted best performer → you deploy only that one
- **UGC Content Generator**:
  - AI generates scripts for user-generated-content style videos
  - Integrates with AI video tools (e.g., Synthesia, HeyGen) to create talking-head videos
  - You review → approve → publish
- **AI Video Ad Generator**:
  - Input: product/service description + brand assets
  - Output: 15-30 sec video ad (AI-generated visuals + voiceover)
  - You review → approve → export for Meta/YouTube ads

**Phase V4 (Enterprise/Scale, 6-12 months):**
- **SEO Content Portal**: AI writes blog posts, landing pages optimized for your target keywords
- **Team Collaboration**: Multi-seat support, assign leads, approval workflows with roles
- **Advanced CRM**: Deal pipeline, forecasting, reporting dashboard
- **n8n Integration**: Connect to 1000+ apps via n8n workflows (Zapier alternative)
- **Custom AI Sales Funnel Builder**: Drag-drop funnel designer with AI-suggested paths

**Guiding Principles for All Phases:**
- ✅ AI prepares, human approves (never auto-send to customers without permission)
- ✅ Learn from user's past behavior (quotes, emails, content) to match their style
- ✅ Rentman remains the source of truth for rental/event businesses
- ✅ LTD users get early access + vote on priority

## 5) User Flows (Happy Path First)

- Signup → First Value:
  - Step 1: Email/password signup OR Google OAuth (streamlined, no email verification needed for OAuth)
  - Step 2: Onboarding wizard Step 1 - "Connect Rentman" button → OAuth flow → imports customers (30 customers imported badge appears)
  - Step 3: Onboarding wizard Step 2 - "Teach AI Your Writing Style":
    - Option A: "Connect Gmail/Outlook" (recommended) → OAuth flow → fetches last 10-20 sent emails (read-only) → AI analyzes in background
    - Option B: "Upload Emails Manually" → drag-drop 3-5 .eml/.txt/.pdf files → AI analyzes
    - Progress bar: "Learning your style... analyzing tone, structure, closings" (takes 10-30 seconds)
    - Result: "✓ Style learned (85% confidence). We'll write like you do!"
  - Step 4: Set lead criteria (industry dropdown, location radius, company size range) - prepopulated with smart defaults from imported Rentman customers
  - Step 5: System shows 20+ discovered leads with match scores + "Preview AI-Written Email" CTA (wow moment)
  - Step 6: User clicks lead → sees AI-written email in THEIR style → "Looks good!" → Approve → Added to send queue
- Returning user loop:
  - Step 1: Land on dashboard showing: new leads (badge), active sequences, response rate card
  - Step 2: Click lead → see details, engagement history, "Add to Sequence" or "Mark as Customer"
  - Step 3: When lead replies, notification appears → user can respond manually or mark as qualified
- Error & recovery:
  - Rentman connection fails → "Reconnect Rentman" button with helper text: "Check API permissions in Rentman settings"
  - No leads found → "Broaden your criteria" suggestion with 1-click preset adjustments
  - Email bounce → Lead marked "invalid email" with option to "Find updated contact info" (future feature teaser)

## 6) Domain Model (Entities & Relationships)

- Entities:
  - User: id, email, name, plan (ltd/free/canceled), created_at, rentman_token (encrypted), rentman_refresh_token (encrypted), rentman_account_id, gmail_token (encrypted), outlook_token (encrypted), email_provider (gmail/outlook/manual), email_style_learned (boolean), email_style_confidence (0-100)
  - Lead: id, user_id, company_name, contact_name, email, phone, industry, location, company_size, score (0-100), source (rentman/discovery), status (new/contacted/replied/qualified/lost), created_at, last_contacted_at
  - EmailSequence: id, user_id, name, template_type (cold/followup/nurture), steps (jsonb array), active (boolean), created_at
  - EmailDraft: id, user_id, lead_id, sequence_id, step_number, subject, body, ai_generated (boolean), status (pending/approved/rejected/sent), created_at, approved_at, edited_by_user (boolean)
  - EmailEvent: id, lead_id, sequence_id, step_number, type (sent/opened/clicked/replied/bounced), timestamp, metadata (jsonb)
  - LeadCriteria: id, user_id, industries (text[]), location_center (geography), location_radius_km (int), company_size_min, company_size_max, created_at
  - RentmanCustomer: id, user_id, rentman_id, name, email, imported_at, last_synced_at (for pattern analysis)
  - EmailStyleSample: id, user_id, source (gmail/outlook/manual_upload), content (text), analyzed (boolean), created_at (stores user's sent emails for style learning)
  - FeedbackRequest: id, user_id, title, description, category (feature_request/bug/improvement), status (submitted/reviewed/planned/in_progress/shipped), votes_count, created_at, updated_at
- Relationships:
  - User 1..* Lead
  - User 1..* EmailSequence
  - User 1..* EmailDraft
  - User 1..* EmailStyleSample
  - User 1..1 LeadCriteria (current active criteria)
  - User 1..* RentmanCustomer
  - User 1..* FeedbackRequest
  - Lead 1..* EmailDraft
  - Lead 1..* EmailEvent
  - EmailSequence 1..* EmailDraft
  - EmailSequence 1..* EmailEvent
  - EmailDraft 1..1 EmailEvent (when status=sent)
- Derived fields / indexes needed for performance: 
  - Index on Lead(user_id, status, created_at) for dashboard queries
  - Index on EmailDraft(user_id, status, created_at) for approval queue queries
  - Index on EmailEvent(lead_id, timestamp DESC) for engagement history
  - GiST index on LeadCriteria.location_center for geospatial queries
  - Index on FeedbackRequest(status, votes_count DESC) for public roadmap sorting
  - Index on EmailStyleSample(user_id, analyzed) for style learning queries
- Data retention & lifecycle rules (delete, archive): 
  - EmailEvents older than 1 year archived to cold storage
  - Lost leads (status=lost) auto-archived after 90 days
  - User delete → cascade delete all owned entities within 30 days (GDPR compliance)
- Future entities (v2+ roadmap, not in v1):
  - **Quote**: id, user_id, lead_id, rentman_project_id, items (jsonb), total_price, status (draft/approved/sent), ai_generated (boolean), user_approved_at
  - **EmailDraft**: id, user_id, lead_id (nullable), subject, body, ai_confidence_score, status (pending_review/approved/rejected/sent), learned_from_email_ids (for style tracking)
  - **ContentItem**: id, user_id, type (social_post/blog_post/video_script/ad_copy), platform (instagram/facebook/linkedin/meta_ads), content (jsonb), status (draft/approved/published), based_on_rentman_project_id
  - **ABTestSimulation**: id, user_id, type (email/meta_ad), variations (jsonb array), predicted_winner_id, confidence_score, created_at
  - **UserStyle**: id, user_id, style_type (email/quote/social), learned_patterns (jsonb), example_ids (array), confidence_score, last_trained_at (for learning user's writing style)

## 7) Interfaces (Pages, API, Events, CLI if any)

- Pages (route → purpose):
  - / → marketing landing page with LTD offer, demo video, testimonials, competitive comparison table
  - /auth/signin → email/password or Google OAuth
  - /onboarding → wizard: connect Rentman → connect email (Gmail/Outlook) OR upload samples → AI learns style → set criteria → preview leads
  - /app → dashboard: new leads count, **PENDING APPROVALS BADGE** (critical!), active sequences, response rate KPIs, quick actions
  - /app/approvals → **APPROVAL QUEUE**: list of AI-generated EmailDrafts awaiting review, side-by-side preview (lead info | email draft), approve/reject/edit actions
  - /app/leads → table view of all leads with filters (status, score, date), click row → detail modal
  - /app/leads/[id] → lead detail: contact info, engagement timeline, notes, actions (add to sequence, mark status)
  - /app/sequences → list of email sequences, create/edit templates, view performance stats
  - /app/sequences/[id] → sequence builder: add/remove steps, edit email copy, set delays
  - /app/feedback → submit new feature request, view your past requests, see status updates (LTD users only)
  - /roadmap → public page showing all feedback requests, sorted by votes, filterable by status (planned/in-progress/shipped)
  - /settings → profile (name, email), Rentman connection status (reconnect button), Gmail/Outlook connection status, email style confidence score, criteria editor, LTD purchase status
  - /checkout → Stripe checkout for LTD (one-time payment)
- API (method path → input → output → notes):
  - POST /api/leads/discover → {criteria} → {leads[]} → auth: user, rate limit: 10/hour, triggers background job
  - GET /api/leads → query params (status, limit, offset) → {leads[], total} → auth: user, cache: 30s
  - PATCH /api/leads/[id] → {status?, notes?} → {lead} → auth: user owns lead
  - POST /api/sequences → {name, template_type, steps[]} → {sequence} → auth: user
  - POST /api/sequences/[id]/enroll → {lead_ids[]} → {job_id} → auth: user, queues emails
  - GET /api/rentman/customers → - → {customers[]} → auth: valid rentman_token, cache: 1h
  - POST /api/rentman/connect → {code} → {token, refresh} → OAuth callback, stores encrypted tokens
  - POST /api/email/connect-gmail → {code} → {status, token} → OAuth callback, stores encrypted Gmail token (read-only scope)
  - POST /api/email/connect-outlook → {code} → {status, token} → OAuth callback, stores encrypted Outlook token
  - POST /api/email/upload-samples → {files[]} → {samples_count, status} → manual email upload, max 5 files
  - POST /api/email/analyze-style → - → {confidence, tone, patterns} → triggers AI style learning from EmailStyleSample records
  - GET /api/email/style-status → - → {learned, confidence, sample_count} → checks if user's style has been learned
  - POST /api/drafts/generate → {lead_ids[], sequence_id} → {draft_ids[]} → generates EmailDraft records for approval
  - GET /api/drafts → query params (status, limit) → {drafts[], total} → pending approval queue
  - PATCH /api/drafts/[id] → {status: approved/rejected, edited_body?} → {draft} → user approves/rejects/edits draft
  - POST /api/drafts/[id]/send → - → {email_event} → sends approved draft, creates EmailEvent
  - POST /api/feedback → {title, description, category} → {feedback_request} → auth: user.plan === 'ltd', emails owner
  - GET /api/feedback → - → {feedback_requests[]} → auth: user, returns user's own requests
  - GET /api/feedback/public → query params (status, sort) → {feedback_requests[]} → public, for /roadmap page
  - POST /api/feedback/[id]/vote → - → {updated_votes_count} → auth: user.plan === 'ltd', max 1 vote per request
  - POST /api/webhooks/rentman → {event_type, payload} → 200 OK → validates webhook signature
  - POST /api/webhooks/stripe → {event} → 200 OK → validates webhook signature, updates user.plan
  - POST /api/webhooks/resend → {event_type, payload} → 200 OK → processes email opens/clicks/replies/bounces
- Webhooks/events (if applicable):
  - event: email.replied → payload {lead_id, from, body} → consumer: internal (update Lead.status, create EmailEvent) → retry: 3x exponential backoff
  - event: rentman.customer.updated → payload {rentman_id, data} → consumer: internal (sync RentmanCustomer) → retry: 3x exponential backoff
  - event: stripe.checkout.completed → payload {session_id, customer_id} → consumer: internal (update User.plan to 'ltd') → retry: 5x exponential backoff
- Future API endpoints (v2+ roadmap, not in v1):
  - POST /api/quotes/generate → {lead_id, request_description} → {quote_draft} → analyzes past Rentman quotes, generates new draft
  - PATCH /api/quotes/[id]/approve → - → {quote, sent_status} → user approves, system sends to customer + creates in Rentman
  - POST /api/inbox/connect → {email_provider, credentials} → {connection_status} → connects Gmail/Outlook for monitoring
  - GET /api/inbox/drafts → - → {email_drafts[]} → pending AI-prepared email responses
  - POST /api/content/generate → {type, source_project_id} → {content_items[]} → generates social/video/ad content
  - POST /api/ab-test/simulate → {type, variations[]} → {predictions[]} → simulates A/B test without real spend
  - POST /api/style/learn → {style_type, example_ids[]} → {user_style} → analyzes user's past content to learn writing style

## 8) Tech Choices (Keep Owner-Operable, Low-Overhead)

- Frontend: Next.js 15 App Router with React Server Components, TailwindCSS, shadcn/ui components, custom icons per brand guidelines [[memory:7409278]]
- Backend: Next.js API routes (serverless functions)
- DB: Supabase Postgres with Row Level Security: Yes, policies enforce user_id isolation on all entities (Lead, EmailSequence, EmailDraft, RentmanCustomer, etc.)
- Auth: Supabase Auth with Email/Password and Google OAuth provider
- **Email Integrations (NEW - CORE DIFFERENTIATOR)**:
  - **Gmail API (OAuth 2.0)**: Read-only scope (gmail.readonly) to fetch sent emails for style learning, OAuth consent screen emphasizes "We ONLY read your sent emails to learn your writing style, NEVER access inbox or send on your behalf"
  - **Microsoft Graph API (Outlook)**: Mail.Read scope for same purpose
  - **Fallback**: File upload (accepts .eml, .txt, .pdf) for users unable to connect email
- Files/object storage: Supabase Storage for uploaded email samples (.eml/.txt/.pdf files), encrypted at rest
- Payments: Stripe Checkout with one-time payment product for LTD ("Lifetime Access - €297"), webhook for fulfillment
- Emails: Resend for transactional (sequences, notifications), includes webhook for tracking opens/clicks/replies
- **Rentman API**: OAuth integration for customer/project sync, API documentation at rentman.io/docs
- Lead Discovery API: Third-party enrichment API (e.g., Apollo.io, Hunter.io, or similar) - configurable, rate-limited
- AI/ML: 
  - OpenAI GPT-4 API for lead scoring (analyzes RentmanCustomer patterns vs new leads)
  - OpenAI GPT-4 API for email style learning and generation (fine-tuned prompts with user's writing samples)
- Analytics/telemetry: PostHog (self-hosted or cloud free tier) for product analytics + Vercel Analytics for web vitals
- Background jobs: Vercel Cron (daily lead discovery, weekly Rentman sync, nightly email style re-analysis), Upstash QStash for email queue processing
- Infra: Vercel (hobby/pro), single region: EU (eu-west-1) for GDPR compliance
- Secrets/config: .env.local (dev), Vercel Environment Variables (prod), Supabase Vault for encrypted tokens (Gmail/Outlook/Rentman OAuth tokens)
- Future integrations (v2+):
  - **WhatsApp Business API**: For receiving quote requests, sending approved quotes
  - **Gmail/Outlook API**: Inbox monitoring, draft response generation
  - **n8n Cloud/Self-hosted**: Workflow automation for custom integrations
  - **AI Video APIs**: Synthesia, HeyGen, D-ID for video content generation
  - **Social Media APIs**: Instagram Graph, Facebook Pages, LinkedIn for post scheduling
  - **Feedback Board**: Canny.io or custom-built public roadmap

## 9) Security, Privacy, Compliance (Practical v1)

- AuthN/AuthZ: Supabase session + RLS policies – all data isolated by user_id, no org concept in v1 (single-seat only)
- PII handling: Minimize collection; PII fields = User.email, Lead.contact_name, Lead.email, Lead.phone. Rentman/Gmail/Outlook tokens encrypted at rest with Supabase Vault.
- **Email OAuth Security (CRITICAL - addresses user fear of automation)**:
  - **Gmail API**: ONLY requests `gmail.readonly` scope (read-only, can't send or delete)
  - **Outlook API**: ONLY requests `Mail.Read` scope (read-only)
  - **Explicit consent screen**: "QuoteLeads will ONLY read your SENT emails to learn your writing style. We NEVER access your inbox, drafts, or send emails on your behalf."
  - **Revocation**: Users can disconnect Gmail/Outlook anytime in /settings, tokens immediately deleted
  - **Purpose limitation**: Email content used ONLY for style learning, never stored long-term (deleted after analysis), never shared with third parties
  - **Email samples retention**: Stored encrypted in Supabase Storage, auto-deleted 90 days after upload OR when user disconnects email
- Data export/delete (user rights): Self-service in /settings: "Export All Data" → JSON download (includes EmailStyleSamples), "Delete Account" → soft delete with 30-day grace period, all OAuth tokens revoked immediately
- Rate limits: 
  - Lead discovery: 10/hour per user (Supabase function check)
  - Email sending: 50/day per user (LTD plan), enforced in queue processor
  - Email style analysis: 1/day per user (prevents abuse of Gmail/Outlook API)
  - API endpoints: 100 req/min per user (Vercel middleware)
- Audit log (minimal): EmailEvent table captures all email actions (sent/opened/etc.) with timestamp, EmailDraft table logs all approvals/rejections/edits, Lead status changes logged in metadata jsonb field

## 10) Pricing & Limits (Enforced in Code)

- Plans:
  - **Free (Trial)**: 5 leads total, 1 email sequence (max 3 steps), no Rentman integration, "Powered by [AppName]" watermark in emails, 7-day time limit
  - **LTD - Lifetime Deal (€297 one-time)**: 500 leads/month discovery, unlimited email sequences, full Rentman integration, 50 emails/day sending, AI lead scoring, no watermark, lifetime access (grandfathered)
  - **Future recurring (post-LTD phase)**: Pro €49/mo with same limits as LTD for comparison
- Enforcement points:
  - On POST /api/leads/discover: check User.plan === 'ltd' OR (User.plan === 'free' AND Lead.count < 5 AND User.created_at > now() - 7 days)
  - On POST /api/sequences/[id]/enroll: count today's EmailEvents WHERE type='sent' < daily limit
  - On /app dashboard: show upgrade CTA banner if plan === 'free'
- Billing states:
  - free (trial) → ltd (after Stripe checkout success, permanent)
  - canceled (if user requests refund within 14 days) → downgrade to free, retain data

## 11) Seed Data & Onboarding Content

- Demo data (optional, user can skip): 3 sample RentmanCustomers + 5 sample Leads (fictional event rental companies) + 1 pre-built EmailSequence template
- Guided checklist on dashboard (dismissible, progress tracked):
  1. ✅ Connect Rentman → imports your customers (or skip to manually add criteria)
  2. ✅ Set lead criteria → AI suggests based on your customer patterns
  3. ✅ Discover first leads → system finds 10-20 matches
  4. ✅ Create email sequence → pick template and customize
  5. ✅ Send first campaign → select leads and launch
- LTD User Onboarding (special):
  - After LTD purchase, show welcome modal: "You're a founding member! Your feedback shapes this product. Click 'Feedback' anytime to suggest features or report issues."
  - Add persistent "💡 Suggest Feature" button in navigation (only for LTD users)
  - Monthly email: "Here's what we shipped based on YOUR feedback" (keeps LTD users engaged)
- Empty states copy:
  - No leads yet: "Your perfect customers are out there. Set your criteria to start discovering them automatically." → [Set Criteria] button
  - No sequences: "Email sequences nurture leads on autopilot. Start with a proven template." → [Browse Templates] button
  - No Rentman connection: "Import your existing customers to help our AI find similar leads faster." → [Connect Rentman] button

## 12) Observability & Quality

- Health endpoints: GET /api/health returns {status: "ok", db: true, email: true, timestamp} (200) or 503 if any check fails
- Logs: Vercel logs capture request_id, user_id, route, method, status_code, latency_ms, error_stack (if 5xx). Use structured JSON format for easy parsing.
- Metrics (tracked in PostHog):
  - Daily signups (new users)
  - Activation rate (% users who discover >5 leads within 24h)
  - Weekly Active Users (logged in + performed action)
  - Retention D7/D30 (cohort analysis)
  - Conversion rate (free → LTD purchase)
  - Email engagement (avg open rate, reply rate per user)
- Error budgets: 
  - API availability > 99.5% (measured monthly)
  - Email delivery success > 98%
  - Lead discovery latency < 10s p95
- Feedback channel: Floating "Feedback" button in app (bottom-right) → opens modal → POST /api/feedback → emails owner + logs to PostHog event

## 13) Tests & Verification (Right-Sized)

- Unit: pure functions for lead scoring algorithm, email template variable substitution, criteria matching logic
- Integration: API happy path tests (Vitest + Supertest):
  - Auth: signup → session creation
  - Leads: POST /api/leads/discover with mock enrichment API → returns leads
  - Sequences: create sequence → enroll leads → verify jobs queued
  - Rentman: mock OAuth flow → token storage → customer import
  - Limits: attempt 6th lead on free plan → 402 Payment Required
- E2E smoke (Playwright): 
  1. Sign up with email/password → land on onboarding
  2. Skip Rentman → set criteria manually → discover leads (mocked API)
  3. Create sequence → enroll 3 leads → verify dashboard shows "3 active"
  4. Click upgrade → Stripe test checkout → webhook fires → plan becomes 'ltd'
- Acceptance checklist (must pass for v1):
  - New user can discover 10+ leads and send first email within 15 minutes (tested with timer)
  - Free plan limits enforced: 5 leads max, 7-day trial, upgrade prompt shown clearly
  - LTD purchase in test mode succeeds; user gets immediate access to all features
  - Rentman OAuth completes successfully (test with dev account)

## 14) Rollout Plan

- Dev: local .env.local with Supabase local instance (npx supabase start), Stripe test mode, mock lead API responses
- Staging: Vercel preview deployment, password protected via middleware, uses Supabase staging project, Stripe test mode
- Prod: Custom domain (TBD in section 18), Vercel production, Supabase production project, Stripe live mode (LTD product live), demo data off by default
- Migration story: 
  - Supabase migrations in /supabase/migrations/*.sql (timestamped)
  - Applied via `supabase db push` (dev) and automatic on deploy (prod via Supabase CLI in CI)
  - Idempotent: use CREATE IF NOT EXISTS, ALTER IF EXISTS patterns
- Backups: 
  - Supabase automatic daily backups (retained 7 days on free tier, 30 days on pro)
  - Critical pre-deploy backup: manual snapshot before schema changes

## 15) Risks & Mitigations

- Risk: Third-party lead API rate limits/costs → Mitigation: cache discovered leads for 7 days, batch requests, set hard 500 leads/month cap per user, budget alert at €50/month API spend
- Risk: Email deliverability (spam filters) → Mitigation: use reputable ESP (Resend), enforce SPF/DKIM setup in onboarding, limit daily sends to 50, include unsubscribe link, monitor bounce rates
- Risk: **Users fear giving email access ("Will it read my inbox? Send spam?")** → Mitigation: 
  - Ultra-clear consent screen: "ONLY reads SENT emails for style learning, NEVER inbox/drafts"
  - Read-only OAuth scopes only (gmail.readonly, Mail.Read)
  - Fallback manual upload option for cautious users
  - Show what emails were accessed (transparent logs in /settings)
  - Highlight in marketing: "We CAN'T send on your behalf—you must approve every email"
- Risk: Gmail/Outlook OAuth app review delays → Mitigation: submit OAuth app for review EARLY (can take 2-4 weeks), use test accounts in dev, manual upload works as fallback for early LTD users
- Risk: Email style learning produces poor results (doesn't capture user's tone) → Mitigation: show confidence score (reject < 70%), allow manual adjustment sliders (v1.5), learn from user edits to drafts, minimum 10 emails required (guide users to upload more if < 70% confidence)
- Risk: Feature creep beyond v1 scope → Mitigation: **CRITICAL** - freeze scope at section 4, defer ALL v2+ requests to backlog (see roadmap), commit to 6-week v1 launch timeline, use LTD user feedback to prioritize v2
- Risk: Churn during onboarding (user doesn't see value) → Mitigation: demo data option, guided wizard with progress bar, first leads shown within 30 seconds of criteria set, "style learned" moment is visceral (user sees AI write in THEIR voice)
- Risk: Rentman API changes breaking integration → Mitigation: version pin Rentman API (v1), error handling with clear user messaging, weekly health check cron job, maintain close communication with Rentman support
- Risk: LTD buyers overwhelming support → Mitigation: comprehensive README, video walkthrough, FAQ page, realistic expectations ("10+ leads/month" not "100s"), in-app tooltips, community forum/Discord for peer support
- Risk: Low LTD conversion rate → Mitigation: 7-day free trial to prove value first, social proof (testimonials), money-back guarantee (14 days), launch on AppSumo/ProductHunt for distribution, emphasize LTD scarcity ("First 100 customers only")
- Risk: Building too many features, spreading thin → Mitigation: LTD feedback portal shows demand, only build v2+ features with 10+ votes, focus on "AI prepares, human approves" pattern for all features
- Risk: AI-generated email quality is poor → Mitigation: start with high-confidence predictions only (>70%), show confidence score to user, allow editing before approval, learn from user corrections over time, A/B test prompts internally
- Risk: Complexity overwhelms solo owner-operator → Mitigation: keep v1 simple (lead discovery + style learning + approval queue), add features incrementally based on revenue/demand, document everything, consider hiring VA for support in v2+

## 16) Deliverables (Artifacts the Agent Must Produce)

- App code under apps/web (Next.js 15 app router structure)
- API routes under apps/web/app/api/
- Database schema + migrations under supabase/migrations/
- Supabase RLS policies inline in migrations + documented in docs/security.md
- Stripe LTD product seed script under scripts/stripe-seed.ts (with dry-run flag, outputs product/price IDs)
- Rentman OAuth integration under lib/integrations/rentman.ts
- E2E test suite under e2e/user-flow.spec.ts (Playwright)
- Integration tests under __tests__/api/*.test.ts (Vitest)
- README.md quickstart with:
  - Prerequisites (Node 20+, pnpm, Supabase CLI)
  - How to run locally (clone, install, env setup, supabase start, dev server)
  - How to run tests (unit, integration, e2e)
  - Required env vars table with instructions to obtain (Supabase URL/anon key, Stripe keys, Resend API key, Rentman OAuth credentials, lead API key)
  - Architecture diagram (simple: user → Next.js → Supabase/Stripe/Resend → external APIs)
- Sample dataset in examples/demo-data.sql (3 customers, 5 leads, 1 sequence) for quick local testing
- Architecture decision log in docs/architecture.md documenting v1 choices and v2+ extensibility considerations

## 17) Execution Instructions to Agent (DO THESE)

- **V1 FOCUS**: Build ONLY what's in Section 4 "Include" list. Do NOT implement any v2+ roadmap features yet.
- Read this BUILD BRIEF thoroughly; fill any unnamed gaps with simplest sensible defaults consistent with owner-operable maintenance.
- Generate code, migrations, and minimal tests to satisfy Acceptance in section 13.
- Prefer additive commits; keep running app and tests green at each step.
- Where a decision is ambiguous, choose the path that reduces owner maintenance and cost, then record the decision inline in the code as a short comment starting with DECISION:
- **Extensibility**: While building v1, use patterns that won't require major refactoring for v2+ (e.g., generic "approval queue" component that can handle emails today, quotes tomorrow).
- **Feedback Infrastructure**: Include the feedback submission feature in v1 (it's critical for LTD user engagement and v2 prioritization).
- Document architectural decisions in docs/architecture.md, noting where v2+ features will plug in.
- Produce short PR-style summary in CHANGELOG.md summarizing v1.

---

## 17.5) AUTOMATED SETUP INSTRUCTIONS (Run These First)

### Prerequisites Check
Before starting, verify these CLIs are installed:
```bash
node --version  # Should be 20+
pnpm --version  # Install with: npm install -g pnpm
supabase --version  # Install: brew install supabase/tap/supabase (Mac) or npm install -g supabase
stripe --version  # Install: brew install stripe/stripe-cli/stripe (Mac) or download from stripe.com/cli
vercel --version  # Install: npm install -g vercel
```

### Step 1: Initialize Project Structure
```bash
# Create Next.js 15 app with TypeScript
pnpm create next-app@latest apps/web --typescript --tailwind --app --src-dir --import-alias "@/*"
cd apps/web

# Install dependencies
pnpm add @supabase/supabase-js @supabase/auth-helpers-nextjs
pnpm add stripe @stripe/stripe-js
pnpm add resend
pnpm add openai
pnpm add zod react-hook-form @hookform/resolvers
pnpm add date-fns
pnpm add -D @types/node typescript

# Install shadcn/ui
pnpm dlx shadcn-ui@latest init
# Select: Dark theme, #009de0 as primary color

# Install commonly needed components
pnpm dlx shadcn-ui@latest add button input form table badge card dialog dropdown-menu select textarea
```

### Step 2: Supabase Setup (Fully Automated)
```bash
# Initialize Supabase in project
supabase init

# Link to Supabase project (user will provide project ref)
# Prompt user: "Enter your Supabase project reference (from dashboard URL: https://supabase.com/dashboard/project/YOUR_REF):"
supabase link --project-ref [USER_PROVIDED_REF]

# Generate types from remote database
supabase gen types typescript --linked > apps/web/types/supabase.ts

# Create .env.local with Supabase credentials
cat > apps/web/.env.local << 'EOF'
# Supabase
NEXT_PUBLIC_SUPABASE_URL=[GET_FROM_DASHBOARD]
NEXT_PUBLIC_SUPABASE_ANON_KEY=[GET_FROM_DASHBOARD]
SUPABASE_SERVICE_ROLE_KEY=[GET_FROM_DASHBOARD]

# Stripe (will be filled in step 3)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_LTD_PRICE_ID=

# Resend (user provides)
RESEND_API_KEY=[USER_PROVIDED]

# OpenAI (user provides)
OPENAI_API_KEY=[USER_PROVIDED]

# Lead Enrichment API (user provides - e.g., Apollo, Hunter)
LEAD_ENRICHMENT_API_KEY=[USER_PROVIDED]
LEAD_ENRICHMENT_API_URL=https://api.apollo.io/v1

# Gmail OAuth (user creates in Google Cloud Console)
GOOGLE_CLIENT_ID=[USER_PROVIDED]
GOOGLE_CLIENT_SECRET=[USER_PROVIDED]

# Outlook OAuth (user creates in Azure Portal)
MICROSOFT_CLIENT_ID=[USER_PROVIDED]
MICROSOFT_CLIENT_SECRET=[USER_PROVIDED]

# Rentman OAuth (user provides from Rentman)
RENTMAN_CLIENT_ID=[USER_PROVIDED]
RENTMAN_CLIENT_SECRET=[USER_PROVIDED]
RENTMAN_API_URL=https://api.rentman.io

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF

# Prompt user to fill in the values marked [USER_PROVIDED] and [GET_FROM_DASHBOARD]
echo "📝 Please fill in the environment variables in apps/web/.env.local"
echo "Get Supabase credentials from: https://supabase.com/dashboard/project/[YOUR_REF]/settings/api"
```

### Step 3: Database Schema Setup
```bash
# Create initial migration
supabase migration new initial_schema

# Write the migration SQL (agent will generate this based on Section 6 Domain Model)
# File: supabase/migrations/[timestamp]_initial_schema.sql
# Include:
# - users table (extends auth.users)
# - leads table
# - email_sequences table
# - email_drafts table
# - email_events table
# - lead_criteria table
# - rentman_customers table
# - email_style_samples table
# - feedback_requests table
# - RLS policies for all tables
# - Indexes from Section 6
# - Storage bucket for email samples

# Apply migrations
supabase db push

# Verify migration
supabase db diff
```

### Step 4: Stripe Setup (Automated Product Creation)
```bash
# Login to Stripe (uses browser OAuth)
stripe login

# Create LTD product and price
stripe products create \
  --name "QuoteLeads Lifetime Deal" \
  --description "One-time payment for lifetime access to all features" \
  --metadata.plan=ltd

# Capture the product ID, then create price
# Save the price ID to .env.local as STRIPE_LTD_PRICE_ID
stripe prices create \
  --product [PRODUCT_ID_FROM_ABOVE] \
  --currency eur \
  --unit-amount 29700 \
  --billing-scheme per_unit \
  --metadata.plan=ltd

# Get webhook signing secret for local development
stripe listen --forward-to localhost:3000/api/webhooks/stripe --print-secret
# Copy the webhook secret to .env.local as STRIPE_WEBHOOK_SECRET

# Update .env.local with Stripe keys
# Get from: https://dashboard.stripe.com/test/apikeys
echo "Update NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY in .env.local"
```

### Step 5: OAuth App Configuration (Semi-Automated)

#### Gmail OAuth Setup
```bash
echo "🔧 Gmail OAuth Setup (Manual - cannot be automated):"
echo "1. Go to: https://console.cloud.google.com/apis/credentials"
echo "2. Create OAuth 2.0 Client ID (Web application)"
echo "3. Add authorized redirect URI: http://localhost:3000/api/auth/callback/google"
echo "4. Add authorized redirect URI: http://localhost:3000/api/email/callback/gmail"
echo "5. Enable Gmail API: https://console.cloud.google.com/apis/library/gmail.googleapis.com"
echo "6. Add scope: https://www.googleapis.com/auth/gmail.readonly"
echo "7. Copy Client ID and Secret to .env.local (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET)"
echo ""
echo "Press Enter when complete..."
read
```

#### Outlook OAuth Setup
```bash
echo "🔧 Outlook OAuth Setup (Manual - cannot be automated):"
echo "1. Go to: https://portal.azure.com/#blade/Microsoft_AAD_RegisteredApps/ApplicationsListBlade"
echo "2. New registration: Name='QuoteLeads', Redirect URI='http://localhost:3000/api/email/callback/outlook'"
echo "3. Add API permission: Microsoft Graph > Mail.Read (Delegated)"
echo "4. Create client secret in 'Certificates & secrets'"
echo "5. Copy Application (client) ID and secret to .env.local (MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET)"
echo ""
echo "Press Enter when complete..."
read
```

#### Rentman OAuth Setup
```bash
echo "🔧 Rentman OAuth Setup (Manual - contact Rentman support):"
echo "1. Email Rentman support: support@rentman.io"
echo "2. Request OAuth credentials for your app"
echo "3. Provide redirect URI: http://localhost:3000/api/rentman/callback"
echo "4. They will provide Client ID and Secret"
echo "5. Copy to .env.local (RENTMAN_CLIENT_ID, RENTMAN_CLIENT_SECRET)"
echo ""
echo "Press Enter when complete..."
read
```

### Step 6: Resend Email Setup
```bash
echo "🔧 Resend Setup:"
echo "1. Sign up at: https://resend.com"
echo "2. Create API key: https://resend.com/api-keys"
echo "3. Add domain (or use test domain for dev)"
echo "4. Copy API key to .env.local (RESEND_API_KEY)"
echo ""
echo "Press Enter when complete..."
read
```

### Step 7: Lead Enrichment API Setup
```bash
echo "🔧 Lead Enrichment API Setup (Choose one):"
echo "Option A - Apollo.io:"
echo "  1. Sign up: https://apollo.io"
echo "  2. Get API key: https://apollo.io/settings/api"
echo "  3. Copy to .env.local (LEAD_ENRICHMENT_API_KEY, LEAD_ENRICHMENT_API_URL=https://api.apollo.io/v1)"
echo ""
echo "Option B - Hunter.io:"
echo "  1. Sign up: https://hunter.io"
echo "  2. Get API key: https://hunter.io/api-keys"
echo "  3. Copy to .env.local (LEAD_ENRICHMENT_API_KEY, LEAD_ENRICHMENT_API_URL=https://api.hunter.io/v2)"
echo ""
echo "Press Enter when complete..."
read
```

### Step 8: Verify Environment Setup
```bash
# Create a verification script
cat > scripts/verify-setup.ts << 'EOF'
import { createClient } from '@supabase/supabase-js'
import Stripe from 'stripe'
import { Resend } from 'resend'

async function verify() {
  const errors: string[] = []
  
  // Check Supabase
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
    const { error } = await supabase.from('leads').select('count').limit(1)
    if (error) errors.push(`Supabase: ${error.message}`)
    else console.log('✅ Supabase connected')
  } catch (e) {
    errors.push(`Supabase: ${e}`)
  }
  
  // Check Stripe
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' })
    const products = await stripe.products.list({ limit: 1 })
    console.log('✅ Stripe connected')
  } catch (e) {
    errors.push(`Stripe: ${e}`)
  }
  
  // Check Resend
  try {
    const resend = new Resend(process.env.RESEND_API_KEY!)
    // Note: Can't verify without sending, just check key exists
    if (process.env.RESEND_API_KEY) console.log('✅ Resend API key set')
    else errors.push('Resend: API key missing')
  } catch (e) {
    errors.push(`Resend: ${e}`)
  }
  
  // Check OpenAI
  if (!process.env.OPENAI_API_KEY) errors.push('OpenAI: API key missing')
  else console.log('✅ OpenAI API key set')
  
  // Check OAuth credentials
  if (!process.env.GOOGLE_CLIENT_ID) errors.push('Gmail OAuth: Client ID missing')
  if (!process.env.MICROSOFT_CLIENT_ID) errors.push('Outlook OAuth: Client ID missing')
  if (!process.env.RENTMAN_CLIENT_ID) errors.push('Rentman OAuth: Client ID missing')
  
  if (errors.length > 0) {
    console.error('\n❌ Setup errors found:')
    errors.forEach(e => console.error(`  - ${e}`))
    process.exit(1)
  }
  
  console.log('\n🎉 All services configured correctly!')
}

verify()
EOF

# Run verification
pnpm tsx scripts/verify-setup.ts
```

### Step 9: Start Development Environment
```bash
# Start Supabase local (for development)
supabase start

# In separate terminal: Start Stripe webhook listener
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# In separate terminal: Start Next.js dev server
cd apps/web
pnpm dev

echo "✅ Setup complete! App running at http://localhost:3000"
echo "📝 Supabase Studio: http://localhost:54323"
echo "📝 Stripe Dashboard: https://dashboard.stripe.com/test"
```

### Step 10: Seed Demo Data (Optional)
```bash
# Run the demo data seed script (agent will generate this)
pnpm tsx scripts/seed-demo-data.ts

echo "✅ Demo data seeded: 3 sample customers, 5 sample leads, 1 email sequence"
```

---

### API Keys & Credentials Checklist (User Must Provide)

**Critical (Required for V1):**
- [ ] Supabase Project Reference (from dashboard URL)
- [ ] Supabase Anon Key (from project settings)
- [ ] Supabase Service Role Key (from project settings)
- [ ] Stripe Secret Key (from dashboard)
- [ ] Stripe Publishable Key (from dashboard)
- [ ] Resend API Key (from resend.com)
- [ ] OpenAI API Key (from platform.openai.com)
- [ ] Gmail OAuth Client ID + Secret (from Google Cloud Console)
- [ ] Outlook OAuth Client ID + Secret (from Azure Portal)
- [ ] Rentman OAuth Client ID + Secret (from Rentman support)

**Optional (Can use test/mock data initially):**
- [ ] Lead Enrichment API Key (Apollo.io or Hunter.io)

**Production Only (Not needed for development):**
- [ ] Custom domain
- [ ] Production Supabase project
- [ ] Stripe Live mode keys
- [ ] Production OAuth apps (separate from dev apps)

---

### Troubleshooting Common Setup Issues

**Issue: Supabase connection fails**
- Solution: Check project ref is correct, verify API keys in .env.local, ensure supabase is started (`supabase status`)

**Issue: Stripe webhook not receiving events**
- Solution: Ensure `stripe listen` is running, check webhook secret matches .env.local, verify port 3000 is not blocked

**Issue: OAuth redirect fails**
- Solution: Verify redirect URIs match exactly in Google/Azure/Rentman console (including http vs https, trailing slashes)

**Issue: Gmail API quota exceeded**
- Solution: Use test account with < 10 sent emails during development, request quota increase from Google for production

**Issue: Email style learning confidence < 70%**
- Solution: User needs more sent emails (minimum 10), ensure emails are in English (or update prompt for other languages), check OpenAI API quota

---

## 18) Owner Inputs (Fill Before Run)

- App name: **QuoteLeads** (Alternative options: "SyncLead AI", "ApproveFirst", "LeadCraft AI", "ConnectFlow")
  - **Why QuoteLeads**: Emphasizes both lead generation AND quote preparation (v2 roadmap), memorable, unique in market
  - **Domain check**: quoteleads.com or quoteleads.ai (to be verified for availability)
- Domain: **quoteleads.ai** (alternative: quoteleads.app)
- Branding basics: 
  - Logo text: "QuoteLeads" or "QL" monogram
  - Tagline: "AI Prepares. You Approve. Leads Convert."
  - Accent color: #009de0 (electric blue per brand guidelines) [[memory:7409280]]
  - Dark theme required [[memory:7409281]]
  - Custom icons per house style [[memory:7409278]]
- OAuth providers: **Google** (primary), Email/Password (fallback)
- Stripe price points: 
  - Free trial: €0 (7 days, 5 leads)
  - LTD: €297 one-time (lifetime access, all features)
  - Future Pro (post-LTD): €49/mo (for comparison/migration path)
- Core entities already defined:
  - Lead (company_name, contact_name, email, industry, location, score, status)
  - EmailSequence (name, template_type, steps[], active)
  - RentmanCustomer (rentman_id, name, email, for pattern analysis)
  - LeadCriteria (industries[], location, company_size)
- First "wow" result description: **"We found 23 companies matching your ideal customer profile. I've written personalized emails in YOUR style—review them in your Approval Queue (nothing sent yet)."**
- Limits already defined:
  - Free: 5 leads, 1 sequence, 7 days, no Rentman
  - LTD: 500 leads/month, unlimited sequences, 50 emails/day, full Rentman sync
- Success metric for v1: **Activation rate ≥ 40% within first 24h** (activation = user discovers 5+ leads AND sends first email)
- Inspiration/Reference Tools (for market research & v2+ features):
  - **Curator.io**: Social media feed automation example
  - **Fyxer**: Email tool reference
  - **Markifact**: Similar tool inspiration
  - **AI lead generator with n8n**: YouTube tutorial as workflow inspiration
  - **AI service/agency videos**: Multiple YouTube references for business model inspiration
  - **ProvenSaaS**: Market research for proven SaaS examples

## 19) Definition of Done

- A new user can reach the "wow" moment (see AI-written email in their own style) within **15 minutes** following the happy path without owner assistance.
- All acceptance tests are passing locally and on CI:
  - Unit tests: 100% pass rate
  - Integration tests: Auth, CRUD, limits all green
  - **Email style learning tests**: Mock Gmail/Outlook API, analyze sample emails, generate drafts with learned style
  - E2E smoke test: Signup → connect Rentman → connect Gmail (or upload samples) → style learned → discover leads → generate drafts → approve draft → email queued
- **Email OAuth integrations tested**:
  - Gmail OAuth: Connect → fetches sent emails (test account) → stores encrypted token → analyzes style → confidence > 70%
  - Outlook OAuth: Same flow with Microsoft Graph API
  - Manual upload: Upload 3 .eml files → analyzes → confidence > 70%
  - Disconnection: User disconnects Gmail → token deleted → EmailStyleSamples deleted
- **Approval queue works end-to-end**:
  - Generate drafts for 5 leads → /app/approvals shows 5 pending → user approves 1, edits 1, rejects 1 → approved emails queued, rejected deleted
- LTD purchase flow works end-to-end in Stripe test mode:
  - Click "Upgrade" → Stripe checkout → successful payment → webhook updates user.plan to 'ltd' → user redirected to dashboard with full access
- Rentman OAuth integration tested with real dev account:
  - Connect button → OAuth flow → token stored encrypted → customers imported → displayed in settings
- README.md lets a novice developer run the app locally in **under 10 minutes** (timed with fresh machine).
- All pages render with dark theme [[memory:7409281]] and use accent color #009de0 [[memory:7409280]] consistently.
- Feedback submission feature works: LTD users can submit feature requests, owner receives email notification, submissions stored in database, public roadmap displays submissions.
- **Security & Privacy verification**:
  - Gmail OAuth consent screen displays correct messaging ("ONLY reads sent emails...")
  - Email samples stored encrypted in Supabase Storage
  - All OAuth tokens stored in Supabase Vault (encrypted at rest)
- No console errors in development mode; no blocking linter errors.
- Architecture is extensible: "approval queue" pattern is generic enough to support future Quote/InboxDraft entities without major refactoring.

