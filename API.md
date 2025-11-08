# SponsorMatch API Documentation

## Base URLs
- **Local Development**: `http://localhost:5000`
- **Production**: `https://sponsormatch-api.onrender.com`

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Auth Endpoints

### POST /auth/signup
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "full_name": "John Doe",
  "role": "user" // optional, defaults to "user"
}
```

**Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "user"
  }
}
```

### POST /auth/login
Authenticate existing user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "user",
    "avatar_url": null
  }
}
```

### GET /auth/me
Get current authenticated user details.

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "role": "user",
    "avatar_url": null,
    "created_at": "2025-11-08T10:00:00Z"
  }
}
```

---

## Company Endpoints

### GET /companies
Get all companies.

**Response (200):**
```json
{
  "companies": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "company_name": "Acme Tech Conference",
      "industry": "Technology",
      "description": "Annual tech conference",
      "website": "https://acmetech.com",
      "location": "San Francisco, CA",
      "employee_count": "50-100",
      "created_at": "2025-11-08T10:00:00Z"
    }
  ]
}
```

### POST /companies
Create a new company profile.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "company_name": "Tech Startup Inc",
  "industry": "Technology",
  "description": "Innovative tech startup",
  "website": "https://techstartup.com",
  "location": "New York, NY",
  "employee_count": "10-50"
}
```

**Response (201):**
```json
{
  "company": {
    "id": "uuid",
    "user_id": "uuid",
    "company_name": "Tech Startup Inc",
    "industry": "Technology",
    // ... other fields
  }
}
```

### PUT /companies/:id
Update company profile.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:** (all fields optional)
```json
{
  "company_name": "Updated Company Name",
  "description": "Updated description"
}
```

### DELETE /companies/:id
Delete company profile.

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "message": "Company deleted successfully"
}
```

---

## Opportunity Endpoints

### GET /opportunities
Get all active opportunities.

**Response (200):**
```json
{
  "opportunities": [
    {
      "id": "uuid",
      "company_id": "uuid",
      "title": "Tech Conference 2025 - Platinum Sponsorship",
      "description": "Premier sponsorship opportunity",
      "audience_size": 5000,
      "location": "San Francisco, CA",
      "budget_min": 50000,
      "budget_max": 100000,
      "objectives": ["Brand Awareness", "Lead Generation"],
      "industry": "Technology",
      "status": "active",
      "company": {
        "id": "uuid",
        "company_name": "Acme Tech Conference"
      }
    }
  ]
}
```

### POST /opportunities
Create a new sponsorship opportunity.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "company_id": "uuid",
  "title": "Annual Tech Summit 2025",
  "description": "Largest tech summit in the region",
  "audience_size": 10000,
  "audience_demographics": "Tech professionals, CTOs, developers",
  "location": "Austin, TX",
  "event_date": "2025-09-15",
  "budget_min": 25000,
  "budget_max": 75000,
  "objectives": ["Brand Awareness", "Networking"],
  "industry": "Technology",
  "status": "active"
}
```

**Response (201):**
```json
{
  "opportunity": {
    "id": "uuid",
    // ... all fields
  }
}
```

### PUT /opportunities/:id
Update opportunity.

**Headers:** `Authorization: Bearer TOKEN`

### DELETE /opportunities/:id
Delete opportunity.

**Headers:** `Authorization: Bearer TOKEN`

---

## Sponsor Endpoints

### GET /sponsors
Get all sponsors.

**Response (200):**
```json
{
  "sponsors": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "brand_name": "TechBrand Solutions",
      "industry": "Technology",
      "budget_range_min": 30000,
      "budget_range_max": 80000,
      "preferred_locations": ["San Francisco, CA", "New York, NY"],
      "preferred_industries": ["Technology", "Software"],
      "objectives": ["Brand Awareness", "Lead Generation"]
    }
  ]
}
```

### POST /sponsors
Create sponsor profile.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "brand_name": "My Brand",
  "industry": "Technology",
  "description": "Leading software company",
  "website": "https://mybrand.com",
  "budget_range_min": 50000,
  "budget_range_max": 150000,
  "target_audience": "Developers and tech enthusiasts",
  "preferred_locations": ["San Francisco, CA"],
  "preferred_industries": ["Technology"],
  "values": ["Innovation", "Quality"],
  "objectives": ["Brand Awareness"]
}
```

### PUT /sponsors/:id
Update sponsor profile.

**Headers:** `Authorization: Bearer TOKEN`

### DELETE /sponsors/:id
Delete sponsor profile.

**Headers:** `Authorization: Bearer TOKEN`

---

## Scoring & Matching Endpoints

### POST /score
Calculate fit score between sponsor and opportunity.

