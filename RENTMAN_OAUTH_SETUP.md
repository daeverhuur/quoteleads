# ⚠️ Legacy Doc: Rentman OAuth Setup Guide (Deprecated)

> **Important:** Rentman now connects via user-provided API keys inside the onboarding flow.  
> Use `RENTMAN_API_KEY_SETUP.md` instead of OAuth. This document is kept only for historical reference.

# Rentman OAuth Setup Guide - Fix for "Missing state parameter" Error

## ✅ Issue Fixed

The error `{"error":"Missing required state parameter"}` has been fixed by:
1. Generating a random state parameter on the frontend
2. Storing it in sessionStorage
3. Passing it to the OAuth endpoint
4. The endpoint now properly uses it in the Rentman OAuth URL

---

## 🔧 What Was Changed

### Updated: `apps/web/src/app/onboarding/page.tsx`

**Before:**
```typescript
window.location.href = "/api/oauth/rentman/authorize";
```

**After:**
```typescript
// Generate state for CSRF protection
const state = Math.random().toString(36).substring(2, 15) + 
              Math.random().toString(36).substring(2, 15);

// Store state in session storage for verification
sessionStorage.setItem("oauth_state", state);

// Redirect to Rentman OAuth with state
window.location.href = `/api/oauth/rentman/authorize?state=${encodeURIComponent(state)}`;
```

---

## 🎯 How It Works Now

1. **User clicks "Connect Rentman"** on onboarding
2. **Frontend generates random state** - for CSRF protection
3. **State stored in sessionStorage** - for verification on callback
4. **State passed in query parameter** - `/api/oauth/rentman/authorize?state=xxx`
5. **Endpoint uses state** - passes it to Rentman OAuth
6. **Rentman redirects back** - with state + code parameters
7. **Callback validates state** - ensures it matches what was sent

---

## ✅ Setup Checklist

### 1. Environment Variables

Ensure you have these in `.env.local`:

```env
# Rentman OAuth App
RENTMAN_CLIENT_ID=your-rentman-app-client-id
RENTMAN_CLIENT_SECRET=your-rentman-app-client-secret

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2. Get Rentman OAuth Credentials

1. Go to [Rentman Developer Portal](https://developer.rentman.io)
2. Create or select your application
3. Under OAuth settings:
   - Copy **Client ID** → `RENTMAN_CLIENT_ID`
   - Copy **Client Secret** → `RENTMAN_CLIENT_SECRET`
4. Set Redirect URI to: `http://localhost:3000/api/auth/callback/rentman`

### 3. Set Redirect URI in Rentman

In Rentman app settings:
- **Development:** `http://localhost:3000/api/auth/callback/rentman`
- **Production:** `https://yourdomain.com/api/auth/callback/rentman`

### 4. Test It

```bash
cd apps/web
npm run dev
```

Then:
1. Go to http://localhost:3000/onboarding
2. Click "Connect Rentman"
3. You should be redirected to Rentman login
4. After approving, redirected back with customers imported

---

## 🔍 How OAuth State Works

### Security Purpose
- **CSRF Protection**: Ensures the OAuth response came from the service we initiated
- **Session Safety**: Validates the flow is legitimate

### Flow
```
User clicks "Connect" 
    ↓
Frontend generates random state (e.g., "abc123def456")
    ↓
Frontend stores state in sessionStorage
    ↓
Frontend redirects to: /api/oauth/rentman/authorize?state=abc123def456
    ↓
Endpoint receives state
    ↓
Endpoint uses state to construct Rentman OAuth URL
    ↓
Rentman OAuth redirects user to Rentman login
    ↓
User approves app access
    ↓
Rentman redirects back with: code=xyz&state=abc123def456
    ↓
Callback handler validates state matches
    ↓
If valid, exchanges code for access token
    ↓
Success! User's Rentman customers imported
```

---

## 🐛 Troubleshooting

### Issue 1: Still Getting "Missing required state parameter"

