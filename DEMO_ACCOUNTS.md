# 🎯 Demo Accounts & Profiles

## Overview
The database is pre-configured with **2 Sponsor profiles** and **1 Company/Client profile** for testing.

---

## 👥 Demo User Accounts

### 1️⃣ Admin Account
- **Email**: `admin@sponsormatch.com`
- **Password**: `demo123`
- **Role**: Administrator
- **Access**: Full system access, can view all users and data

---

### 2️⃣ Company/Client Profile (Seeking Sponsorship)
- **Email**: `client@startup.com`
- **Password**: `demo123`
- **Name**: Rahul Sharma
- **Role**: Company Owner

**Company Details:**
- **Company Name**: InnovateTech Startup Hub
- **Industry**: Technology
- **Location**: Bangalore, India
- **Description**: Leading startup incubator and tech event organizer in India with 3000+ attendees annually
- **Employees**: 20-50
- **Website**: https://innovatetech.in

**Opportunity Listed:**
- **Title**: Tech Summit 2025 - Premier Sponsorship
- **Description**: Annual tech summit bringing together 3000+ entrepreneurs, developers, and investors
- **Audience Size**: 3,000 attendees
- **Budget Range**: ₹6-12 Lakhs (₹600,000 - ₹1,200,000)
- **Objectives**: Brand Awareness, Lead Generation, Networking
- **Status**: Active

---

### 3️⃣ Sponsor Profile #1 (Budget: ₹6-10 Lakhs)
- **Email**: `sponsor1@techcorp.com`
- **Password**: `demo123`
- **Name**: Priya Patel
- **Role**: Sponsor

**Sponsor Details:**
- **Brand Name**: TechVision Solutions
- **Industry**: Technology
- **Description**: B2B SaaS company providing enterprise solutions. Looking to sponsor tech events and build brand awareness in the startup ecosystem.
- **Website**: https://techvision.in
- **Budget Range**: ₹6-10 Lakhs (₹600,000 - ₹1,000,000)
- **Target Audience**: Tech entrepreneurs, developers, startups
- **Preferred Locations**: Bangalore, Mumbai, Delhi (India)
- **Preferred Industries**: Technology, Software, Startups
- **Values**: Innovation, Quality, Growth
- **Objectives**: Brand Awareness, Lead Generation, Thought Leadership

---

### 4️⃣ Sponsor Profile #2 (Budget: ₹8-12 Lakhs)
- **Email**: `sponsor2@brandhouse.com`
- **Password**: `demo123`
- **Name**: Arjun Mehta
- **Role**: Sponsor

**Sponsor Details:**
- **Brand Name**: BrandHouse Marketing
- **Industry**: Marketing
- **Description**: Full-service marketing agency specializing in event sponsorships and brand activations. Budget: ₹8-12 Lakhs for strategic partnerships.
- **Website**: https://brandhouse.co.in
- **Budget Range**: ₹8-12 Lakhs (₹800,000 - ₹1,200,000)
- **Target Audience**: Business professionals, entrepreneurs, decision makers
- **Preferred Locations**: Bangalore, Pune, Hyderabad (India)
- **Preferred Industries**: Technology, Business, Marketing
- **Values**: Innovation, Creativity, Partnership
- **Objectives**: Brand Awareness, Networking, Community Building

---

## 💰 Budget Information

All budgets are in **Indian Rupees (INR)**:
- **1 Lakh** = ₹100,000
- **6 Lakhs** = ₹600,000
- **12 Lakhs** = ₹1,200,000

### Budget Ranges:
- **Company Opportunity**: ₹6-12 Lakhs
- **Sponsor 1 (TechVision)**: ₹6-10 Lakhs ✅ Perfect Match
- **Sponsor 2 (BrandHouse)**: ₹8-12 Lakhs ✅ Perfect Match

Both sponsors have budgets that align with the company's sponsorship opportunity!

---

## 🎯 Expected AI Matching

When you run the system, the AI should generate high-score matches between:

1. **TechVision Solutions** ↔️ **Tech Summit 2025**
   - Budget alignment: ✅ (6-10L fits 6-12L range)
   - Industry match: ✅ (Both Technology)
   - Location match: ✅ (Both Bangalore)
   - Expected Score: **85-95%**

2. **BrandHouse Marketing** ↔️ **Tech Summit 2025**
   - Budget alignment: ✅ (8-12L fits 6-12L perfectly)
   - Industry overlap: ✅ (Marketing + Technology)
   - Location match: ✅ (Both Bangalore)
   - Expected Score: **80-90%**

---

## 🔐 How to Use These Accounts

### Option 1: Login with Demo Accounts
1. Go to http://localhost:3000/login
2. Use any of the email/password combinations above
3. Explore the pre-configured profiles

### Option 2: Create New Accounts
1. Go to http://localhost:3000
2. Choose "I'm a Company" or "I'm a Sponsor"
3. Sign up with your own email
4. Complete onboarding with your own data

---

## 📊 Testing Flow

### As Company (client@startup.com):
1. Login → View dashboard
2. See your opportunity: "Tech Summit 2025"
3. View AI-generated matches with both sponsors
4. Send intro requests to sponsors
5. Start conversations via Messages

### As Sponsor 1 (sponsor1@techcorp.com):
1. Login → View dashboard
2. See your brand: "TechVision Solutions"
3. View matched opportunities
4. Respond to intro requests
5. Chat with companies via Messages

### As Sponsor 2 (sponsor2@brandhouse.com):
1. Login → View dashboard
2. See your brand: "BrandHouse Marketing"
3. View matched opportunities
4. Evaluate sponsorship opportunities
5. Communicate with event organizers

### As Admin (admin@sponsormatch.com):
1. Login → Access admin panel
2. View all users, companies, sponsors
3. Monitor matches and system stats
4. Manage the platform

---

## 🚀 Quick Start Commands

### Run the Database Schema:
```sql
-- In Supabase SQL Editor:
-- 1. Copy and run: database/schema.sql
-- 2. Copy and run: database/messages_schema.sql
```

### Test Demo Accounts:
```bash
# Backend should be running on port 5000
# Frontend should be running on port 3000
# Then just login with any demo account!
```

---

## 💡 Notes

- All passwords are `demo123` for easy testing
- Budgets are in Indian Rupees (₹)
- All profiles are India-focused (Bangalore, Mumbai, etc.)
- The AI matching algorithm will automatically create matches
- You can create additional accounts through the signup flow
- Demo accounts will be available after running `schema.sql`

---

## ⚠️ Important

**Before using these accounts**, make sure you've:
1. ✅ Run `database/schema.sql` in Supabase
2. ✅ Run `database/messages_schema.sql` in Supabase
3. ✅ Backend server is running (port 5000)
4. ✅ Frontend server is running (port 3000)

Without running the database schemas first, the accounts won't exist!
