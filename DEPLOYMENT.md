# QuoteLeads Deployment Guide

## Vercel Deployment

### Prerequisites
- [ ] Vercel account (free tier is sufficient)
- [ ] GitHub repository connected to Vercel
- [ ] All API credentials ready (see .env.example)
- [ ] Supabase project created and migrations applied
- [ ] Stripe account with LTD price created
- [ ] Resend account with API key

### 1. Set Up Environment Variables

#### Supabase
```
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[anon-key]
SUPABASE_SERVICE_ROLE_KEY=[service-role-key]
```

#### Stripe
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=[publishable-key]
STRIPE_SECRET_KEY=[secret-key]
STRIPE_WEBHOOK_SECRET=[webhook-secret]
STRIPE_LTD_PRICE_ID=price_xxxxx
```

#### Resend
```
RESEND_API_KEY=[api-key]
```

#### OpenAI
```
OPENAI_API_KEY=[api-key]
```

#### OAuth (Rentman, Google, Microsoft)
```
GOOGLE_CLIENT_ID=[client-id]
GOOGLE_CLIENT_SECRET=[client-secret]
MICROSOFT_CLIENT_ID=[client-id]
MICROSOFT_CLIENT_SECRET=[client-secret]
RENTMAN_CLIENT_ID=[client-id]
RENTMAN_CLIENT_SECRET=[client-secret]
```

#### Application
```
NEXT_PUBLIC_APP_URL=https://quoteleads.vercel.app
```

### 2. Vercel Dashboard Setup

1. **Create New Project**
   - Connect your GitHub repository
   - Select the `apps/web` directory as root

2. **Add Environment Variables**
   - Go to Settings → Environment Variables
   - Add all variables from above
   - Make sure to add to all environments (Production, Preview, Development)

3. **Deploy**
   - Vercel will automatically build and deploy on push to main
   - Preview deployments for PRs

### 3. Configure Webhooks

#### Stripe Webhooks
1. Go to Stripe Dashboard → Webhooks
2. Add endpoint: `https://quoteleads.vercel.app/api/webhooks/stripe`
3. Select events:
   - `checkout.session.completed`
   - `charge.refunded`
4. Copy Webhook Secret to `STRIPE_WEBHOOK_SECRET`

#### Resend Webhooks
1. Go to Resend Dashboard → Webhooks
2. Add endpoint: `https://quoteleads.vercel.app/api/webhooks/resend`
3. Select events:
   - Email sent
   - Email opened
   - Email clicked
   - Email bounced

#### OAuth Callback URLs
1. **Google**: `https://quoteleads.vercel.app/api/auth/callback/google`
2. **Microsoft**: `https://quoteleads.vercel.app/api/auth/callback/microsoft`
3. **Rentman**: `https://quoteleads.vercel.app/api/auth/callback/rentman`

### 4. Database Setup

```bash
# Apply migrations to Supabase
npx supabase migration up

# Or use Supabase dashboard:
# 1. Go to SQL Editor
# 2. Run migrations from supabase/migrations/ folder
# 3. Verify tables and policies are created
```

### 5. Verify Deployment

```bash
# Test production URL
curl https://quoteleads.vercel.app

# Check health endpoints
curl https://quoteleads.vercel.app/api/health

# Test authentication
# Visit https://quoteleads.vercel.app and sign up
```

### 6. Production Checklist

- [ ] All environment variables set in Vercel
- [ ] Stripe webhooks configured and tested
- [ ] Resend webhooks configured and tested
- [ ] OAuth callbacks configured in all providers
- [ ] Supabase RLS policies enabled
- [ ] Custom domain configured (optional)
- [ ] HTTPS enforced
- [ ] Analytics enabled
- [ ] Error tracking configured
- [ ] Monitoring alerts set up

### 7. Monitoring & Logging

#### Vercel Analytics
- Go to Dashboard → Analytics
- Monitor API performance
- Track build times

#### Supabase Logs
- Go to Database → Logs
- Monitor database performance
- Check for errors

#### Error Tracking (Optional)
Add Sentry or similar for production error tracking:
```bash
npm install @sentry/nextjs
```

### 8. Scaling & Performance

- **CDN**: Vercel provides built-in CDN via Edge Network
- **Database**: Supabase auto-scales PostgreSQL
- **API Rate Limiting**: Configure in middleware
- **Caching**: Use Vercel's Data Cache API
- **Background Jobs**: Use Vercel Cron or external service

### 9. Security Hardening

- [ ] Enable 2FA on all platform accounts (Vercel, Stripe, Supabase, etc)
- [ ] Use environment secrets instead of hardcoded values
- [ ] Enable DDoS protection
- [ ] Set up CSP headers
- [ ] Enable CORS restrictions
- [ ] Use rate limiting
- [ ] Regular security audits

### 10. Rollback Plan

If issues occur:

```bash
# Revert to previous deployment
# In Vercel Dashboard → Deployments → [previous] → Promote to Production

# Or via CLI
vercel rollback
```

---

## Local Development

```bash
# Install dependencies
npm install

# Create .env.local with all variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev

# Open http://localhost:3000
```

## Production Deployment Commands

```bash
# Build locally to test
npm run build

# Deploy to Vercel (automatic on git push)
git push origin main

# Check deployment status
vercel status

# View logs
vercel logs
```

---

## Cost Estimates (Monthly)

| Service | Free Tier | Paid Tier | Status |
|---------|-----------|-----------|--------|
| Vercel | $0 (Hobby) | $20 (Pro) | Using Free |
| Supabase | $0 (0-500MB) | $25+ | Using Free |
| Stripe | 2.9% + $0.30/txn | Same | Minimal traffic |
| Resend | 100 free emails | $20/month | Using Free |
| OpenAI | $0 (pay-as-you-go) | Varies | ~$0.02/request |
| Google/Microsoft OAuth | Free | Free | - |
| **Total** | **~$0-5** | **~$70+** | **Scalable** |

---

## Troubleshooting

### Common Issues

**Vercel Deployment Fails**
```
Error: Cannot find module 'next'
→ Solution: npm install && npm run build locally first
```

**Stripe Webhook Not Triggering**
```
Error: 403 Webhook signature verification failed
→ Solution: Check STRIPE_WEBHOOK_SECRET matches exactly
```

**Resend Emails Not Sending**
```
Error: Invalid API key
→ Solution: Verify RESEND_API_KEY in Vercel environment
```

**OAuth Redirect Mismatch**
```
Error: redirect_uri_mismatch
→ Solution: Update callback URL in OAuth app settings
```

**Database Connection Issues**
```
Error: Connection timeout
→ Solution: Check Supabase URL and ANON_KEY match
```

---

## Monitoring Dashboard

After deployment, set up monitoring:

1. **Vercel Dashboard**
   - Project → Analytics
   - Monitor API response times
   - Track deployments

2. **Supabase Dashboard**
   - Database → Logs
   - Monitor query performance
   - Check for errors

3. **Stripe Dashboard**
   - Payments → Recent payments
   - Monitor conversion rates
   - Check webhook logs

4. **Resend Dashboard**
   - Emails → Activity
   - Monitor deliverability
   - Check bounce rates

---

## Next Steps

After deployment:

1. [ ] Send invites to beta users
2. [ ] Set up feedback collection
3. [ ] Monitor analytics and errors
4. [ ] Iterate based on feedback
5. [ ] Plan v1.1 features
6. [ ] Consider feature flags for A/B testing

---

*For support: Check Vercel, Supabase, Stripe, and Resend documentation*

