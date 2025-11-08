# SponsorMatch - Local Development Guide

## Quick Start

### Option 1: Using Setup Script (Recommended)

**Windows (PowerShell):**
```powershell
.\setup.ps1
```

**Mac/Linux (Bash):**
```bash
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

#### 1. Install Backend Dependencies
```bash
cd backend
npm install
cd ..
```

#### 2. Install Frontend Dependencies
```bash
cd frontend
npm install
cd ..
```

#### 3. Install Scoring Service Dependencies
```bash
cd scoring-service
pip install -r requirements.txt
cd ..
```

## Database Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for project provisioning

### 2. Run Schema
1. Navigate to SQL Editor in Supabase dashboard
2. Copy contents of `database/schema.sql`
3. Paste and run the SQL
4. Verify tables are created

### 3. Get API Keys
1. Go to Settings > API
2. Copy:
   - Project URL
   - anon/public key (for frontend)
   - service_role key (for backend)

## Environment Configuration

### Backend (.env)
Create `backend/.env`:
```env
SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
SUPABASE_KEY=your_service_role_key_here
JWT_SECRET=your_random_secret_at_least_32_chars
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
SCORING_SERVICE_URL=http://localhost:8000
PORT=5000
```

#### Getting Gmail App Password:
1. Go to Google Account Settings
2. Security > 2-Step Verification
3. App passwords > Generate
4. Copy the 16-character password

### Frontend (.env.local)
Create `frontend/.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Scoring Service (.env)
Create `scoring-service/.env`:
```env
PORT=8000
```

## Running the Application

You need **3 terminal windows**:

### Terminal 1: Backend API
```bash
cd backend
npm run dev
```
Server runs on http://localhost:5000

### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```
App runs on http://localhost:3000

### Terminal 3: Scoring Service
```bash
cd scoring-service
python main.py
```
Service runs on http://localhost:8000

## Testing the Application

### 1. Test Backend Health
```bash
curl http://localhost:5000/health
```
Should return: `{"status":"ok","timestamp":"..."}`

### 2. Test Scoring Service
```bash
curl http://localhost:8000/health
```
Should return: `{"status":"ok","service":"SponsorMatch Scoring Service"}`

### 3. Test Frontend
Open browser: http://localhost:3000

### 4. Create Test Account
1. Click "Sign Up"
2. Fill in details:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
3. Should redirect to onboarding

### 5. Test Onboarding Flow

**As Company:**
1. Navigate to /onboard/company
2. Fill company details
3. Create opportunity
4. Should redirect to dashboard
5. View matches (if any exist)

**As Sponsor:**
1. Navigate to /onboard/sponsor
2. Fill sponsor profile
3. Select preferences
4. Should auto-generate matches
5. View dashboard with scored opportunities

### 6. Test Scoring
```bash
curl -X POST http://localhost:5000/score \
  -H "Content-Type: application/json" \
  -d '{
    "sponsor": {
      "brand_name": "Tech Corp",
      "industry": "Technology",
      "budget_range_min": 50000,
      "budget_range_max": 100000
    },
    "opportunity": {
      "title": "Tech Conference 2025",
      "industry": "Technology",
      "budget_min": 60000,
      "budget_max": 90000,
      "audience_size": 5000
    }
  }'
```

Should return a fit score with breakdown.

## Common Issues & Solutions

### Backend won't start
**Error:** `Cannot find module 'express'`
**Fix:** 
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend build errors
**Error:** `Module not found: Can't resolve 'next'`
**Fix:**
```bash
cd frontend
rm -rf node_modules package-lock.json .next
npm install
```

### Scoring service errors
**Error:** `ModuleNotFoundError: No module named 'fastapi'`
**Fix:**
```bash
cd scoring-service
pip install --upgrade -r requirements.txt
```

### Database connection errors
**Error:** `Invalid Supabase key`
**Fix:**
1. Verify keys in Supabase dashboard
2. Check `.env` files have correct values
3. Restart backend server

### CORS errors in browser
**Error:** `Access-Control-Allow-Origin`
**Fix:**
1. Backend already has CORS enabled for all origins
2. Verify backend is running on correct port
3. Check `NEXT_PUBLIC_API_URL` in frontend env

### No matches appearing
**Fix:**
1. Ensure seed data was loaded
2. Create test sponsor and opportunity
3. Call `/matches/generate` endpoint:
```bash
curl -X POST http://localhost:5000/matches/generate \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"sponsor_id": "YOUR_SPONSOR_ID"}'
```

## Development Tips

### Hot Reload
- Frontend: Auto-reloads on file changes
- Backend: Uses nodemon for auto-restart
- Scoring: Manually restart after changes

### Database Changes
After modifying schema:
1. Run updated SQL in Supabase
2. Restart backend
3. Clear browser cache

### Testing Email
Use these test SMTP services:
- [Mailtrap](https://mailtrap.io) - Free testing inbox
- [Ethereal](https://ethereal.email) - Fake SMTP

### Debugging

**Backend logs:**
```bash
cd backend
npm run dev
# Watch console for errors
```

**Frontend errors:**
- Open browser DevTools (F12)
- Check Console tab

**Scoring service:**
```bash
cd scoring-service
python main.py
# Watch terminal output
```

### API Testing with Thunder Client/Postman

Import these example requests:

**1. Signup**
```
POST http://localhost:5000/auth/signup
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123",
  "full_name": "Test User"
}
```

**2. Login**
```
POST http://localhost:5000/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**3. Create Company**
```
POST http://localhost:5000/companies
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "company_name": "Test Company",
  "industry": "Technology",
  "description": "Test description"
}
```

## Performance Optimization

### Speed up development:
1. Use fast internet for initial npm install
2. Close unused applications
3. Use SSD for better I/O
4. Allocate more RAM to Docker (if using)

### Reduce build times:
1. Frontend: Use `npm run dev` not `npm run build`
2. Backend: nodemon only watches necessary files
3. Scoring: Keep Python service running

## Next Steps

Once everything works locally:
1. Review code structure
2. Add custom features
3. Enhance UI/UX
4. Deploy to production (see DEPLOYMENT.md)
5. Record demo video

---

**Need help?** Check the main README.md or open an issue on GitHub.