**Request Body:**
```json
{
  "sponsor": {
    "brand_name": "Tech Corp",
    "industry": "Technology",
    "budget_range_min": 50000,
    "budget_range_max": 100000,
    "target_audience": "Tech professionals",
    "preferred_locations": ["San Francisco, CA"],
    "preferred_industries": ["Technology"],
    "objectives": ["Brand Awareness"],
    "values": ["Innovation"]
  },
  "opportunity": {
    "title": "Tech Conference 2025",
    "description": "Annual tech conference",
    "industry": "Technology",
    "location": "San Francisco, CA",
    "budget_min": 60000,
    "budget_max": 90000,
    "audience_size": 5000,
    "objectives": ["Brand Awareness"]
  }
}
```

**Response (200):**
```json
{
  "score": 87,
  "breakdown": {
    "audience": 25.0,
    "industry": 25.0,
    "geography": 15.0,
    "budget": 15.0,
    "objectives": 10.0,
    "values": 5.0
  },
  "reasons": [
    "Audience: Large audience (5000+) - excellent reach",
    "Industry: Perfect industry match: technology",
    "Location: Preferred location: San Francisco, CA",
    "Budget: Excellent budget alignment",
    "Objectives: Shared objectives: brand awareness",
    "Values: Shared value: innovation"
  ]
}
```

### GET /matches
Get all matches for the authenticated user.

**Headers:** `Authorization: Bearer TOKEN`

**Response (200):**
```json
{
  "matches": [
    {
      "id": "uuid",
      "sponsor_id": "uuid",
      "opportunity_id": "uuid",
      "fit_score": 87,
      "score_breakdown": {
        "audience": 25.0,
        "industry": 25.0,
        "geography": 15.0,
        "budget": 15.0,
        "objectives": 10.0,
        "values": 5.0
      },
      "status": "pending",
      "sponsor": {
        "id": "uuid",
        "brand_name": "TechBrand Solutions"
      },
      "opportunity": {
        "id": "uuid",
        "title": "Tech Conference 2025",
        "company": {
          "company_name": "Acme Tech Conference"
        }
      }
    }
  ]
}
```

### POST /matches/generate
Generate matches for a sponsor or opportunity.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "sponsor_id": "uuid"  // OR "opportunity_id": "uuid"
}
```

**Response (200):**
```json
{
  "matches": [
    // ... array of generated matches
  ],
  "count": 5
}
```

---

## Intro Request Endpoints

### POST /intro
Send introduction request via email.

**Headers:** `Authorization: Bearer TOKEN`

**Request Body:**
```json
{
  "match_id": "uuid",
  "message": "I'm interested in this sponsorship opportunity. Let's connect!"
}
```

**Response (200):**
```json
{
  "message": "Intro request sent successfully",
  "introRequest": {
    "id": "uuid",
    "match_id": "uuid",
    "sender_id": "uuid",
    "message": "...",
    "status": "sent",
    "created_at": "2025-11-08T10:00:00Z"
  }
}
```

---

## Admin Endpoints

All admin endpoints require `role: 'admin'`.

### GET /admin/users
Get all users (admin only).

**Headers:** `Authorization: Bearer ADMIN_TOKEN`

**Response (200):**
```json
{
  "users": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe",
      "role": "user",
      "created_at": "2025-11-08T10:00:00Z"
    }
  ]
}
```

### PUT /admin/users/:id
Update user role (admin only).

**Headers:** `Authorization: Bearer ADMIN_TOKEN`

**Request Body:**
```json
{
  "role": "admin"
}
```

### DELETE /admin/users/:id
Delete user (admin only).

**Headers:** `Authorization: Bearer ADMIN_TOKEN`

### GET /admin/stats
Get platform statistics (admin only).

**Headers:** `Authorization: Bearer ADMIN_TOKEN`

**Response (200):**
```json
{
  "stats": {
    "users": 150,
    "companies": 45,
    "sponsors": 60,
    "opportunities": 75,
    "matches": 320
  }
}
```

---

## Health Check

### GET /health
Check API health status.

**Response (200):**
```json
{
  "status": "ok",
  "timestamp": "2025-11-08T10:00:00.000Z"
}
```

---

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request
```json
{
  "error": "Validation error message"
}
```

### 401 Unauthorized
```json
{
  "error": "Access token required"
}
```

### 403 Forbidden
```json
{
  "error": "Admin access required"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per user

---

## CORS

CORS is enabled for all origins in development. In production, configure specific origins:

```javascript
app.use(cors({
  origin: 'https://your-frontend-url.vercel.app',
  credentials: true
}));
```

---

## Testing with cURL

### Create account
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","full_name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get matches
```bash
curl http://localhost:5000/matches \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Postman Collection

Import this JSON into Postman for quick testing:

[Download Collection](https://www.postman.com/downloads/)

Or use the endpoints documented above to create your own collection.

---

## WebSocket Support

Currently not implemented. Future versions may include real-time notifications via WebSockets.

---

For more information, see the main [README.md](./README.md).
