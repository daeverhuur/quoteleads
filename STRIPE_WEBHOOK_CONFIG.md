# Stripe Webhook Configuration - Complete

## ✅ Your Configuration Details

Based on the Stripe webhook setup screen, here's what to fill in:

---

## 📋 **Configuration Form Fields**

### **Destination Name**
```
QuoteLeads Dev
```
✅ This is good - clearly identifies the environment

---

### **Endpoint URL**
```
http://localhost:3000/api/webhooks/stripe
```
✅ This is correct for local development

**Note:** For production, use:
```
https://your-app-name.vercel.app/api/webhooks/stripe
```

---

### **Events From**
```
Your account
```
✅ Keep this selected (default)

---

### **Payload Style**
```
Snapshot
```
✅ Keep this selected (recommended)

---

### **API Version**
```
2022-11-15
```
✅ Keep this (auto-selected, compatible with current Stripe SDK)

---

### **Listening to**
```
2 events
```
✅ This shows you've selected:
1. `checkout.session.completed` ✅
2. `charge.refunded` ✅

---

### **Description** (Optional but Helpful)

**Suggested Description:**
```
Handles payment confirmations and refunds for QuoteLeads LTD upgrades. 
Updates user plan to 'ltd' on successful payment and reverts to 'free' on refund.
```

Or shorter version:
```
QuoteLeads Lifetime Deal payments and refunds
```

Or simplest:
```
Processes QuoteLeads LTD plan upgrades
```

---

## 🎯 **Complete Configuration Summary**

| Field | Value | Status |
|-------|-------|--------|
| **Destination Name** | QuoteLeads Dev | ✅ |
| **Endpoint URL** | http://localhost:3000/api/webhooks/stripe | ✅ |
| **Events From** | Your account | ✅ |
| **Payload Style** | Snapshot | ✅ |
| **API Version** | 2022-11-15 | ✅ |
| **Listening to** | 2 events | ✅ |
| **Description** | *See below* | ✅ |

---

## 📝 **Recommended Description Options**

### **Option 1: Detailed** (Best for teams)
```
Handles payment confirmations and refunds for QuoteLeads LTD upgrades. 
Updates user plan to 'ltd' on successful payment and reverts to 'free' on refund.
```

### **Option 2: Medium** (Good balance)
```
QuoteLeads Lifetime Deal payments and refunds
```

### **Option 3: Simple** (Minimal)
```
LTD plan upgrades
```

### **Option 4: Very Detailed** (Maximum info)
```
Production webhook for QuoteLeads Lifetime Deal purchases.

Events:
- checkout.session.completed: Upgrades user to LTD plan
- charge.refunded: Downgrades user back to free plan

Used with Supabase to update user plan in database.
Database: quoteleads_db, table: users, column: plan
```

---

## 🔄 **Full Webhook Lifecycle**

### **Event 1: checkout.session.completed**
**When:** Customer successfully completes payment
**What happens:**
1. Stripe sends webhook to: `http://localhost:3000/api/webhooks/stripe`
2. QuoteLeads receives event
3. Our handler updates database: `users.plan = 'ltd'`
4. User now has full access

**Webhook code location:**
```
apps/web/src/app/api/webhooks/stripe/route.ts
```

### **Event 2: charge.refunded**
**When:** Customer initiates refund
**What happens:**
1. Stripe sends webhook to same endpoint
2. QuoteLeads receives refund event
3. Our handler updates database: `users.plan = 'free'`
4. User loses LTD access

---

## ✅ **Before Clicking "Add Endpoint"**

Make sure:
- [ ] Destination name filled: **QuoteLeads Dev**
- [ ] Endpoint URL correct: **http://localhost:3000/api/webhooks/stripe**
- [ ] 2 events selected: **checkout.session.completed** + **charge.refunded**
- [ ] Description added (optional but recommended)
- [ ] You're in **Test mode** (not Live mode)

---

## 🚀 **After Clicking "Add Endpoint"**

You'll see:
1. ✅ Endpoint created message
2. ✅ Endpoint appears in list
3. ✅ Click endpoint to see details
4. ✅ Find "Signing secret" section
5. ✅ Copy secret to `.env.local`

**The signing secret looks like:**
```
whsec_test_1234567890abcdefghijklmnopqrstuvwxyz
```

---

## 📋 **Next Steps**

1. **Fill in Description** (pick one from above)
2. **Click "Add endpoint"**
3. **Copy webhook secret** to `.env.local`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_test_...
   ```
4. **Restart dev server:**
   ```bash
   npm run dev
   ```
5. **Test with Stripe CLI:**
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

---

## 🎯 **Recommended Description to Use**

I recommend **Option 2** for simplicity:

```
QuoteLeads Lifetime Deal payments and refunds
```

---

## 📚 **Related Files**

- **Webhook Handler:** `apps/web/src/app/api/webhooks/stripe/route.ts`
- **Full Guide:** `STRIPE_WEBHOOK_SETUP.md`
- **Environment Setup:** `ENV_SETUP_GUIDE.md`
- **Deployment:** `DEPLOYMENT.md`

---

## ✨ **You're All Set!**

Everything is configured correctly. Just:
1. Add the description
2. Click "Add endpoint"
3. Copy the webhook secret
4. Add to `.env.local`
5. Restart dev server

Done! 🎉

---

*Last Updated: January 11, 2025*

