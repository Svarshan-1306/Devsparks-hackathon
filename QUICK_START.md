# 🚀 SponsorMatch - Quick Start Guide

Welcome! This guide will get you from zero to a fully deployed app in **under 2 hours**.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js 18+** installed ([download](https://nodejs.org))
- [ ] **Python 3.9+** installed ([download](https://python.org))
- [ ] **Git** installed ([download](https://git-scm.com))
- [ ] **GitHub account** (free)
- [ ] **Supabase account** (free) - [Sign up](https://supabase.com)
- [ ] **Render account** (free) - [Sign up](https://render.com)
- [ ] **Vercel account** (free) - [Sign up](https://vercel.com)
- [ ] **Gmail account** for SMTP (or any email service)
- [ ] **Code editor** (VS Code recommended)

---

## ⚡ Speed Run (For Experienced Developers)

```bash
# 1. Clone and setup (5 min)
git clone https://github.com/YOUR_USERNAME/SponsorMatch.git
cd SponsorMatch
.\setup.ps1  # Windows
# OR
./setup.sh   # Mac/Linux

# 2. Setup Supabase (5 min)
# - Create project at supabase.com
# - Run database/schema.sql in SQL Editor
# - Copy credentials

# 3. Configure environment (5 min)
# - Copy all .env.example files
# - Fill in credentials
# - Save as .env or .env.local

# 4. Test locally (5 min)
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev
# Terminal 3: cd scoring-service && python main.py

# 5. Deploy (20 min)
# Follow GIT_DEPLOYMENT_GUIDE.md
```

---

## 📖 Detailed Step-by-Step (For Beginners)

### Step 1: Download the Project (5 minutes)

1. **Get the code:**
   ```bash
   # If you haven't cloned yet
   cd "c:\devspark hacthon"
   # Code is already in SponsorMatch folder
   ```

2. **Open in VS Code:**
   ```bash
   cd SponsorMatch
   code .
   ```

### Step 2: Install Dependencies (10 minutes)

**Option A: Use Setup Script**

Windows:
```powershell
.\setup.ps1
```

Mac/Linux:
```bash
chmod +x setup.sh
./setup.sh
```

**Option B: Manual Installation**

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Scoring Service
cd ../scoring-service
pip install -r requirements.txt
```

### Step 3: Setup Database (10 minutes)

1. **Create Supabase Project:**
   - Go to [supabase.com/dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Fill in:
     - Name: `sponsormatch`
     - Database Password: (generate strong password)
     - Region: Choose closest to you
   - Click "Create new project"
   - ⏰ Wait 2-3 minutes for provisioning

2. **Run Database Schema:**
   - In Supabase dashboard, click "SQL Editor"
   - Click "New query"
   - Open `database/schema.sql` from project
   - Copy ALL content
   - Paste into SQL Editor
   - Click "Run"
   - ✅ Should see "Success" message

3. **Get API Credentials:**
   - Click Settings (⚙️) → API
   - Copy these values:
     ```
     Project URL: https://xxxxx.supabase.co
     anon public: eyJhbGc...
     service_role: eyJhbGc...
     ```

### Step 4: Configure Environment Variables (10 minutes)

#### Backend Environment

1. Navigate to `backend` folder
2. Copy `.env.example` to `.env`
3. Fill in values:

```env
# From Supabase
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJhbGc... (use service_role key)

# Generate random string (32+ chars)
JWT_SECRET=your_random_secret_key_here_at_least_32_characters

# Gmail setup (see below)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx

# Local scoring service
SCORING_SERVICE_URL=http://localhost:8000
PORT=5000
```

**Gmail App Password Setup:**
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification
3. Go to "App passwords"
4. Generate new password
5. Copy the 16-character code
6. Paste as `SMTP_PASS`

#### Frontend Environment

1. Navigate to `frontend` folder
2. Copy `.env.local.example` to `.env.local`
3. Fill in values:

```env
# From Supabase (use anon key this time)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc... (anon key)

# Local backend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

#### Scoring Service Environment

1. Navigate to `scoring-service` folder
2. Copy `.env.example` to `.env`
3. Content:

```env
PORT=8000
```

### Step 5: Run Locally (15 minutes)

You need **3 terminal windows** open:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Should see: `🚀 SponsorMatch Backend API running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Should see: `ready - started server on 0.0.0.0:3000`

**Terminal 3 - Scoring Service:**
```bash
cd scoring-service
python main.py
```
✅ Should see: `Uvicorn running on http://0.0.0.0:8000`

### Step 6: Test the App (10 minutes)

1. **Open browser:** http://localhost:3000

2. **Sign up:**
   - Click "Sign Up"
   - Enter: name, email, password
   - Click "Sign Up"

3. **Complete Onboarding:**
   - Choose "I Need Sponsors" or "I Am a Sponsor"
   - Fill in the form
   - Submit

4. **View Dashboard:**
   - See your matches (if any)
   - Check fit scores
   - Try sending intro request

5. **Test Admin Panel:**
   - Login with admin credentials (from seed data):
     - Email: `admin@sponsormatch.com`
     - Password: `password` (default from seed)
   - Visit: http://localhost:3000/admin
   - View statistics

### Step 7: Push to GitHub (10 minutes)

1. **Initialize Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Complete SponsorMatch platform"
   ```

2. **Create GitHub Repo:**
   - Go to [github.com/new](https://github.com/new)
   - Name: `SponsorMatch`
   - Description: "AI-powered sponsor matching platform"
   - **Public** repository
   - Don't initialize with README
   - Create repository

3. **Push Code:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/SponsorMatch.git
   git branch -M main
   git push -u origin main
   ```

4. **Verify:**
   - Visit your GitHub repo
   - All files should be there
   - ❌ Verify NO `.env` files (should be in .gitignore)

### Step 8: Deploy to Production (30 minutes)

Follow the detailed guide: [GIT_DEPLOYMENT_GUIDE.md](./GIT_DEPLOYMENT_GUIDE.md)

**Quick Summary:**
1. Deploy database (Supabase) ✅ Already done!
2. Deploy backend (Render) - 10 min
3. Deploy scoring service (Render) - 10 min
4. Deploy frontend (Vercel) - 5 min
5. Test production - 5 min

### Step 9: Create Demo Video (15 minutes - Optional)

1. **Record screen:**
   - Windows: Win + G (Xbox Game Bar)
   - Mac: QuickTime Player
   - Any: OBS Studio, Loom

2. **Show:**
   - Landing page
   - Sign up process
   - Onboarding flow
   - Dashboard with matches
   - Send intro request
   - Admin panel

3. **Upload:**
   - YouTube (unlisted)
   - Google Drive (public link)
   - Add link to README

### Step 10: Final Submission (5 minutes)

1. **Update README:**
   ```bash
   # Edit README.md with live links
   git add README.md
   git commit -m "docs: Add live deployment links"
   git push origin main
   ```

2. **Submit to Hackathon:**
   - GitHub URL: `https://github.com/YOUR_USERNAME/SponsorMatch`
   - Live Demo: `https://your-app.vercel.app`
   - Video: `https://youtube.com/...`

3. **Double-check:**
   - [ ] Repo is public
   - [ ] All links work
   - [ ] README has AI acknowledgment
   - [ ] Submitted before deadline

---

## 🆘 Getting Help

### Common Issues:

**"Module not found" errors:**
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

**Database connection failed:**
- Verify Supabase URL and keys
- Check if project is paused (free tier)
- Restart Supabase project

**CORS errors:**
- Backend is configured for all origins
- Verify backend is running
- Check API_URL in frontend env

### Resources:

- **Full Documentation:** [README.md](./README.md)
- **API Docs:** [API.md](./API.md)
- **Local Setup:** [DEVELOPMENT.md](./DEVELOPMENT.md)
- **Deployment:** [GIT_DEPLOYMENT_GUIDE.md](./GIT_DEPLOYMENT_GUIDE.md)

### Still Stuck?

1. Check all environment variables
2. Restart all services
3. Clear browser cache
4. Check terminal logs for errors
5. Review step-by-step guide again

---

## ✅ Success Checklist

- [ ] All dependencies installed
- [ ] Database schema deployed
- [ ] Environment variables configured
- [ ] Local development working
- [ ] Code pushed to GitHub
- [ ] Backend deployed on Render
- [ ] Scoring service deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] End-to-end testing passed
- [ ] README updated with links
- [ ] Demo video created (optional)
- [ ] Submitted before deadline

---

## 🎉 Congratulations!

You've built and deployed a complete full-stack AI-powered platform!

**What you've created:**
- ✅ Full authentication system
- ✅ AI matching algorithm
- ✅ Responsive UI
- ✅ Admin panel
- ✅ Email notifications
- ✅ RESTful API
- ✅ Production-ready deployment

**Next steps:**
- Add custom features
- Enhance UI/UX
- Add analytics
- Share on social media
- Demo to potential users

---

**Built with ❤️ using AI-assisted development (GitHub Copilot + ChatGPT)**

Good luck with your hackathon! 🚀
