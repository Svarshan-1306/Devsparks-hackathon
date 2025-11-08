# 🔑 Supabase Configuration Guide

## Your Supabase Project Details

**Project Reference:** xxmzxywesjrosgjmtzqj  
**Database Host:** db.xxmzxywesjrosgjmtzqj.supabase.co  
**Project URL:** https://xxmzxywesjrosgjmtzqj.supabase.co  
**Database:** postgres  
**User:** postgres  
**Password:** Shabaz@565  

---

## ✅ What's Already Configured

Your `.env` files have been updated with:
- ✅ Supabase URL: `https://xxmzxywesjrosgjmtzqj.supabase.co`
- ⏳ API Keys: Need to be added (see below)

---

## 🔑 Get Your API Keys (2 minutes)

### Step 1: Go to Supabase Dashboard
Open: https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/settings/api

### Step 2: Copy Your Keys

You'll see a page like this:

```
Project URL
https://xxmzxywesjrosgjmtzqj.supabase.co
```

**Scroll down to find:**

1. **`anon` `public` key** (starts with `eyJhbG...`)
   - This is your **ANON KEY** 
   - Safe to use in frontend
   - Copy this entire long string

2. **`service_role` `secret` key** (starts with `eyJhbG...`)
   - This is your **SERVICE ROLE KEY**
   - ⚠️ Keep this secret! Never expose to frontend
   - Copy this entire long string

---

## 📝 Update Your .env Files

### Backend (.env)
Open: `backend\.env`

Replace this line:
```env
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY_HERE
```

With:
```env
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...your-actual-service-role-key
```

### Frontend (.env.local)
Open: `frontend\.env.local`

Replace this line:
```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
```

With:
```env
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...your-actual-anon-key
```

---

## 🗄️ Setup Database Schema

### Step 1: Go to SQL Editor
Open: https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/sql/new

### Step 2: Run the Schema
1. Click "New Query"
2. Copy the entire content from `database/schema.sql`
3. Paste it into the SQL editor
4. Click "Run" (or press Ctrl+Enter)
5. Wait for success message (should take ~5 seconds)

This will create:
- ✅ 6 tables (users, companies, sponsors, opportunities, matches, intro_requests)
- ✅ Row Level Security policies
- ✅ Indexes for performance
- ✅ 3 demo users with test data

---

## 🧪 Test Your Configuration

After adding the API keys, restart your services:

### Test Backend Connection
```powershell
# Stop backend (Ctrl+C in terminal)
cd backend
node server.js
# Should start without errors
```

### Test Frontend Connection
```powershell
# Stop frontend (Ctrl+C in terminal)
cd frontend
npm run dev
# Should start without errors
```

---

## ✅ Verification Checklist

- [ ] Got `anon public` key from Supabase dashboard
- [ ] Got `service_role secret` key from Supabase dashboard
- [ ] Updated `backend\.env` with service_role key
- [ ] Updated `frontend\.env.local` with anon key
- [ ] Ran `database/schema.sql` in Supabase SQL editor
- [ ] Restarted backend service
- [ ] Restarted frontend service
- [ ] Can sign up at http://localhost:3000/signup
- [ ] Can login at http://localhost:3000/login

---

## 🎯 Demo User Credentials (from seed data)

After running schema.sql, you can login with:

**Admin User:**
- Email: `admin@sponsormatch.com`
- Password: `Admin123!`

**Company User:**
- Email: `john@techstartup.com`
- Password: `password123`

**Sponsor User:**
- Email: `sarah@brandcorp.com`
- Password: `password123`

---

## 🆘 Troubleshooting

### "supabaseKey is required" Error
- ✅ Make sure you've updated the API keys in .env files
- ✅ Restart the backend service after updating .env
- ✅ Check for typos in the key

### "Invalid JWT" Error
- ✅ Make sure you copied the FULL key (they're very long)
- ✅ No extra spaces before/after the key
- ✅ Using the correct key (anon for frontend, service_role for backend)

### Database Connection Error
- ✅ Make sure you ran schema.sql in Supabase
- ✅ Check that your project is active (not paused)
- ✅ Verify the project URL matches: xxmzxywesjrosgjmtzqj

---

## 📚 Quick Links

- **Supabase Dashboard:** https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj
- **API Settings:** https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/settings/api
- **SQL Editor:** https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/sql/new
- **Database:** https://supabase.com/dashboard/project/xxmzxywesjrosgjmtzqj/editor

---

**Next Step:** Get your API keys from the dashboard and update the .env files! 🚀
