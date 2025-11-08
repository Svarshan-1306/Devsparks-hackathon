-- SponsorMatch Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Companies table
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  company_name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  description TEXT,
  website VARCHAR(255),
  location VARCHAR(255),
  employee_count VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Opportunities table
CREATE TABLE opportunities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  audience_size INTEGER,
  audience_demographics TEXT,
  location VARCHAR(255),
  event_date DATE,
  budget_min INTEGER,
  budget_max INTEGER,
  sponsorship_tiers JSONB,
  objectives TEXT[],
  industry VARCHAR(100),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'closed')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Sponsors table
CREATE TABLE sponsors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  brand_name VARCHAR(255) NOT NULL,
  industry VARCHAR(100),
  description TEXT,
  website VARCHAR(255),
  budget_range_min INTEGER,
  budget_range_max INTEGER,
  target_audience TEXT,
  preferred_locations TEXT[],
  preferred_industries TEXT[],
  values TEXT[],
  objectives TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Matches table
CREATE TABLE matches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sponsor_id UUID REFERENCES sponsors(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES opportunities(id) ON DELETE CASCADE,
  fit_score INTEGER CHECK (fit_score >= 0 AND fit_score <= 100),
  score_breakdown JSONB,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(sponsor_id, opportunity_id)
);

-- Intro requests table
CREATE TABLE intro_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id UUID REFERENCES matches(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  message TEXT,
  status VARCHAR(20) DEFAULT 'sent' CHECK (status IN ('sent', 'read', 'replied')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_companies_user_id ON companies(user_id);
CREATE INDEX idx_opportunities_company_id ON opportunities(company_id);
CREATE INDEX idx_opportunities_status ON opportunities(status);
CREATE INDEX idx_sponsors_user_id ON sponsors(user_id);
CREATE INDEX idx_matches_sponsor_id ON matches(sponsor_id);
CREATE INDEX idx_matches_opportunity_id ON matches(opportunity_id);
CREATE INDEX idx_matches_fit_score ON matches(fit_score DESC);
CREATE INDEX idx_intro_requests_match_id ON intro_requests(match_id);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsors ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE intro_requests ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own data" ON users
  FOR SELECT USING (auth.uid()::text = id::text OR EXISTS (
    SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin'
  ));

CREATE POLICY "Users can update their own data" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

CREATE POLICY "Admins can do everything" ON users
  FOR ALL USING (EXISTS (
    SELECT 1 FROM users WHERE id::text = auth.uid()::text AND role = 'admin'
  ));

-- RLS Policies for companies
CREATE POLICY "Anyone can view active companies" ON companies
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own companies" ON companies
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own companies" ON companies
  FOR UPDATE USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own companies" ON companies
  FOR DELETE USING (auth.uid()::text = user_id::text);

-- RLS Policies for opportunities
CREATE POLICY "Anyone can view active opportunities" ON opportunities
  FOR SELECT USING (status = 'active' OR EXISTS (
    SELECT 1 FROM companies WHERE companies.id = opportunities.company_id 
    AND companies.user_id::text = auth.uid()::text
  ));

CREATE POLICY "Company owners can insert opportunities" ON opportunities
  FOR INSERT WITH CHECK (EXISTS (
    SELECT 1 FROM companies WHERE companies.id = company_id 
    AND companies.user_id::text = auth.uid()::text
  ));

CREATE POLICY "Company owners can update opportunities" ON opportunities
  FOR UPDATE USING (EXISTS (
    SELECT 1 FROM companies WHERE companies.id = opportunities.company_id 
    AND companies.user_id::text = auth.uid()::text
  ));

CREATE POLICY "Company owners can delete opportunities" ON opportunities
  FOR DELETE USING (EXISTS (
    SELECT 1 FROM companies WHERE companies.id = opportunities.company_id 
    AND companies.user_id::text = auth.uid()::text
  ));

-- RLS Policies for sponsors
CREATE POLICY "Anyone can view sponsors" ON sponsors
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own sponsors" ON sponsors
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "Users can update their own sponsors" ON sponsors
  FOR UPDATE USING (auth.uid()::text = user_id::text);

CREATE POLICY "Users can delete their own sponsors" ON sponsors
  FOR DELETE USING (auth.uid()::text = user_id::text);

-- RLS Policies for matches
CREATE POLICY "Users can view their matches" ON matches
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM sponsors WHERE sponsors.id = matches.sponsor_id AND sponsors.user_id::text = auth.uid()::text)
    OR EXISTS (
      SELECT 1 FROM opportunities 
      JOIN companies ON companies.id = opportunities.company_id
      WHERE opportunities.id = matches.opportunity_id AND companies.user_id::text = auth.uid()::text
    )
  );

