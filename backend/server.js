/**
 * SponsorMatch Backend Server
 * Express.js API with JWT authentication, CRUD operations, and AI scoring integration
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const { createClient } = require('@supabase/supabase-js');
const nodemailer = require('nodemailer');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL || 'https://mock.supabase.co',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock-key'
);

// Email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Validation schemas
const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  full_name: z.string().min(2),
  role: z.enum(['user', 'admin']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

const companySchema = z.object({
  company_name: z.string(),
  industry: z.string().optional(),
  description: z.string().optional(),
  website: z.string().optional(),
  location: z.string().optional(),
  employee_count: z.string().optional(),
});

const opportunitySchema = z.object({
  company_id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  audience_size: z.number().optional(),
  audience_demographics: z.string().optional(),
  location: z.string().optional(),
  event_date: z.string().optional(),
  budget_min: z.number().optional(),
  budget_max: z.number().optional(),
  sponsorship_tiers: z.any().optional(),
  objectives: z.array(z.string()).optional(),
  industry: z.string().optional(),
  status: z.enum(['active', 'inactive', 'closed']).optional(),
});

const sponsorSchema = z.object({
  brand_name: z.string(),
  industry: z.string().optional(),
  description: z.string().optional(),
  website: z.string().optional(),
  budget_range_min: z.number().optional(),
  budget_range_max: z.number().optional(),
  target_audience: z.string().optional(),
  preferred_locations: z.array(z.string()).optional(),
  preferred_industries: z.array(z.string()).optional(),
  values: z.array(z.string()).optional(),
  objectives: z.array(z.string()).optional(),
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Admin middleware
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// Helper function to generate JWT
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ==================== AUTH ROUTES ====================

// POST /auth/signup - Register new user
app.post('/auth/signup', async (req, res) => {
  try {
    const validatedData = signupSchema.parse(req.body);
    
    // Check if user exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', validatedData.email)
      .single();

    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const password_hash = await bcrypt.hash(validatedData.password, 10);

    // Create user
    const { data: user, error } = await supabase
      .from('users')
      .insert({
        email: validatedData.email,
        password_hash,
        full_name: validatedData.full_name,
        role: validatedData.role || 'user',
      })
      .select()
      .single();

    if (error) throw error;

    // Generate token
    const token = generateToken(user);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(400).json({ error: error.message });
  }
});

// POST /auth/login - Authenticate user
app.post('/auth/login', async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    // Find user
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', validatedData.email)
      .single();

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const validPassword = await bcrypt.compare(
      validatedData.password,
      user.password_hash
    );

    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        avatar_url: user.avatar_url,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({ error: error.message });
  }
});

// GET /auth/me - Get current user
app.get('/auth/me', authenticateToken, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, full_name, role, avatar_url, created_at')
      .eq('id', req.user.id)
      .single();

    if (error) throw error;

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== COMPANY ROUTES ====================

// GET /companies - Get all companies
app.get('/companies', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ companies: data });
  } catch (error) {
    console.error('Get companies error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /companies - Create company
app.post('/companies', authenticateToken, async (req, res) => {
  try {
    const validatedData = companySchema.parse(req.body);

    const { data, error } = await supabase
      .from('companies')
      .insert({
        ...validatedData,
        user_id: req.user.id,
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ company: data });
  } catch (error) {
    console.error('Create company error:', error);
    res.status(400).json({ error: error.message });
  }
});

// PUT /companies/:id - Update company
app.put('/companies/:id', authenticateToken, async (req, res) => {
  try {
    const validatedData = companySchema.partial().parse(req.body);

    const { data, error } = await supabase
      .from('companies')
      .update(validatedData)
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ company: data });
  } catch (error) {
    console.error('Update company error:', error);
    res.status(400).json({ error: error.message });
  }
});

// DELETE /companies/:id - Delete company
app.delete('/companies/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('companies')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);

    if (error) throw error;
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    console.error('Delete company error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ==================== OPPORTUNITY ROUTES ====================

// GET /opportunities - Get all opportunities
app.get('/opportunities', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('opportunities')
      .select(`
        *,
        company:companies(*)
      `)
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ opportunities: data });
  } catch (error) {
    console.error('Get opportunities error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /opportunities - Create opportunity
app.post('/opportunities', authenticateToken, async (req, res) => {
  try {
    const validatedData = opportunitySchema.parse(req.body);

    const { data, error } = await supabase
      .from('opportunities')
      .insert(validatedData)
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ opportunity: data });
  } catch (error) {
    console.error('Create opportunity error:', error);
    res.status(400).json({ error: error.message });
  }
});

// PUT /opportunities/:id - Update opportunity
app.put('/opportunities/:id', authenticateToken, async (req, res) => {
  try {
    const validatedData = opportunitySchema.partial().parse(req.body);

    const { data, error } = await supabase
      .from('opportunities')
      .update(validatedData)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ opportunity: data });
  } catch (error) {
    console.error('Update opportunity error:', error);
    res.status(400).json({ error: error.message });
  }
});

// DELETE /opportunities/:id - Delete opportunity
app.delete('/opportunities/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('opportunities')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Opportunity deleted successfully' });
  } catch (error) {
    console.error('Delete opportunity error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ==================== SPONSOR ROUTES ====================

// GET /sponsors - Get all sponsors
app.get('/sponsors', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('sponsors')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ sponsors: data });
  } catch (error) {
    console.error('Get sponsors error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /sponsors - Create sponsor
app.post('/sponsors', authenticateToken, async (req, res) => {
  try {
    const validatedData = sponsorSchema.parse(req.body);

    const { data, error } = await supabase
      .from('sponsors')
      .insert({
        ...validatedData,
        user_id: req.user.id,
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ sponsor: data });
  } catch (error) {
    console.error('Create sponsor error:', error);
    res.status(400).json({ error: error.message });
  }
});

// PUT /sponsors/:id - Update sponsor
app.put('/sponsors/:id', authenticateToken, async (req, res) => {
  try {
    const validatedData = sponsorSchema.partial().parse(req.body);

    const { data, error } = await supabase
      .from('sponsors')
      .update(validatedData)
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ sponsor: data });
  } catch (error) {
    console.error('Update sponsor error:', error);
    res.status(400).json({ error: error.message });
  }
});

// DELETE /sponsors/:id - Delete sponsor
app.delete('/sponsors/:id', authenticateToken, async (req, res) => {
  try {
    const { error } = await supabase
      .from('sponsors')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);

    if (error) throw error;
    res.json({ message: 'Sponsor deleted successfully' });
  } catch (error) {
    console.error('Delete sponsor error:', error);
    res.status(400).json({ error: error.message });
  }
});

// ==================== SCORING & MATCHING ROUTES ====================

// POST /score - Calculate fit score (proxy to Python service)
app.post('/score', async (req, res) => {
  try {
    const { sponsor, opportunity } = req.body;

    if (!sponsor || !opportunity) {
      return res.status(400).json({ error: 'Sponsor and opportunity required' });
    }

    const response = await axios.post(
      `${process.env.SCORING_SERVICE_URL}/score`,
      { sponsor, opportunity }
    );

    res.json(response.data);
  } catch (error) {
    console.error('Scoring error:', error.message);
    res.status(500).json({ error: 'Scoring service unavailable' });
  }
});

// GET /matches - Get matches for current user
app.get('/matches', authenticateToken, async (req, res) => {
  try {
    // Get user's sponsors or companies
    const { data: sponsors } = await supabase
      .from('sponsors')
      .select('id')
      .eq('user_id', req.user.id);

    const { data: companies } = await supabase
      .from('companies')
      .select('id')
      .eq('user_id', req.user.id);

    let matches = [];

    // Get matches for sponsors
    if (sponsors && sponsors.length > 0) {
      const sponsorIds = sponsors.map(s => s.id);
      const { data: sponsorMatches } = await supabase
        .from('matches')
        .select(`
          *,
          sponsor:sponsors(*),
          opportunity:opportunities(*, company:companies(*))
        `)
        .in('sponsor_id', sponsorIds)
        .order('fit_score', { ascending: false });
      
      matches = [...matches, ...(sponsorMatches || [])];
    }

    // Get matches for opportunities
    if (companies && companies.length > 0) {
      const { data: opportunities } = await supabase
        .from('opportunities')
        .select('id')
        .in('company_id', companies.map(c => c.id));

      if (opportunities && opportunities.length > 0) {
        const opportunityIds = opportunities.map(o => o.id);
        const { data: companyMatches } = await supabase
          .from('matches')
          .select(`
            *,
            sponsor:sponsors(*),
            opportunity:opportunities(*, company:companies(*))
          `)
          .in('opportunity_id', opportunityIds)
          .order('fit_score', { ascending: false });
        
        matches = [...matches, ...(companyMatches || [])];
      }
    }

    res.json({ matches });
  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /matches/generate - Generate matches for a sponsor or opportunity
app.post('/matches/generate', authenticateToken, async (req, res) => {
  try {
    const { sponsor_id, opportunity_id } = req.body;

    if (sponsor_id) {
      // Generate matches for this sponsor with all opportunities
      const { data: sponsor } = await supabase
        .from('sponsors')
        .select('*')
        .eq('id', sponsor_id)
        .single();

      const { data: opportunities } = await supabase
        .from('opportunities')
        .select('*')
        .eq('status', 'active');

      const matches = [];
      for (const opp of opportunities) {
        try {
          const scoreResponse = await axios.post(
            `${process.env.SCORING_SERVICE_URL}/score`,
            { sponsor, opportunity: opp }
          );

          const { data: match } = await supabase
            .from('matches')
            .upsert({
              sponsor_id,
              opportunity_id: opp.id,
              fit_score: scoreResponse.data.score,
              score_breakdown: scoreResponse.data.breakdown,
            })
            .select()
            .single();

          matches.push(match);
        } catch (err) {
          console.error('Match generation error:', err.message);
        }
      }

      res.json({ matches, count: matches.length });
    } else if (opportunity_id) {
      // Generate matches for this opportunity with all sponsors
      const { data: opportunity } = await supabase
        .from('opportunities')
        .select('*')
        .eq('id', opportunity_id)
        .single();

      const { data: sponsors } = await supabase
        .from('sponsors')
        .select('*');

      const matches = [];
      for (const sponsor of sponsors) {
        try {
          const scoreResponse = await axios.post(
            `${process.env.SCORING_SERVICE_URL}/score`,
            { sponsor, opportunity }
          );

          const { data: match } = await supabase
            .from('matches')
            .upsert({
              sponsor_id: sponsor.id,
              opportunity_id,
              fit_score: scoreResponse.data.score,
              score_breakdown: scoreResponse.data.breakdown,
            })
            .select()
            .single();

          matches.push(match);
        } catch (err) {
          console.error('Match generation error:', err.message);
        }
      }

      res.json({ matches, count: matches.length });
    } else {
      res.status(400).json({ error: 'sponsor_id or opportunity_id required' });
    }
  } catch (error) {
    console.error('Generate matches error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== INTRO REQUEST ROUTES ====================

// POST /intro - Send intro request email
app.post('/intro', authenticateToken, async (req, res) => {
  try {
    const { match_id, message } = req.body;

    // Get match details
    const { data: match } = await supabase
      .from('matches')
      .select(`
        *,
        sponsor:sponsors(*, user:users(*)),
        opportunity:opportunities(*, company:companies(*, user:users(*)))
      `)
      .eq('id', match_id)
      .single();

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Create intro request
    const { data: introRequest } = await supabase
      .from('intro_requests')
      .insert({
        match_id,
        sender_id: req.user.id,
        message,
      })
      .select()
      .single();

    // Send email (simplified - in production use proper templates)
    const recipientEmail = match.sponsor.user.email !== req.user.email
      ? match.sponsor.user.email
      : match.opportunity.company.user.email;

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: recipientEmail,
      subject: `SponsorMatch: New Introduction Request`,
      html: `
        <h2>You have a new introduction request!</h2>
        <p><strong>From:</strong> ${req.user.email}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Fit Score:</strong> ${match.fit_score}/100</p>
        <p>Log in to SponsorMatch to view details and respond.</p>
      `,
    });

    res.json({
      message: 'Intro request sent successfully',
      introRequest,
    });
  } catch (error) {
    console.error('Intro request error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== ADMIN ROUTES ====================

// GET /admin/users - Get all users (admin only)
app.get('/admin/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, email, full_name, role, created_at')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ users: data });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: error.message });
  }
});

// PUT /admin/users/:id - Update user role (admin only)
app.put('/admin/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    const { data, error } = await supabase
      .from('users')
      .update({ role })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ user: data });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(400).json({ error: error.message });
  }
});

// DELETE /admin/users/:id - Delete user (admin only)
app.delete('/admin/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(400).json({ error: error.message });
  }
});

// GET /admin/stats - Get platform statistics (admin only)
app.get('/admin/stats', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { count: userCount } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });

    const { count: companyCount } = await supabase
      .from('companies')
      .select('*', { count: 'exact', head: true });

    const { count: sponsorCount } = await supabase
      .from('sponsors')
      .select('*', { count: 'exact', head: true });

    const { count: opportunityCount } = await supabase
      .from('opportunities')
      .select('*', { count: 'exact', head: true });

    const { count: matchCount } = await supabase
      .from('matches')
      .select('*', { count: 'exact', head: true });

    res.json({
      stats: {
        users: userCount,
        companies: companyCount,
        sponsors: sponsorCount,
        opportunities: opportunityCount,
        matches: matchCount,
      },
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== MESSAGING ROUTES ====================

// GET /conversations - Get all conversations for current user
app.get('/conversations', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('conversations')
      .select(`
        *,
        participant_1_user:users!conversations_participant_1_fkey(id, email, full_name, avatar_url),
        participant_2_user:users!conversations_participant_2_fkey(id, email, full_name, avatar_url)
      `)
      .or(`participant_1.eq.${req.user.id},participant_2.eq.${req.user.id}`)
      .order('last_message_at', { ascending: false });

    if (error) throw error;
    
    // Format conversations with other user info
    const conversations = data.map(conv => {
      const otherUser = conv.participant_1 === req.user.id 
        ? conv.participant_2_user 
        : conv.participant_1_user;
      
      return {
        ...conv,
        other_user: otherUser
      };
    });

    res.json({ conversations });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /conversations/:userId - Get or create conversation with a user
app.get('/conversations/:userId', authenticateToken, async (req, res) => {
  try {
    const otherUserId = req.params.userId;
    
    // Check if conversation exists
    const { data: existing } = await supabase
      .from('conversations')
      .select('*')
      .or(`and(participant_1.eq.${req.user.id},participant_2.eq.${otherUserId}),and(participant_1.eq.${otherUserId},participant_2.eq.${req.user.id})`)
      .single();

    if (existing) {
      return res.json({ conversation: existing });
    }

    // Create new conversation
    const { data, error } = await supabase
      .from('conversations')
      .insert({
        participant_1: req.user.id,
        participant_2: otherUserId
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json({ conversation: data });
  } catch (error) {
    console.error('Get/create conversation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /messages/:conversationId - Get all messages in a conversation
app.get('/messages/:conversationId', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:users!messages_sender_id_fkey(id, email, full_name, avatar_url)
      `)
      .eq('conversation_id', req.params.conversationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    
    // Mark messages as read
    await supabase
      .from('messages')
      .update({ read: true })
      .eq('conversation_id', req.params.conversationId)
      .eq('receiver_id', req.user.id)
      .eq('read', false);

    res.json({ messages: data });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /messages - Send a message
app.post('/messages', authenticateToken, async (req, res) => {
  try {
    const { conversation_id, receiver_id, message_text } = req.body;

    if (!conversation_id || !receiver_id || !message_text) {
      return res.status(400).json({ error: 'conversation_id, receiver_id, and message_text required' });
    }

    const { data, error } = await supabase
      .from('messages')
      .insert({
        conversation_id,
        sender_id: req.user.id,
        receiver_id,
        message_text
      })
      .select(`
        *,
        sender:users!messages_sender_id_fkey(id, email, full_name, avatar_url)
      `)
      .single();

    if (error) throw error;
    res.status(201).json({ message: data });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(400).json({ error: error.message });
  }
});

// GET /messages/unread/count - Get unread message count
app.get('/messages/unread/count', authenticateToken, async (req, res) => {
  try {
    const { count, error } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true })
      .eq('receiver_id', req.user.id)
      .eq('read', false);

    if (error) throw error;
    res.json({ unread_count: count });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 SponsorMatch Backend API running on port ${PORT}`);
});
