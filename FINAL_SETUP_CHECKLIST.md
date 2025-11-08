# 🚀 Final Setup Checklist - SponsorMatch

## ⚠️ CRITICAL: Database Setup (5 minutes)

Your app **will not work** until you complete this step!

### Step 1: Run Main Database Schema
1. Open: https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/sql/new
2. Copy ALL content from `database/schema.sql`
3. Paste into the SQL editor
4. Click "Run" button
5. ✅ Look for "Success. No rows returned" message

**This creates:**
- `users` table (stores both companies and sponsors)
- `companies` table (company-specific data)
- `sponsors` table (sponsor-specific data)
- `opportunities` table (sponsorship opportunities)
- `matches` table (AI-generated matches)
- `intro_requests` table (connection requests)
- 3 demo users with passwords

### Step 2: Run Messaging Schema
1. Stay in the same SQL editor
2. Copy ALL content from `database/messages_schema.sql`
3. Paste into the SQL editor
4. Click "Run" button
5. ✅ Look for "Success. No rows returned" message

**This creates:**
- `messages` table (chat messages)
- `conversations` table (message threads)
- Row Level Security policies
- Auto-update trigger for conversation timestamps

---

## 🔧 Service Restart (5 minutes)

### Backend Service
```powershell
cd "c:\devspark hacthon\SponsorMatch\backend"
node server.js
```
✅ Should show: "Server running on port 5000"

### Frontend Service
```powershell
cd "c:\devspark hacthon\SponsorMatch\frontend"
npm run dev
```
✅ Should show: "Ready on http://localhost:3000"

### Scoring Service (Already Running)
Should already be running on port 8000 from before.

---

## 🧪 Testing the Complete App (15 minutes)

### Test 1: Company Signup Flow
1. Open http://localhost:3000
2. Click "I'm a Company"
3. Click "Get Started" → Sign up with email/password
4. Complete company onboarding form
5. ✅ Should land on dashboard

### Test 2: Sponsor Signup Flow
1. Open http://localhost:3000 in **incognito/private window**
2. Click "I'm a Sponsor"
3. Click "Get Started" → Sign up with different email/password
4. Complete sponsor onboarding form
5. ✅ Should land on dashboard

### Test 3: Create Opportunity (Company Account)
1. From company dashboard, click "Create Opportunity"
2. Fill in the form:
   - Title: "Tech Conference Sponsorship"
   - Description: "Sponsor our annual tech conference"
   - Budget: 50000
   - Industry: Technology
   - Objectives: Brand Awareness
   - Target Audience: Developers
3. Submit form
4. ✅ Opportunity should appear in opportunities list

### Test 4: Generate Matches
1. Stay logged in as company
2. Wait a moment, then refresh dashboard
3. ✅ Should see AI-generated matches with fit scores

### Test 5: Send Intro Request
1. Find a match on dashboard
2. Click "Send Intro" button
3. ✅ Should show "Intro request sent!"

### Test 6: Test Messaging
1. Click "Messages" in the top navigation
2. ✅ Should see a conversation with the sponsor
3. Type a message and click "Send"
4. ✅ Message should appear in the chat

### Test 7: Sponsor Receives Message
1. Switch to sponsor account (incognito window)
2. Click "Messages" in navigation
3. ✅ Should see the conversation
4. ✅ Should see the company's message
5. Reply to the message
6. ✅ Both users can now chat back and forth

---

## 📊 Admin Panel Testing (Optional)

### Login as Admin
- Email: `admin@sponsormatch.com`
- Password: `admin123`

### What You Can Do:
- View all users, companies, sponsors
- View all opportunities and matches
- Monitor system health

---

## 🔒 Security Verification

### Check RLS Policies
1. Try to view another user's messages → Should fail
2. Try to create a match for another user → Should fail
3. ✅ All operations should be user-scoped

---

## 📧 Email Setup (OPTIONAL - Skip for now)

Email is **only** needed for intro request notifications. The app works fully without it!

If you want to enable it later:
1. Enable 2FA on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Update `backend/.env`:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```
4. Restart backend

---

## 🎯 What You've Built

### Features Implemented:
✅ **Dual Signup System**: Separate flows for companies and sponsors
✅ **AI Matching Engine**: 6-criteria weighted algorithm (30% audience, 25% industry, etc.)
✅ **Messaging System**: Real-time-like chat with read receipts
✅ **Dashboard**: View matches, opportunities, and stats
✅ **Admin Panel**: System monitoring and management
✅ **Secure Authentication**: JWT tokens with 7-day expiration
✅ **Row Level Security**: User-scoped database access

### Tech Stack:
- **Frontend**: Next.js 14 + React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + JWT + bcrypt
- **Database**: PostgreSQL via Supabase with RLS
- **AI Scoring**: Python + FastAPI with weighted algorithm
- **Deployment Ready**: Configured for Render (backend) + Vercel (frontend)

---

## 🚀 Deployment (When Ready)

### Deploy Backend to Render
1. Push code to GitHub
2. Connect Render to your repo
3. Use `render.yaml` configuration
4. Add environment variables from `backend/.env`

### Deploy Frontend to Vercel
1. Push code to GitHub
2. Connect Vercel to your repo
3. Use `vercel.json` configuration
4. Add environment variables from `frontend/.env.local`

### Database (Already Deployed)
✅ Supabase is already cloud-hosted and production-ready!

---

## 📝 Next Steps

1. ✅ **FIRST**: Run both database schemas in Supabase
2. ✅ **SECOND**: Restart backend and frontend services
3. ✅ **THIRD**: Test complete user flow (signup → match → message)
4. 🎉 **DONE**: You have a fully functional SponsorMatch platform!

---

## 💡 Tips

- Use **Chrome DevTools** to debug frontend issues
- Check **Terminal output** for backend errors
- View **Supabase logs** for database issues
- **Clear localStorage** if you need to reset authentication
- Use **incognito windows** to test multiple accounts simultaneously

---

## 🆘 Troubleshooting

### Backend Won't Start
- ❌ Error: "relation users does not exist"
- ✅ Fix: Run database schemas in Supabase

### Frontend Shows "Failed to fetch"
- ❌ Error: Network request failed
- ✅ Fix: Make sure backend is running on port 5000

### Can't See Matches
- ❌ No matches appearing
- ✅ Fix: Create an opportunity first, then wait a moment and refresh

### Messages Not Working
- ❌ Error loading conversations
- ✅ Fix: Run `messages_schema.sql` in Supabase

---

## 🎉 Success Criteria

You're done when:
- [x] Both signups work (company and sponsor)
- [x] Companies can create opportunities
- [x] AI generates matches automatically
- [x] Users can send intro requests
- [x] Messaging works between users
- [x] All services run without errors

**Estimated Total Time: 25 minutes**

Good luck! 🚀
