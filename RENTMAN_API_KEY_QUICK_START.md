# 🚀 Rentman API Key - Quick Start

## What Changed

Instead of OAuth, users now **paste their Rentman API key** directly in the onboarding form. It's simpler and faster!

---

## For Users: How to Connect

1. **Go to onboarding:** Sign up and you'll see Step 1
2. **Get your API key:**
   - Log in to Rentman
   - Settings → API Keys
   - Copy your key
3. **Paste & Connect:**
   - Paste key into the input field
   - Click "Connect Rentman"
   - Should show "Connected!" ✅
4. **Continue onboarding** to Step 2

---

## For Developers: What to Test

```bash
npm run dev
# Go to http://localhost:3000/onboarding
# Enter a Rentman API key
# Click "Connect Rentman"
# Should see: "Connected!" + customer count
```

**Expected behavior:**
- ✅ Input field for API key
- ✅ Clear instructions shown
- ✅ Validation message while connecting
- ✅ Success message on valid key
- ✅ Error message on invalid key
- ✅ Auto-proceeds to Step 2
- ✅ Customers imported to database

---

## What Was Implemented

### Frontend
- Input field for API key (password type for security)
- Step-by-step instructions displayed
- Loading state during validation
- Success/error messages
- Auto-proceed to next step on success

### Backend
- New endpoint: `/api/rentman/validate-key`
- Validates API key format
- Tests key with Rentman API
- Imports all customer data
- Stores encrypted key
- Calculates quality scores

### Database
- New table: `rentman_customers`
- Stores imported customers
- Quality scoring
- RLS policies for security
- Indexes for performance

---

## Key Features

✅ **Simple:** Just paste your API key  
✅ **Fast:** < 1 minute to connect  
✅ **Secure:** Key encrypted, password field  
✅ **Clear:** Step-by-step instructions  
✅ **Smart:** Auto-imports all customers  
✅ **Helpful:** Error messages if issues  

---

## Files Modified

- `apps/web/src/app/onboarding/page.tsx` - UI update
- `apps/web/src/app/api/rentman/validate-key/route.ts` - New endpoint
- `supabase/migrations/20250111_add_rentman_customers_table.sql` - New table

---

## Documentation

- **RENTMAN_API_KEY_SETUP.md** - Full technical guide
- **This file** - Quick start

---

## Next Steps

1. **Test locally:**
   ```bash
   cd apps/web && npm run dev
   ```

2. **Apply database migration:**
   ```bash
   supabase db push
   ```

3. **Deploy to production:**
   ```bash
   git push origin main
   ```

---

## 🎯 Ready!

Users can now easily connect their Rentman accounts by simply pasting their API key.

**No more OAuth complexity - just simple API key connection! 🚀**

