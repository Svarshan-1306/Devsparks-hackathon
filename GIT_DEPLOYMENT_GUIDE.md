# Git Setup & Deployment Guide

## Initial Git Setup

### 1. Initialize Git Repository

```bash
cd "c:\devspark hacthon\SponsorMatch"
git init
git add .
git commit -m "Initial commit: Complete SponsorMatch platform"
```

### 2. Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "+" → "New repository"
3. Name: `SponsorMatch`
4. Description: "AI-powered platform connecting sponsors with opportunities"
5. **Keep it PUBLIC** (required for hackathon)
6. Don't initialize with README (we have one)
7. Click "Create repository"

### 3. Connect Local to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/SponsorMatch.git
git branch -M main
git push -u origin main
```

### 4. Verify Upload

Visit `https://github.com/YOUR_USERNAME/SponsorMatch` to confirm all files are there.

---

## Pre-Deployment Checklist

### ✅ Files to Verify

- [ ] `README.md` - Complete with live links
- [ ] `DEPLOYMENT.md` - Deployment instructions
- [ ] `DEVELOPMENT.md` - Local setup guide
- [ ] `API.md` - API documentation
- [ ] `CHANGELOG.md` - Version history
- [ ] `LICENSE` - MIT License with AI acknowledgment
- [ ] `.gitignore` - Excludes node_modules, .env, etc.
- [ ] `database/schema.sql` - Complete database schema
- [ ] All backend files in `backend/`
- [ ] All frontend files in `frontend/`
- [ ] All scoring service files in `scoring-service/`
- [ ] `render.yaml` - Render deployment config
- [ ] `frontend/vercel.json` - Vercel config

### ✅ Code Quality

- [ ] No `.env` files committed
- [ ] No `node_modules` committed
- [ ] All sensitive data in environment variables
- [ ] Code is properly commented
- [ ] No console.log statements in production code
- [ ] Error handling implemented
- [ ] All TypeScript errors resolved (or acceptable)

---

## Step-by-Step Deployment

### Phase 1: Supabase (5 minutes)

