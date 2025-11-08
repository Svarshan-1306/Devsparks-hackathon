# SponsorMatch 🤝

> **AI Acknowledgment**: This project was built with AI-assisted code generation using GitHub Copilot and ChatGPT to accelerate development and ensure best practices.

## 🚀 Live Demo
- **Frontend**: [Deployed on Vercel](https://sponsormatch.vercel.app)
- **Backend API**: [Deployed on Render](https://sponsormatch-api.onrender.com)
- **AI Scoring Service**: [Deployed on Render](https://sponsormatch-scoring.onrender.com)

## 📹 Demo Video
[Watch Demo Video](#) - Coming soon

## 🧩 Project Overview

SponsorMatch is a web platform that connects companies or event organizers seeking sponsors with brands or investors that align with their audience, budget, and goals. Built for the Indian market with budget ranges in ₹ Lakhs.

### Pre-configured Demo
- **2 Sponsor Profiles**: Budget range ₹6-12 Lakhs
- **1 Company Profile**: Seeking ₹6-12 Lakh sponsorship
- All profiles India-focused (Bangalore, Mumbai, Delhi)
- See `DEMO_ACCOUNTS.md` for login credentials

### Core Features
- 🎯 **Smart Matching**: AI-powered fit score (0-100) based on multiple criteria
- 🔐 **Authentication**: Secure JWT-based auth with bcrypt password hashing
- 👥 **Role-Based Access**: User and Admin roles with different permissions
- 📊 **Dashboard**: Real-time matching results with fit scores
- 💼 **CRUD Operations**: Full management of sponsors, opportunities, and matches
- 💬 **Messaging System**: Direct communication between companies and sponsors
- 📧 **Intro Requests**: Connect sponsors with companies via email
- 🛡️ **Admin Panel**: Comprehensive user and data management

## 🏗️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth + JWT
- **HTTP Client**: Axios
- **Deployment**: Vercel

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT + bcrypt
- **Email**: Nodemailer
- **Validation**: Zod
- **Deployment**: Render

### AI Scoring Service
- **Framework**: Python FastAPI
- **Algorithm**: Weighted multi-criteria scoring
- **Deployment**: Render (Docker)

### Database & Auth
- **Database**: PostgreSQL (Supabase)
- **Auth Provider**: Supabase Auth
- **Security**: Row Level Security (RLS)

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- Supabase account
- Git

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/SponsorMatch.git
cd SponsorMatch
```

### 2. Setup Supabase
1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `database/schema.sql`
3. Enable Row Level Security policies
4. Copy your project URL and anon key

### 3. Environment Variables

#### Frontend (`.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

#### Backend (`.env`)
```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_service_key
JWT_SECRET=your_jwt_secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SCORING_SERVICE_URL=http://localhost:8000
PORT=5000
```

#### Scoring Service (`.env`)
```env
PORT=8000
```

### 4. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd backend
npm install
```

#### Scoring Service
```bash
cd scoring-service
pip install -r requirements.txt
```

### 5. Run Development Servers

#### Terminal 1 - Frontend
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

#### Terminal 2 - Backend
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

#### Terminal 3 - Scoring Service
```bash
cd scoring-service
python main.py
# Runs on http://localhost:8000
```

## 🎯 Scoring Algorithm

The AI scoring service calculates a fit score (0-100) based on weighted criteria:

| Criteria | Weight |
|----------|--------|
| Audience Match | 30% |
| Industry Alignment | 25% |
| Geographic Fit | 15% |
| Budget Range | 15% |
| Objectives | 10% |
| Values | 5% |

## 📱 Features Walkthrough

### For Companies/Event Organizers
1. Sign up and create your profile
2. List sponsorship opportunities with details
3. View matched sponsors with fit scores
4. Send intro requests to interested sponsors

### For Sponsors
1. Sign up and create your sponsorship profile
2. Browse matching opportunities
3. Filter by industry, location, budget
4. Connect with companies via intro requests

### For Admins
1. Manage all users and their roles
2. Moderate opportunities and sponsors
3. View platform analytics
4. Handle disputes and support requests

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Backend (Render)
- Connect GitHub repository
- Add environment variables
- Deploy from `backend` directory

### Scoring Service (Render)
- Connect GitHub repository
- Use Docker deployment
- Deploy from `scoring-service` directory

## 📊 Database Schema

### Tables
- `users` - User accounts with roles
- `sponsors` - Sponsor profiles and preferences
- `companies` - Company profiles
- `opportunities` - Sponsorship opportunities
- `matches` - Generated matches with scores

## 🔐 Security Features
- JWT token-based authentication
- bcrypt password hashing (10 rounds)
- Row Level Security on Supabase
- CORS protection
- Environment variable protection
- SQL injection prevention

## 🎨 Design Principles
- Clean, modern dark-themed UI
- Fully responsive design
- Accessible components
- Intuitive user flows
- Fast loading times

## 📈 Future Enhancements
- Sponsor analytics dashboard
- Advanced search filters
- Email notifications via SendGrid
- Team collaboration features
- Payment integration
- Mobile app

## 🤝 Contributing
This is a hackathon project. Contributions welcome!

## 📄 License
MIT License

## 🏆 Hackathon 2025 Compliance
✅ Full-stack web application  
✅ Authentication with JWT + bcrypt  
✅ Role-based access control  
✅ CRUD operations for all entities  
✅ Profile management  
✅ Dashboard with domain actions  
✅ Admin panel  
✅ Deployed on Vercel + Render + Supabase  
✅ AI scoring microservice  
✅ Public GitHub repository  
✅ Complete README with setup instructions  
✅ AI tool acknowledgment  

---

Built with ❤️ for Hackathon 2025
