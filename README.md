# ExecOS AI - Autonomous Executive Assistant

> **An AI-powered autonomous agent system that manages your emails, extracts tasks, drafts replies, and schedules meetings automatically.**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-blue?style=flat-square&logo=tailwind-css)](https://tailwindcss.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-purple?style=flat-square)](https://clerk.com)

---

## 🎯 What is ExecOS AI?

ExecOS AI is a sophisticated autonomous agent system that runs on your machine and automatically processes your emails using Claude AI. It:

✨ **Processes emails every 15 minutes** - Fetches unread emails from Gmail  
🤖 **Analyzes with Claude AI** - Structured email analysis with priority detection  
✅ **Creates tasks automatically** - Extracts action items with due dates  
📝 **Drafts intelligent replies** - Generates professional email responses  
📅 **Schedules meetings** - Creates calendar events from email mentions  
📊 **Real-time monitoring** - Track all agent actions in a beautiful dashboard  
🔐 **Enterprise security** - AES-256 token encryption, OAuth 2.0 authentication  

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **PostgreSQL** database (local or Railway)
- **Google OAuth credentials** (Gmail + Calendar access)
- **Anthropic API key** (Claude AI access)
- **Clerk authentication** (user management)

### 1️⃣ Clone & Install

```bash
git clone https://github.com/yourusername/execos-ai.git
cd execos-ai
npm install
```

### 2️⃣ Environment Configuration

Create a `.env.local` file with:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/execos

# Google OAuth 2.0
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxx
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Anthropic Claude AI
ANTHROPIC_API_KEY=sk-ant-...

# Encryption (AES-256-GCM)
ENCRYPTION_KEY=583812b68bbad82f0d6d77ea193c9fc4df24def25e1ccaa598b79af34a3f8b55

# Cron Job Secret (for automated runs)
CRON_SECRET=your-secure-cron-secret-here
```

### 3️⃣ Database Setup

```bash
# Run Drizzle migrations
npm run db:push

# (Optional) Verify migration
npm run db:generate
```

### 4️⃣ Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📋 Features Overview

### 🎨 User Interface
- **Landing Page** - Hero section with feature showcase, pricing, and CTA
- **Dashboard** - Onboarding checklist, agent status, quick stats with animations
- **Monitoring** - Real-time email processing history with detailed metrics
- **Settings** - Gmail and Google Calendar connection management

### 🤖 AI Agent System
- **Email Processing** - Autonomous processing every 15 minutes via cron jobs
- **Intelligent Analysis** - Claude Sonnet 4 with structured Zod schema validation
- **Multi-step Orchestration** - Parallel processing with error handling
- **Action Tracking** - Comprehensive logging of all agent operations

### 🔐 Security Features
- **OAuth 2.0 Authentication** - Secure Google account linking
- **Token Encryption** - AES-256-GCM encryption for stored tokens
- **Automatic Refresh** - 5-minute buffer for token refresh before expiry
- **Environment Isolation** - Development/production key separation
- **Middleware Protection** - Route-level authentication with Clerk

### 📊 Data Management
- **PostgreSQL Database** - Reliable data persistence
- **Drizzle ORM** - Type-safe database operations
- **Optimized Queries** - Indexed lookups for performance
- **JSONB Storage** - Flexible action logging in database

---

## 🏗️ Project Structure

```
execos-ai/
├── app/
│   ├── (auth)/                    # Auth pages (sign-in, sign-up)
│   ├── (main)/                    # Authenticated pages
│   │   ├── dashboard/            # Main dashboard page
│   │   ├── monitoring/           # Agent run history
│   │   ├── setting/              # Integration settings
│   │   └── layout.tsx            # Sidebar navigation layout
│   ├── api/
│   │   ├── agents/run/           # Agent execution endpoint
│   │   └── auth/google/          # OAuth callback handlers
│   ├── page.tsx                   # Landing page
│   ├── layout.tsx                 # Root layout with Clerk provider
│   └── globals.css                # Global Tailwind styles
│
├── components/
│   ├── agents/
│   │   ├── run-agent-button.tsx  # Manual agent trigger
│   │   └── email-detail.tsx      # Email display component
│   └── ui/
│       ├── animated-stat-card.tsx    # Watermelon UI component
│       ├── animated-feature-list.tsx # Watermelon UI component
│       ├── interactive-carousel.tsx  # Watermelon UI component
│       ├── premium-ai-input.tsx      # Watermelon UI component
│       └── [other ui components]     # shadcn/ui components
│
├── lib/
│   ├── agent.ts                  # Main agent orchestration
│   ├── agents/
│   │   ├── process-email.ts     # Claude AI email analysis
│   │   ├── gmail.ts             # Gmail API operations
│   │   └── calendar.ts          # Google Calendar operations
│   ├── google.ts                # OAuth scope configuration
│   ├── google-client.ts         # OAuth client management
│   ├── encryption.ts            # AES-256-GCM encryption
│   ├── clerk-appearance.ts      # Clerk UI styling
│   └── utils.ts                 # Utility functions
│
├── db/
│   ├── index.ts                 # Database connection
│   ├── schema.ts                # Drizzle ORM schema
│   └── queries.ts               # Database query layer
│
├── public/                       # Static assets
├── .env.local                    # Environment variables
├── next.config.ts               # Next.js configuration
├── drizzle.config.ts            # Drizzle migrations config
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind CSS configuration
└── package.json                 # Dependencies
```

---

## 🔧 Configuration Guide

### Google OAuth Setup

1. **Create Project** at [Google Cloud Console](https://console.cloud.google.com)
2. **Enable APIs**:
   - Gmail API v1
   - Google Calendar API v3
3. **Create OAuth Credentials**:
   - Application Type: Web application
   - Authorized Redirect URIs: `http://localhost:3000/api/auth/google/callback`
4. **Copy Credentials**:
   ```
   GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-client-secret
   ```

### Clerk Authentication Setup

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Add **Sign In** and **Sign Up** URLs:
   ```
   Sign In: http://localhost:3000/auth/sign-in
   Sign Up: http://localhost:3000/auth/sign-up
   ```
4. Copy API keys to `.env.local`

### Anthropic API Key

1. Visit [Anthropic Console](https://console.anthropic.com)
2. Create API key
3. Add to `.env.local`:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   ```

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  clerkId TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  name TEXT,
  onboardingCompleted BOOLEAN DEFAULT false,
  createdAt TIMESTAMP DEFAULT now(),
  updatedAt TIMESTAMP DEFAULT now()
);
```

### Integrations Table
```sql
CREATE TABLE integrations (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  provider TEXT ('gmail' | 'google_calendar'), 
  accessToken TEXT,           -- AES-256 encrypted
  refreshToken TEXT,          -- AES-256 encrypted
  tokenExpiresAt TIMESTAMP,
  createdAt TIMESTAMP DEFAULT now(),
  updatedAt TIMESTAMP DEFAULT now(),
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT ('low' | 'medium' | 'high'),
  dueDate TIMESTAMP,
  completed BOOLEAN DEFAULT false,
  createdByAgent BOOLEAN DEFAULT false,
  createdAt TIMESTAMP DEFAULT now(),
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

### Agent Runs Table
```sql
CREATE TABLE agentRuns (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  status TEXT ('pending' | 'success' | 'failed'),
  summary TEXT,
  actionsLog JSONB,            -- Stores all email processing details
  emailsProcessed INTEGER,
  tasksCreated INTEGER,
  draftsCreated INTEGER,
  durationMs INTEGER,
  errorMessage TEXT,
  startedAt TIMESTAMP DEFAULT now(),
  completedAt TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id)
);
```

---

## 🔌 API Endpoints

### Agent Execution

**POST** `/api/agents/run`

Execute the autonomous agent manually or via cron.

**Request**:
```json
{
  "authorization": "Bearer YOUR_CRON_SECRET"
}
```

**Response** (200 OK):
```json
{
  "runId": "run_abc123",
  "status": "success",
  "summary": "Processed 5 emails, created 2 tasks, drafted 1 reply"
}
```

**Cron Configuration** (Vercel):
```json
{
  "crons": [
    {
      "path": "/api/agents/run",
      "schedule": "*/15 * * * *"
    }
  ]
}
```

### OAuth Initialization

**GET** `/api/auth/google?provider=gmail|google_calendar`

Start OAuth flow for Gmail or Google Calendar.

**Response**: Redirects to Google consent screen

### OAuth Callback

**GET** `/api/auth/google/callback?code=...&state=...`

Handle OAuth callback and store encrypted tokens.

**Response**: Redirects to `/setting` on success

---

## 🧠 AI Agent Workflow

```
1. Authentication Check
   └─> Verify user has Gmail connected
   └─> Verify access token is valid (refresh if < 5min to expiry)

2. Email Fetching
   └─> Fetch up to 10 unread emails from Gmail
   └─> Parse email body (text/html conversion)
   └─> Truncate body to 5000 characters

3. Calendar Context
   └─> Fetch upcoming events (24-hour window)
   └─> Pass to AI for conflict detection

4. AI Analysis (Claude Sonnet 4)
   └─> Input: Email content + upcoming events
   └─> Output: Structured EmailAnalysis
       ├─> Summary (1-2 sentences)
       ├─> Priority (high/medium/low)
       ├─> Action Items (array of tasks)
       ├─> Draft Reply (if needed)
       ├─> Calendar Events (to create)
       └─> Category (work/personal/newsletter/etc)

5. Action Execution (Parallel)
   ├─> Create Tasks
   │   └─> For each action item in analysis
   ├─> Create Email Drafts
   │   └─> If needsReply && draftReply exists
   ├─> Create Calendar Events
   │   └─> For each event in analysis
   └─> Mark Email as Read

6. Error Handling
   └─> Catch individual email failures
   └─> Continue processing other emails
   └─> Log errors in actionsLog

7. Completion
   └─> Aggregate all results
   └─> Store in database
   └─> Return summary to user
```

---

## 📱 Pages & Components

### Landing Page (`/`)
- **Hero Section**: Red gradient branding, CTA
- **Features Grid**: 6 feature cards with Lucide icons
- **Interactive Carousel**: "How It Works" with auto-play animation
- **Animated Feature List**: Benefits with check marks
- **Pricing Section**: Free vs Pro plans
- **CTA Section**: Call-to-action with gradient background

### Dashboard (`/dashboard`)
- **Onboarding Checklist**: 3 steps to get started
- **Progress Bar**: Visual completion indicator
- **Agent Status Card**: Current status and manual trigger button
- **Last Run Summary**: Most recent agent execution details
- **Quick Stats**: 3 animated stat cards (Emails, Drafts, Tasks)

### Monitoring (`/monitoring`)
- **4 Stat Cards**: Processed count, high priority, drafts, tasks
- **Email History**: List of all processed emails with:
  - Subject, From, Date
  - Priority badge (high/medium/low)
  - Category badge
  - Action items and metrics

### Settings (`/setting`)
- **Gmail Integration**: Connection status with Connect/Disconnect button
- **Google Calendar**: Connection status with Connect/Disconnect button
- **OAuth Flow**: Secure account linking

---

## 🎨 UI Components (Watermelon UI + shadcn)

### Watermelon Components
- **AnimatedStatCard**: Colorful stat display with hover effects
- **InteractiveCarousel**: Auto-playing slides with manual navigation
- **AnimatedFeatureList**: Staggered list items with check marks
- **PremiumAIInput**: Chat input with voice support (optional)

### shadcn/ui Components
- Card, Button, Badge, Input, Tabs, Progress, Dropdown Menu, Avatar

### Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **Custom CSS**: Landing page theme + animations
- **Dark Theme**: HSL-based color system with red branding (#ef4444)

---

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**:
   ```bash
   git push origin main
   ```
   
2. **Set Environment Variables** in Vercel dashboard:
   - Copy all values from `.env.local`
   - Add `NEXT_PUBLIC_APP_URL=https://your-domain.com`

3. **Configure Cron Jobs**:
   - Vercel reads `vercel.json` automatically
   - Agent runs every 15 minutes

4. **Deploy**:
   ```bash
   vercel deploy
   ```

### Railway (Database Hosting)

1. Create PostgreSQL database on Railway
2. Copy connection string to `DATABASE_URL` in Vercel
3. Run migrations:
   ```bash
   npm run db:push
   ```

---

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database migrations
npm run db:push              # Apply migrations
npm run db:generate          # Generate migration files
npm run db:studio            # Open database studio

# Linting & Formatting
npm run lint                 # ESLint check
npm run format               # Prettier format
```

---

## 🔐 Security Best Practices

### Token Storage
- ✅ Tokens encrypted with AES-256-GCM
- ✅ Random IV generated for each encryption
- ✅ Format: `iv:tag:encrypted` (all hex)
- ✅ Stored in PostgreSQL encrypted column

### OAuth Flow
- ✅ CSRF protection via state tokens
- ✅ State token stored in HTTP-only cookie (10min expiry)
- ✅ Automatic token refresh with 5-minute buffer
- ✅ Token revocation detection

### Environment Variables
- ✅ `.env.local` is gitignored
- ✅ Never commit API keys or secrets
- ✅ Use different keys for dev/prod
- ✅ Rotate ENCRYPTION_KEY regularly

### Middleware Protection
- ✅ Route-level authentication with Clerk
- ✅ Public routes: `/`, `/auth/*`
- ✅ Protected routes: `/dashboard`, `/monitoring`, `/setting`

---

## 🐛 Troubleshooting

### "ClerkAPIResponseError: fetch failed"
**Solution**: Clerk is having network issues during server render
- ✅ Wrapped with try-catch blocks
- Application continues without user details
- User data optional for core functionality

### "Functions cannot be passed to Client Components"
**Solution**: Lucide icons were being serialized to client component
- ✅ Fixed by rendering icons on server side
- Inline Card components instead of wrapper component

### "Gmail not connected"
**Solution**: User hasn't authorized Gmail access
- Go to Settings page
- Click "Connect Gmail"
- Complete OAuth flow

### "Agent run failed - No unread emails"
**Solution**: Inbox might be clean
- Feature working as designed
- Agent will return 0 emails processed
- No error - just no work to do

### Database connection errors
**Solution**: Check DATABASE_URL
- Format: `postgresql://user:password@host:port/database`
- Verify PostgreSQL is running
- Check firewall/network access

---

## 📈 Performance Metrics

| Metric | Value |
|--------|-------|
| Build Time | 49s (Turbopack) |
| Dev Server Startup | 700ms |
| Landing Page Load | 2.0s |
| Dashboard Load | 12-19s (Clerk latency) |
| Email Processing | 5-15s per email |
| Type Checking | 26s |

---

## 📚 Technology Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16.2.2 (App Router) |
| **Language** | TypeScript 5 |
| **Database** | PostgreSQL + Drizzle ORM |
| **Auth** | Clerk v7.0.8 |
| **AI** | Anthropic Claude Sonnet 4 |
| **APIs** | Gmail API v1, Google Calendar v3 |
| **Styling** | Tailwind CSS 4, shadcn/ui |
| **Animations** | Framer Motion |
| **Validation** | Zod |
| **Icons** | Lucide React |
| **Encryption** | Node.js crypto (AES-256-GCM) |
| **Deployment** | Vercel |

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📞 Support

For issues, questions, or suggestions:

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/execos-ai/issues)
- **Email**: support@execos.ai
- **Documentation**: [Full Docs](https://docs.execos.ai)

---

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Slack integration
- [ ] Microsoft Outlook support
- [ ] Advanced email filtering rules
- [ ] Custom AI model fine-tuning
- [ ] Team collaboration features
- [ ] Email template builder
- [ ] Analytics dashboard

---

## 🙏 Acknowledgments

- Claude AI by Anthropic
- Next.js by Vercel
- Tailwind CSS by Tailwind Labs
- Clerk for authentication
- shadcn/ui for component library
- Watermelon UI for premium components

---

**Made with ❤️ by ExecOS Team**

This project was built during Oceanlab X CHARUSAT hacks2026 in just 48 hours by Piyush Mandal.

**Team Details:**
- **Team Name:** Nullify
- **Team ID:** COH26042
- **Team Members:** 
  - Piyush Mandal ([LinkedIn](https://www.linkedin.com/in/piyushmandal))
  - Anas Memon ([GitHub](https://github.com/anasmemon6198))
- **Hackathon Link:** [Oceanlab X CHARUSAT hacks2026](https://hackathon.oceanlab.in/)

**Hackathon Overview:**
Oceanlab X CHARUSAT hacks2026 was a 48-hour hackathon organized by Oceanlab in partnership with Charotar University of Science and Technology (CHARUSAT), Gujarat, India. It featured sponsors from leading tech companies and attracted participants from universities across India, focusing on innovative solutions in AI, web development, and automation.

Connect with the developer: [LinkedIn](https://www.linkedin.com/in/piyushmandal)

*Last Updated: April 4, 2026*
