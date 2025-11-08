# SponsorMatch - Deployment Guide

## 🚀 Deployment Instructions

### Prerequisites
- GitHub account
- Supabase account
- Render account
- Vercel account

### Step 1: Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run `database/schema.sql`
3. Navigate to Settings > API
4. Copy your:
   - Project URL
   - Anon/Public key
   - Service Role key (for backend only)

### Step 2: Deploy Backend to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: sponsormatch-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

6. Add Environment Variables:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_service_key
   JWT_SECRET=your_random_secret_key
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   SCORING_SERVICE_URL=https://sponsormatch-scoring.onrender.com
   PORT=5000
   NODE_ENV=production
   ```

7. Click "Create Web Service"
8. Copy your backend URL (e.g., `https://sponsormatch-backend.onrender.com`)

### Step 3: Deploy Scoring Service to Render

1. In Render, click "New +" → "Web Service"
2. Connect same GitHub repository
3. Configure:
   - **Name**: sponsormatch-scoring
   - **Root Directory**: scoring-service
   - **Environment**: Docker
   - **Plan**: Free

4. Add Environment Variable:
   ```
   PORT=8000
   ```

5. Click "Create Web Service"
6. Copy your scoring service URL

### Step 4: Update Backend Environment

1. Go back to your backend service on Render
2. Update `SCORING_SERVICE_URL` with the actual scoring service URL
3. Save and redeploy

### Step 5: Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_API_URL=https://sponsormatch-backend.onrender.com
   ```

6. Click "Deploy"
7. Your app will be live at `https://your-project.vercel.app`

### Step 6: Enable CORS (Important!)

The backend automatically allows all origins. In production, update the CORS configuration in `backend/server.js`:

```javascript
app.use(cors({
  origin: 'https://your-frontend-url.vercel.app',
  credentials: true
}));
```

### Step 7: Test Your Deployment

1. Visit your Vercel URL
2. Create an account
3. Complete onboarding (company or sponsor)
4. Check dashboard for matches
5. Send an intro request

## 🔧 Troubleshooting

### Backend not responding
- Check Render logs
- Verify environment variables
- Ensure Supabase connection works

### Scoring service errors
- Check Docker build logs
- Verify PORT environment variable
- Test `/health` endpoint

### Frontend errors
- Check browser console
- Verify API_URL points to backend
- Check Supabase keys are correct

### No matches appearing
- Ensure seed data was loaded
- Check backend `/matches` endpoint
- Verify scoring service is running

## 📊 Monitoring

### Render
- View logs: Service → Logs tab
- Check metrics: Service → Metrics tab

### Vercel
- View deployment logs: Deployment → Logs
- Monitor analytics: Analytics tab

## 🔄 Continuous Deployment

Both Render and Vercel automatically deploy when you push to your main branch:

1. Make changes locally
2. Commit: `git commit -m "your message"`
3. Push: `git push origin main`
4. Services will auto-deploy

## 💰 Cost Optimization

**Free Tier Limits:**
- Render: Services sleep after 15 min of inactivity
- Vercel: 100GB bandwidth, 100 GB-hrs compute
- Supabase: 500MB database, 2GB bandwidth

**To keep services awake:**
- Use a ping service (e.g., UptimeRobot)
- Upgrade to paid plans ($7-21/month)

## 🎯 Production Checklist

- [ ] Database schema deployed
- [ ] Seed data loaded
- [ ] Backend deployed and responding
- [ ] Scoring service deployed
- [ ] Frontend deployed
- [ ] All environment variables set
- [ ] CORS configured properly
- [ ] Email service working
- [ ] Test full user flow
- [ ] README updated with live links
- [ ] Demo video recorded

## 🔐 Security Notes

1. Never commit `.env` files
2. Use strong JWT secrets
3. Enable Supabase RLS policies
4. Use HTTPS only in production
5. Rotate API keys regularly

---

**Need help?** Check the main README.md for support information.
