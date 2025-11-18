# QuoteLeads Quick Reference Card

## 🚀 Start Here

1. **Read**: `GETTING_STARTED.md` (2 min)
2. **Setup**: `LOCAL_SETUP.md` (10 min)
3. **Run**: `npm run dev` (1 min)

---

## 📍 Important URLs

| Purpose | URL |
|---------|-----|
| **App** | http://localhost:3000 |
| **Landing** | http://localhost:3000 |
| **Sign Up** | http://localhost:3000/signup |
| **Dashboard** | http://localhost:3000/app |
| **Leads** | http://localhost:3000/app/leads |
| **Approvals** | http://localhost:3000/app/approvals |
| **Settings** | http://localhost:3000/app/settings |
| **Roadmap** | http://localhost:3000/roadmap |

---

## 📚 Documentation Index

| File | Purpose |
|------|---------|
| **GETTING_STARTED.md** | Quick start (READ FIRST!) |
| **LOCAL_SETUP.md** | Detailed setup guide |
| **README.md** | Project overview |
| **ENV_SETUP_GUIDE.md** | Environment variables |
| **API_DOCUMENTATION.md** | API endpoints |
| **DEPLOYMENT.md** | Deploy to Vercel |
| **SECURITY_AUDIT.md** | Security practices |
| **STRIPE_LOCAL_TESTING.md** | Test Stripe locally |

---

## ⚙️ Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Format code
npm run format

# Run tests
npm run test
```

---

## 🔑 Required Services (6 Total)

1. **Supabase** - Database & Auth
2. **Stripe** - Payments
3. **Resend** - Email
4. **OpenAI** - AI
5. **Google OAuth** - Sign-in
6. **Rentman** - Integration (optional)

👉 See `LOCAL_SETUP.md` for detailed setup of each

---

## ✅ Features

- ✅ Authentication
- ✅ Landing page
- ✅ Onboarding
- ✅ Dashboard
- ✅ Lead management
- ✅ Email approval
- ✅ Email sending
- ✅ Engagement tracking
- ✅ Settings
- ✅ Payments
- ✅ Roadmap
- ✅ Feedback

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `PORT=3001 npm run dev` |
| Missing modules | `npm install` |
| Env vars not loading | Restart dev server |
| OAuth not working | Check redirect URIs |

---

## 📞 Support

- **Docs**: Check the .md files (your answer is probably there)
- **Errors**: Read the console message carefully
- **Code**: It's all in `apps/web/src/`

---

*Quick Reference • Updated: Nov 17, 2025*

