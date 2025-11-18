# QuoteLeads V1 - Deployment Checklist

## Pre-Deployment (Weeks 1-2)

### Environment Setup
- [ ] Create Vercel account and connect GitHub repository
- [ ] Create Supabase production project
- [ ] Create Stripe account and switch to live mode
- [ ] Create Resend account for production emails
- [ ] Set up OpenAI API account for production tier
- [ ] Register OAuth applications:
  - [ ] Google Cloud OAuth app
  - [ ] Microsoft/Outlook OAuth app
  - [ ] Rentman partner API account

### Supabase Configuration
- [ ] Apply all migrations to production database
- [ ] Enable SSL enforcement in PostgreSQL settings
- [ ] Configure automatic backups (daily)
- [ ] Set up recovery settings (point-in-time recovery)
- [ ] Create first backup

### Stripe Configuration
- [ ] Create LTD product (€297 lifetime deal)
- [ ] Generate price ID for product
- [ ] Configure webhook endpoints:
  - [ ] `https://yourdomain.com/api/webhooks/stripe` (checkout.session.completed)
  - [ ] Configure webhook signing secret
- [ ] Test webhook in Stripe dashboard
- [ ] Add billing email address

### Domain & DNS
- [ ] Register domain (quoteleads.ai or custom)
- [ ] Point DNS to Vercel nameservers
- [ ] Enable SSL certificate (auto-provisioned by Vercel)
- [ ] Wait for DNS propagation (up to 48 hours)

### Vercel Deployment
- [ ] Select root directory: `apps/web`
- [ ] Set build command: `npm run build`
- [ ] Set start command: `npm run start`
- [ ] Configure environment variables in Vercel dashboard:
  ```
  NEXT_PUBLIC_SUPABASE_URL
  NEXT_PUBLIC_SUPABASE_ANON_KEY
  SUPABASE_SERVICE_ROLE_KEY
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  STRIPE_SECRET_KEY
  STRIPE_WEBHOOK_SECRET
  STRIPE_LTD_PRICE_ID
  RESEND_API_KEY
  OPENAI_API_KEY
  GOOGLE_CLIENT_ID
  GOOGLE_CLIENT_SECRET
  MICROSOFT_CLIENT_ID
  MICROSOFT_CLIENT_SECRET
  LEAD_ENRICHMENT_API_KEY
  LEAD_ENRICHMENT_API_URL
  NEXT_PUBLIC_APP_URL
  CRON_SECRET
  NODE_ENV=production
  ```
- [ ] Rentman API: no environment variables required (users enter their API key inside the app)
- [ ] Deploy to production
- [ ] Test health check endpoint: `https://yourdomain.com/api/health`

## Post-Deployment (Day 1)

### Functional Testing
- [ ] Test signup flow with new email
- [ ] Test Google OAuth login
- [ ] Test Stripe checkout (test card: 4242 4242 4242 4242)
- [ ] Verify LTD plan activation after payment
- [ ] Test lead discovery API
- [ ] Test email draft generation
- [ ] Test approval queue workflow
- [ ] Test email sending with Resend

### Security Verification
- [ ] Verify HTTPS on all pages
- [ ] Check for mixed content warnings
- [ ] Test RLS policies with multiple users
- [ ] Verify OAuth token encryption
- [ ] Test webhook signature validation
- [ ] Check rate limiting on API endpoints

### Monitoring Setup
- [ ] Enable Vercel Analytics
- [ ] Set up error tracking (Sentry optional)
- [ ] Configure uptime monitoring (StatusPage optional)
- [ ] Enable database query monitoring in Supabase
- [ ] Test backup restoration process

## Launch Week

### Marketing & Communications
- [ ] Create launch announcement blog post
- [ ] Prepare social media posts
- [ ] Create demo video walkthrough
- [ ] Set up Product Hunt profile (if launching there)
- [ ] Prepare press release (optional)
- [ ] Email to waiting list

### Monitoring
- [ ] Monitor server logs daily
- [ ] Check error rates
- [ ] Monitor API response times
- [ ] Track user signup metrics
- [ ] Monitor email deliverability
- [ ] Check payment processing success rate

### Support Readiness
- [ ] Set up support email address
- [ ] Create FAQ documentation
- [ ] Document common issues
- [ ] Set up issue tracking system
- [ ] Prepare template responses

## Ongoing (Monthly)

### Security
- [ ] Review access logs
- [ ] Update dependencies with security patches
- [ ] Run security audit tools
- [ ] Check rate limiting effectiveness
- [ ] Verify backup system

### Performance
- [ ] Monitor Core Web Vitals
- [ ] Review database query performance
- [ ] Check API response times
- [ ] Analyze user flow drop-off
- [ ] Optimize slow queries

### Maintenance
- [ ] Review error logs
- [ ] Update pricing if needed
- [ ] Add new features based on feedback
- [ ] Test critical user flows
- [ ] Rotate API keys if needed

## Success Metrics (First 30 Days)

- [ ] 500+ signups
- [ ] 50+ LTD purchases
- [ ] <0.5% error rate
- [ ] >99% uptime
- [ ] Average response time <200ms
- [ ] Email deliverability >95%
- [ ] User satisfaction score >4.5/5

## Rollback Plan

If critical issues occur:
1. Revert to previous Vercel deployment via UI
2. Restore database from backup if needed
3. Disable Stripe webhook if payments failing
4. Notify users via status page
5. Debug and redeploy

Contact: support@quoteleads.ai