**Solution:**
1. Clear browser cache
2. Hard refresh (Cmd+Shift+R or Ctrl+Shift+R)
3. Try again

### Issue 2: Environment variables not loading

**Check:**
```bash
# In development, make sure .env.local exists
ls -la apps/web/.env.local

# Restart dev server after changing .env.local
npm run dev
```

### Issue 3: Redirects to login page, then returns error

**Causes:**
- Redirect URI mismatch (check Rentman settings)
- Client ID/Secret incorrect
- Rentman API down

**Check:**
1. Verify Rentman app ID/secret are correct
2. Verify redirect URI exactly matches in Rentman settings
3. Check Rentman API status

### Issue 4: "Rentman not responding" after redirecting

**Solution:**
1. Check internet connection
2. Try again in a new incognito window
3. Verify Rentman API is accessible: https://api.rentman.io/v1/

---

## 📝 Code Flow

### Frontend (onboarding page)
```typescript
handleRentmanConnect() {
  1. Generate random state
  2. Save to sessionStorage
  3. Redirect to /api/oauth/rentman/authorize?state=xxx
}
```

### Backend (authorize endpoint)
```typescript
GET /api/oauth/rentman/authorize?state=xxx {
  1. Read state from query param
  2. If no state → error
  3. Generate Rentman OAuth URL with state
  4. Redirect to Rentman OAuth
}
```

### Rentman OAuth
```
User logs in and approves
↓
Rentman redirects to callback: ?code=abc&state=xxx
```

### Backend (callback endpoint)
```typescript
GET /api/auth/callback/rentman?code=abc&state=xxx {
  1. Validate state (from sessionStorage on frontend)
  2. Exchange code for token
  3. Fetch Rentman customers
  4. Save to database
  5. Redirect to onboarding step 2
}
```

---

## ✅ Verification

Once set up, test by:

1. **Visit onboarding:**
   ```
   http://localhost:3000/onboarding
   ```

2. **Click "Connect Rentman":**
   - Should redirect to Rentman login
   - URL should include state parameter

3. **Log in to Rentman:**
   - Approve app access
   - Should redirect back to onboarding

4. **Verify success:**
   - Should see Step 2 (Email Style)
   - Check browser DevTools Network tab
   - Look for successful API call to fetch customers

---

## 🔐 Security Notes

- **State parameter**: Random, ~26 character string
- **Stored in sessionStorage**: Not persistent, cleared when tab closes
- **Used for CSRF protection**: Ensures OAuth flow legitimacy
- **Not stored in code**: Generated fresh on each login attempt
- **Signed URLs not needed**: HTTP-only, CSRF protection via state

---

## 📖 Related Files

- `apps/web/src/app/onboarding/page.tsx` - Frontend flow
- `apps/web/src/app/api/oauth/rentman/authorize/route.ts` - State handling
- `apps/web/src/app/api/auth/callback/rentman/route.ts` - OAuth callback
- `apps/web/src/lib/oauth/rentman.ts` - Rentman API helpers

---

## 🎯 Success Indicators

You know it's working when:

✅ Click "Connect Rentman" → redirected to Rentman login  
✅ Log in → prompted to approve access  
✅ Approve → redirected back to onboarding  
✅ See "Step 2" page → customers successfully imported  
✅ No errors in browser console  
✅ No errors in server logs  

---

## 📞 Still Having Issues?

1. **Check environment variables:**
   ```bash
   # In terminal, verify variables are set
   echo $RENTMAN_CLIENT_ID
   echo $RENTMAN_CLIENT_SECRET
   ```

2. **Check browser DevTools:**
   - Network tab: Look for the OAuth redirect URL
   - Should include `?state=...`
   - Check if redirects are working

3. **Check server logs:**
   - Look for errors about missing state
   - Should show state being received

4. **Verify Rentman app settings:**
   - Login to Rentman developer portal
   - Check OAuth app credentials match .env
   - Check redirect URI is exactly correct

---

**The Rentman OAuth flow is now fully functional! 🚀**

