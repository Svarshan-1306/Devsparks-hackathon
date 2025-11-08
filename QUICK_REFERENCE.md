# 🎯 Quick Reference - Updated Configuration

## 📋 What Changed

Your database now has:
- ✅ **2 Sponsor Profiles** with ₹6-12 Lakh budgets
- ✅ **1 Company Profile** seeking ₹6-12 Lakh sponsorship
- ✅ All profiles are **India-focused** (Bangalore, Mumbai, Delhi)
- ✅ All budgets in **Indian Rupees (₹)**

---

## 👥 Demo Accounts (Password: demo123)

| Type | Email | Name | Budget |
|------|-------|------|--------|
| **Company** | `client@startup.com` | Rahul Sharma | Seeking ₹6-12L |
| **Sponsor 1** | `sponsor1@techcorp.com` | Priya Patel | ₹6-10L |
| **Sponsor 2** | `sponsor2@brandhouse.com` | Arjun Mehta | ₹8-12L |
| **Admin** | `admin@sponsormatch.com` | Admin User | Full access |

---

## 💼 Profile Details

### Company: InnovateTech Startup Hub
- **Owner**: Rahul Sharma (client@startup.com)
- **Event**: Tech Summit 2025
- **Audience**: 3,000 tech entrepreneurs & developers
- **Location**: Bangalore, India
- **Sponsorship Budget**: ₹6-12 Lakhs
- **Objectives**: Brand Awareness, Lead Generation, Networking

### Sponsor 1: TechVision Solutions
- **Owner**: Priya Patel (sponsor1@techcorp.com)
- **Industry**: B2B SaaS / Technology
- **Budget**: ₹6-10 Lakhs (₹600,000 - ₹1,000,000)
- **Target**: Tech entrepreneurs, developers, startups
- **Locations**: Bangalore, Mumbai, Delhi
- **Objectives**: Brand Awareness, Lead Generation, Thought Leadership

### Sponsor 2: BrandHouse Marketing
- **Owner**: Arjun Mehta (sponsor2@brandhouse.com)
- **Industry**: Marketing Agency
- **Budget**: ₹8-12 Lakhs (₹800,000 - ₹1,200,000)
- **Target**: Business professionals, entrepreneurs, decision makers
- **Locations**: Bangalore, Pune, Hyderabad
- **Objectives**: Brand Awareness, Networking, Community Building

---

## 🚀 Quick Start

### 1️⃣ Run Database Schemas (CRITICAL!)
```
1. Open: https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/sql/new
2. Copy ALL from database/schema.sql → Paste → Run ✅
3. Copy ALL from database/messages_schema.sql → Paste → Run ✅
```

### 2️⃣ Clear Browser Storage
```
- Press F12 → Application → Local Storage → Clear All
- Or use the debug tool: http://localhost:3000/debug-auth.html
```

### 3️⃣ Login & Test
```
- Go to: http://localhost:3000/login
- Use: client@startup.com / demo123
- Or: sponsor1@techcorp.com / demo123
- Or: sponsor2@brandhouse.com / demo123
```

---

## 🧪 Testing Workflow

### Test as Company (client@startup.com):
1. Login → View "Tech Summit 2025" opportunity
2. See 2 AI-matched sponsors with high fit scores
3. Click "Send Intro" to contact sponsors
4. Go to Messages → Chat with interested sponsors

### Test as Sponsor 1 (sponsor1@techcorp.com):
1. Login → View "TechVision Solutions" profile
2. See matched opportunities (Tech Summit 2025)
3. Check fit score (should be 85-95%)
4. Respond to intro requests via Messages

### Test as Sponsor 2 (sponsor2@brandhouse.com):
1. Login → View "BrandHouse Marketing" profile
2. See matched opportunities (Tech Summit 2025)
3. Check fit score (should be 80-90%)
4. Start conversation with company

### Test as Admin (admin@sponsormatch.com):
1. Login → Access admin panel
2. View all 4 users (1 admin + 1 company + 2 sponsors)
3. See system stats and matches
4. Monitor platform activity

---

## 💡 Expected AI Matches

After database setup, you should see:

**Match 1: TechVision ↔️ Tech Summit**
- Fit Score: ~90%
- Budget Match: ✅ (₹6-10L fits ₹6-12L)
- Industry Match: ✅ (Technology)
- Location Match: ✅ (Bangalore)

**Match 2: BrandHouse ↔️ Tech Summit**
- Fit Score: ~85%
- Budget Match: ✅ (₹8-12L fits ₹6-12L perfectly)
- Industry Match: ✅ (Marketing + Technology)
- Location Match: ✅ (Bangalore)

---

## 📊 Budget Conversion

| Lakhs | Rupees | USD (approx) |
|-------|--------|--------------|
| ₹1 L | ₹100,000 | ~$1,200 |
| ₹6 L | ₹600,000 | ~$7,200 |
| ₹10 L | ₹1,000,000 | ~$12,000 |
| ₹12 L | ₹1,200,000 | ~$14,400 |

---

## ⚠️ Troubleshooting

### "Invalid or expired token" error:
1. Clear browser localStorage (F12 → Application)
2. Run database schemas if not done yet
3. Sign up with a NEW email or use demo accounts

### No matches appearing:
1. Make sure you ran BOTH database schemas
2. Refresh the dashboard page
3. Check that opportunities and sponsors exist

### Can't login with demo accounts:
1. Verify you ran `database/schema.sql`
2. Password is `demo123` for ALL demo accounts
3. Use exact email addresses listed above

---

## 📁 Important Files

- `database/schema.sql` - Main database with 2 sponsors + 1 company
- `database/messages_schema.sql` - Messaging system
- `DEMO_ACCOUNTS.md` - Detailed account information
- `debug-auth.html` - Auth debugging tool
- `FINAL_SETUP_CHECKLIST.md` - Complete setup guide

---

## ✅ Success Checklist

- [ ] Ran `database/schema.sql` in Supabase
- [ ] Ran `database/messages_schema.sql` in Supabase
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can login with demo accounts
- [ ] See 2 sponsors in admin panel
- [ ] See 1 company in admin panel
- [ ] AI matches generated automatically
- [ ] Messaging works between users

---

**Need help?** Open `FINAL_SETUP_CHECKLIST.md` for detailed instructions!
