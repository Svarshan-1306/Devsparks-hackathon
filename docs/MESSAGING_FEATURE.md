# Messaging Feature Guide

## Overview
The messaging system enables direct communication between companies and sponsors after matches are made.

## How It Works

### 1. Signup Flow (Already Exists)
- **Landing Page** (`/`) → Choose "I'm a Company" or "I'm a Sponsor"
- **Signup** (`/signup`) → Register with email/password
- **Onboarding** (`/onboard/company` or `/onboard/sponsor`) → Complete profile
- Both user types are stored in the same `users` table with different profile data

### 2. Starting a Conversation
- View your matches on the dashboard
- Click "Send Intro" to initiate contact
- This creates a conversation in the database
- Navigate to Messages to continue chatting

### 3. Messaging Interface
- **Location**: `/messages` page
- **Left Panel**: List of all your conversations
- **Right Panel**: Selected conversation with message history
- **Features**:
  - Real-time-like updates (polls every 3 seconds)
  - Read receipts
  - Unread message counts
  - Message timestamps

## Database Schema

### Conversations Table
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY,
  participant_1 UUID REFERENCES users(id),
  participant_2 UUID REFERENCES users(id),
  last_message_at TIMESTAMP,
  created_at TIMESTAMP
)
```

### Messages Table
```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id),
  sender_id UUID REFERENCES users(id),
  receiver_id UUID REFERENCES users(id),
  message_text TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP
)
```

## API Endpoints

### GET /conversations
Returns all conversations for the current user with other user details.

**Response:**
```json
{
  "conversations": [
    {
      "id": "uuid",
      "other_user": {
        "id": "uuid",
        "full_name": "John Doe",
        "email": "john@example.com"
      },
      "last_message_at": "2025-01-08T..."
    }
  ]
}
```

### GET /conversations/:userId
Gets existing conversation with user or creates a new one.

**Response:**
```json
{
  "conversation_id": "uuid",
  "created": false
}
```

### GET /messages/:conversationId
Returns all messages in a conversation and marks them as read.

**Response:**
```json
{
  "messages": [
    {
      "id": "uuid",
      "message_text": "Hello!",
      "sender_id": "uuid",
      "receiver_id": "uuid",
      "read": true,
      "created_at": "2025-01-08T...",
      "sender": {
        "id": "uuid",
        "full_name": "Jane Smith",
        "email": "jane@example.com"
      }
    }
  ]
}
```

### POST /messages
Sends a new message in a conversation.

**Request:**
```json
{
  "conversation_id": "uuid",
  "receiver_id": "uuid",
  "message_text": "Hello there!"
}
```

**Response:**
```json
{
  "message": {
    "id": "uuid",
    "message_text": "Hello there!",
    "sender": { ... },
    "created_at": "2025-01-08T..."
  }
}
```

### GET /messages/unread/count
Returns the count of unread messages for the current user.

**Response:**
```json
{
  "unread_count": 5
}
```

## Security

### Row Level Security (RLS)
All messaging tables have RLS policies:
- Users can only read their own messages
- Users can only send messages they're participating in
- Users can only view conversations they're part of

### Authentication
All messaging endpoints require JWT authentication via the `authenticateToken` middleware.

## Setup Instructions

### 1. Run Database Schema
```sql
-- First run database/schema.sql
-- Then run database/messages_schema.sql
```

### 2. Restart Backend
```bash
cd backend
node server.js
```

### 3. Test the Feature
1. Create two accounts (one company, one sponsor)
2. Generate matches between them
3. Click "Send Intro" from dashboard
4. Navigate to Messages page
5. Start chatting!

## Future Enhancements
- [ ] Push notifications for new messages
- [ ] File/image attachments
- [ ] Message reactions/emojis
- [ ] Typing indicators
- [ ] Online/offline status
- [ ] Message search
- [ ] Archive conversations
- [ ] Block users
