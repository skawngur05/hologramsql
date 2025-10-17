# Westmead International School AI Hologram Chatbot

An AI-powered hologram chatbot kiosk for Westmead International School, featuring Grok AI integration, real-time text-to-speech, voice input, and comprehensive admin management.

## Features

### Public Chatbot Interface
- **Hologram Display**: Optimized for pyramid reflector with mirrored view
- **Idle Animation**: Animated Westmead logo when no interaction
- **AI Chat**: Grok-powered responses focused on school-related questions only
- **Text-to-Speech**: Browser-based speech synthesis with synchronized hologram animations
- **Voice Input**: Speech recognition for hands-free interaction
- **Quick Actions**: Pre-set questions for common inquiries (Admissions, Programs, Campus, Scholarships)
- **Auto-Idle**: Returns to logo display after 30 seconds of inactivity

### Admin Panel (/admin)
- **Secure Authentication**: Login system with session management
- **Query Dashboard**: View all user interactions with timestamps, categories, and response times
- **FAQ Manager**: Create, edit, and prioritize frequently asked questions
- **User Management**: Add/remove admin users and professors (admin-only feature)
- **Analytics**: Track total queries, average response time, and daily activity

## Tech Stack

**Frontend:**
- React + TypeScript
- Tailwind CSS (Westmead branding: gold #FFD700 and maroon #800020)
- Framer Motion for animations
- Tanstack Query for state management
- Wouter for routing
- Shadcn UI components

**Backend:**
- Node.js + Express
- PostgreSQL (Neon) database
- Groq AI (Llama 3.3 70B) for intelligent responses
- WebSocket for real-time hologram sync
- bcrypt for password hashing
- express-session for authentication

## Database Schema

- `admin_users`: Admin and professor accounts
- `queries`: All chatbot interactions with responses
- `faqs`: Managed FAQ entries with categories and priority
- `sessions`: User sessions for authentication

## Default Admin Account

**Username:** admin
**Password:** admin123

⚠️ **Important:** Change this password immediately after first login!

## API Endpoints

### Public
- `POST /api/chat` - Send question to AI chatbot
- `GET /api/faqs/active` - Get active FAQs

### Admin (Authentication Required)
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user
- `GET /api/admin/queries` - Get all queries
- `GET /api/admin/faqs` - Get all FAQs
- `POST /api/admin/faqs` - Create FAQ
- `PATCH /api/admin/faqs/:id` - Update FAQ
- `DELETE /api/admin/faqs/:id` - Delete FAQ
- `GET /api/admin/users` - Get all users (admin only)
- `POST /api/admin/users` - Create user (admin only)
- `DELETE /api/admin/users/:id` - Delete user (admin only)

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (auto-configured)
- `GROQ_API_KEY` - Groq API key for AI responses
- `SESSION_SECRET` - Secret for session encryption (auto-generated)
- `NODE_ENV` - development/production

## Running the Application

The application is configured to run automatically:
```
npm run dev
```

This starts both the Express backend and Vite frontend on port 5000.

## Hologram Setup

The interface is optimized for pyramid hologram reflectors:
1. Content is displayed normally - the physical hologram pyramid will create the mirror effect
2. High contrast colors (gold/maroon on dark background)
3. Glow effects and animations for holographic appearance
4. Large, readable text with proper letter-spacing

## Voice Features

- **Voice Input**: Click microphone to speak (Chrome/Edge browsers)
- **Text-to-Speech**: AI responses are automatically read aloud
- **Mute Control**: Toggle speech on/off without affecting visuals
- **Speech Cleanup**: Proper handling of acronyms (WIS, DepEd, TESDA, CHED)

## School Context

The AI is configured with knowledge about:
- Westmead International School history and accreditation
- DepEd, TESDA, and CHED recognition
- Programs from preparatory to college level
- Campus location in Batangas City

**Important:** The AI will only answer questions related to Westmead International School and will politely redirect off-topic queries.