1. **Create Project**
   - Go to [supabase.com](https://supabase.com)
   - New Project → Name: "sponsormatch"
   - Strong password, choose region
   - Wait for provisioning

2. **Run Schema**
   - SQL Editor → New Query
   - Copy/paste `database/schema.sql`
   - Run query
   - Verify tables created

3. **Get Credentials**
   - Settings → API
   - Copy:
     - Project URL
     - `anon` key
     - `service_role` key

### Phase 2: Backend on Render (10 minutes)

1. **Create Web Service**
   - [render.com](https://render.com) → New → Web Service
   - Connect GitHub → Select `SponsorMatch` repo
   - Configure:
     ```
     Name: sponsormatch-backend
     Region: Oregon (or closest)
     Branch: main
     Root Directory: backend
     Environment: Node
     Build Command: npm install
     Start Command: npm start
     Instance Type: Free
     ```

2. **Add Environment Variables**
   ```
   SUPABASE_URL=<your_supabase_url>
   SUPABASE_KEY=<your_service_role_key>
   JWT_SECRET=<generate_random_32char_string>
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=<your_gmail>
   SMTP_PASS=<your_gmail_app_password>
   SCORING_SERVICE_URL=https://sponsormatch-scoring.onrender.com
   PORT=5000
   NODE_ENV=production
   ```

3. **Deploy**
   - Click "Create Web Service"
   - Wait 5-10 minutes for deployment
   - Copy service URL (e.g., `https://sponsormatch-backend.onrender.com`)

4. **Test Backend**
   ```bash
   curl https://sponsormatch-backend.onrender.com/health
   ```

### Phase 3: Scoring Service on Render (10 minutes)

1. **Create Web Service**
   - Render → New → Web Service
   - Same GitHub repo
   - Configure:
     ```
     Name: sponsormatch-scoring
     Region: Oregon
     Branch: main
     Root Directory: scoring-service
     Environment: Docker
     Instance Type: Free
     ```

2. **Add Environment Variables**
   ```
   PORT=8000
   ```

3. **Deploy**
   - Create Web Service
   - Wait for Docker build
   - Copy service URL

4. **Update Backend**
   - Go to backend service
   - Update `SCORING_SERVICE_URL` environment variable
   - Manual Deploy → Clear build cache & deploy

5. **Test Scoring Service**
   ```bash
   curl https://sponsormatch-scoring.onrender.com/health
   ```

### Phase 4: Frontend on Vercel (5 minutes)

1. **Import Project**
   - [vercel.com](https://vercel.com) → Add New → Project
   - Import Git Repository → Select `SponsorMatch`

2. **Configure**
   ```
   Framework Preset: Next.js
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

3. **Environment Variables**
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your_supabase_url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>
   NEXT_PUBLIC_API_URL=https://sponsormatch-backend.onrender.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Copy deployment URL (e.g., `https://sponsormatch.vercel.app`)

5. **Test Frontend**
   - Visit your Vercel URL
   - Try signing up
   - Check browser console for errors

---

## Post-Deployment Testing

### 1. Test Complete Flow

```bash
# 1. Visit frontend
# 2. Sign up new account
# 3. Complete onboarding (company or sponsor)
# 4. Check dashboard for matches
# 5. Send intro request
# 6. Check email inbox
```

### 2. Test API Endpoints

```bash
# Health checks
curl https://sponsormatch-backend.onrender.com/health
curl https://sponsormatch-scoring.onrender.com/health

# Create account
curl -X POST https://sponsormatch-backend.onrender.com/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@test.com","password":"password123","full_name":"Demo User"}'
```

### 3. Monitor Logs

- **Render**: Service → Logs tab
- **Vercel**: Deployment → Function Logs
- **Browser**: F12 → Console tab

---

## Update README with Live Links

Edit `README.md` and update:

```markdown
## 🚀 Live Demo
- **Frontend**: https://your-actual-url.vercel.app
- **Backend API**: https://sponsormatch-backend.onrender.com
- **AI Scoring Service**: https://sponsormatch-scoring.onrender.com
```

Commit and push:

```bash
git add README.md
git commit -m "docs: Add live deployment links"
git push origin main
```

---

## Create Demo Video (Optional but Recommended)

### Tools:
- **Windows**: Xbox Game Bar (Win + G)
- **Mac**: QuickTime Screen Recording
- **Cross-platform**: OBS Studio, Loom

### Script (2-3 minutes):
1. Show landing page
2. Sign up new account
3. Complete sponsor onboarding
4. View dashboard with matches
5. Show fit score details
6. Send intro request
7. Show admin panel (if admin account)

### Upload:
- YouTube (unlisted)
- Google Drive (public link)
- Add link to README

---

## Final Submission

### 1. Update README
- [ ] Live demo links added
- [ ] Demo video link (if created)
- [ ] Screenshots added (optional)
- [ ] AI acknowledgment present

### 2. Git Commit
```bash
git add .
git commit -m "docs: Final updates for hackathon submission"
git push origin main
```

### 3. Submit Links
Submit to hackathon:
- GitHub repo: `https://github.com/YOUR_USERNAME/SponsorMatch`
- Live demo: `https://your-app.vercel.app`
- Video: `https://youtube.com/...` or `https://drive.google.com/...`

### 4. Deadline Check
- [ ] Submitted before 05:30 PM
- [ ] All links working
- [ ] Repo is public
- [ ] README is complete

---

## Troubleshooting Deployment

### Backend not responding
1. Check Render logs for errors
2. Verify all environment variables set
3. Test Supabase connection
4. Check CORS settings

### Scoring service not working
1. Check Docker build logs
2. Verify PORT is set to 8000
3. Test `/health` endpoint
4. Check backend is using correct URL

### Frontend errors
1. Check Vercel function logs
2. Verify API_URL environment variable
3. Test API endpoints directly
4. Check browser console

### Database errors
1. Verify schema was run completely
2. Check RLS policies are enabled
3. Test direct connection from Supabase dashboard
4. Verify service_role key is correct

---

## Continuous Deployment

After initial deployment, any push to `main` branch will:
- ✅ Auto-deploy backend on Render
- ✅ Auto-deploy scoring service on Render
- ✅ Auto-deploy frontend on Vercel

```bash
# Make changes
git add .
git commit -m "feat: Add new feature"
git push origin main

# Services auto-deploy in 2-5 minutes
```

---

## Cost Monitoring

### Free Tier Limits:
- **Render**: 750 hours/month (services sleep after 15 min inactivity)
- **Vercel**: 100GB bandwidth, 6000 build minutes/month
- **Supabase**: 500MB database, 2GB bandwidth/month

### Keep Services Awake:
Use [UptimeRobot](https://uptimerobot.com) to ping every 5 minutes:
- `https://sponsormatch-backend.onrender.com/health`
- `https://sponsormatch-scoring.onrender.com/health`

---

## Backup & Recovery

### Database Backup:
```sql
-- In Supabase SQL Editor
-- Export all data
SELECT * FROM users;
SELECT * FROM companies;
SELECT * FROM sponsors;
-- etc.
```

### Code Backup:
GitHub already backs up your code. To download:
```bash
git clone https://github.com/YOUR_USERNAME/SponsorMatch.git
```

---

**🎉 Congratulations!** Your app is now live and ready for demo!

For issues, check [DEVELOPMENT.md](./DEVELOPMENT.md) or [DEPLOYMENT.md](./DEPLOYMENT.md).