CREATE POLICY "System can insert matches" ON matches
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update match status" ON matches
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM sponsors WHERE sponsors.id = matches.sponsor_id AND sponsors.user_id::text = auth.uid()::text)
    OR EXISTS (
      SELECT 1 FROM opportunities 
      JOIN companies ON companies.id = opportunities.company_id
      WHERE opportunities.id = matches.opportunity_id AND companies.user_id::text = auth.uid()::text
    )
  );

-- RLS Policies for intro_requests
CREATE POLICY "Users can view intro requests" ON intro_requests
  FOR SELECT USING (
    sender_id::text = auth.uid()::text
    OR EXISTS (
      SELECT 1 FROM matches
      JOIN sponsors ON sponsors.id = matches.sponsor_id
      WHERE matches.id = intro_requests.match_id AND sponsors.user_id::text = auth.uid()::text
    )
    OR EXISTS (
      SELECT 1 FROM matches
      JOIN opportunities ON opportunities.id = matches.opportunity_id
      JOIN companies ON companies.id = opportunities.company_id
      WHERE matches.id = intro_requests.match_id AND companies.user_id::text = auth.uid()::text
    )
  );

CREATE POLICY "Users can insert intro requests" ON intro_requests
  FOR INSERT WITH CHECK (sender_id::text = auth.uid()::text);

-- Seed data for demo (2 Sponsors + 1 Company/Client)
-- Note: Budget in ₹ Lakhs (1 lakh = 100,000 INR)
-- Password for all demo accounts: demo123

INSERT INTO users (id, email, password_hash, full_name, role) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'admin@sponsormatch.com', '$2b$10$rKzJJmH5Y5VX8TN7YN6ORO5xYQ3wY5L0pJ9x6ZYvQJq3hF5qUQm5S', 'Admin User', 'admin'),
  ('550e8400-e29b-41d4-a716-446655440002', 'client@startup.com', '$2b$10$rKzJJmH5Y5VX8TN7YN6ORO5xYQ3wY5L0pJ9x6ZYvQJq3hF5qUQm5S', 'Rahul Sharma', 'user'),
  ('550e8400-e29b-41d4-a716-446655440003', 'sponsor1@techcorp.com', '$2b$10$rKzJJmH5Y5VX8TN7YN6ORO5xYQ3wY5L0pJ9x6ZYvQJq3hF5qUQm5S', 'Priya Patel', 'user'),
  ('550e8400-e29b-41d4-a716-446655440004', 'sponsor2@brandhouse.com', '$2b$10$rKzJJmH5Y5VX8TN7YN6ORO5xYQ3wY5L0pJ9x6ZYvQJq3hF5qUQm5S', 'Arjun Mehta', 'user');

-- 1 Company/Client Profile
INSERT INTO companies (id, user_id, company_name, industry, description, website, location, employee_count) VALUES
  ('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002', 'InnovateTech Startup Hub', 'Technology', 'Leading startup incubator and tech event organizer in India with 3000+ attendees annually', 'https://innovatetech.in', 'Bangalore, India', '20-50');

-- Company Opportunity seeking sponsorship
INSERT INTO opportunities (id, company_id, title, description, audience_size, location, budget_min, budget_max, objectives, industry, status) VALUES
  ('770e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'Tech Summit 2025 - Premier Sponsorship', 'Annual tech summit bringing together 3000+ entrepreneurs, developers, and investors. Seeking sponsors for brand visibility and networking opportunities.', 3000, 'Bangalore, India', 600000, 1200000, ARRAY['Brand Awareness', 'Lead Generation', 'Networking'], 'Technology', 'active');

-- 2 Sponsor Profiles (Budget: 6-12 Lakhs)
INSERT INTO sponsors (id, user_id, brand_name, industry, description, website, budget_range_min, budget_range_max, target_audience, preferred_locations, preferred_industries, values, objectives) VALUES
  ('880e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440003', 'TechVision Solutions', 'Technology', 'B2B SaaS company providing enterprise solutions. Looking to sponsor tech events and build brand awareness in the startup ecosystem.', 'https://techvision.in', 600000, 1000000, 'Tech entrepreneurs, developers, startups', ARRAY['Bangalore, India', 'Mumbai, India', 'Delhi, India'], ARRAY['Technology', 'Software', 'Startups'], ARRAY['Innovation', 'Quality', 'Growth'], ARRAY['Brand Awareness', 'Lead Generation', 'Thought Leadership']),
  ('880e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440004', 'BrandHouse Marketing', 'Marketing', 'Full-service marketing agency specializing in event sponsorships and brand activations. Budget: ₹8-12 Lakhs for strategic partnerships.', 'https://brandhouse.co.in', 800000, 1200000, 'Business professionals, entrepreneurs, decision makers', ARRAY['Bangalore, India', 'Pune, India', 'Hyderabad, India'], ARRAY['Technology', 'Business', 'Marketing'], ARRAY['Innovation', 'Creativity', 'Partnership'], ARRAY['Brand Awareness', 'Networking', 'Community Building']);
