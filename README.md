# ExecOS AI — Autonomous Executive Assistant

> An AI-powered agent that reads your emails, extracts tasks, drafts replies, and schedules meetings automatically.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-blue?style=flat-square&logo=tailwind-css)](https://tailwindcss.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org)
[![Clerk](https://img.shields.io/badge/Clerk-v7-purple?style=flat-square)](https://clerk.com)

---

## What it does

ExecOS AI connects to your Gmail and Google Calendar, then runs an AI agent that:

- Reads unread emails and analyzes them with GPT-4o
- Extracts action items and creates tasks automatically
- Drafts professional replies when a response is needed
- Detects meeting mentions and creates Google Calendar events with notifications
- Tracks everything in a real-time monitoring dashboard

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.2 (App Router) |
| Language | TypeScript 5 |
| Auth | Clerk v7 |
| AI | OpenAI GPT-4o via Vercel AI SDK |
| Database | PostgreSQL + Drizzle ORM |
| APIs | Gmail API v1, Google Calendar API v3 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Encryption | AES-256-GCM (token storage) |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google Cloud project with Gmail + Calendar APIs enabled
- OpenAI API key
- Clerk account

### 1. Clone and install

```bash
git clone https://github.com/your-username/execos-ai.git
cd execos-ai
npm install
```

### 2. Environment variables

Create a `.env.local` file in the root:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/auth/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/auth/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/dashboard

# Database
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Google OAuth
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

# OpenAI
OPENAI_API_KEY=sk-...

# Encryption (generate a random 64-char hex string)
ENCRYPTION_KEY=your-64-char-hex-key

# Cron (for automated agent runs)
CRON_SECRET=your-random-secret
```

### 3. Database setup

```bash
npx drizzle-kit push
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a project and enable **Gmail API** and **Google Calendar API**
3. Create OAuth 2.0 credentials (Web application)
4. Add authorized redirect URI: `http://localhost:3000/api/auth/google/callback`
5. Copy the client ID and secret to `.env.local`

---

## Project Structure

```
execos-ai/
├── app/
│   ├── (main)/              # Authenticated pages (dashboard, monitoring, setting)
│   ├── auth/                # Sign-in / sign-up pages
│   ├── api/
│   │   ├── agents/run/      # Agent execution endpoint (manual + cron)
│   │   └── auth/google/     # OAuth flow + callback
│   ├── page.tsx             # Landing page
│   └── layout.tsx           # Root layout
├── components/
│   ├── agents/              # RunAgentButton, EmailDetail
│   └── ui/                  # shadcn/ui + PaymentModal, UpgradeButton
├── lib/
│   ├── agent.ts             # Main agent orchestrator
│   ├── agents/
│   │   ├── gmail.ts         # Gmail fetch, parse, draft, mark-read
│   │   ├── calendar.ts      # Calendar fetch + event creation
│   │   └── process-email.ts # GPT-4o email analysis
│   ├── google-client.ts     # OAuth client + token refresh
│   └── encryption.ts        # AES-256-GCM
└── db/
    ├── schema.ts            # Drizzle schema
    └── queries.ts           # DB query layer
```

---

## How the Agent Works

```
1. Fetch all unread Gmail messages
2. Filter out already-processed email IDs (stored in DB)
3. Fetch upcoming Google Calendar events (next 24h)
4. For each new email — run GPT-4o analysis:
   - Summary + priority + category
   - Extract action items → create tasks
   - Detect meeting/date mentions → create calendar events
   - Generate draft reply if needed
5. Mark email as read
6. Log everything to agent_runs table
```

The agent runs manually from the dashboard, or automatically every 15 minutes via a Vercel cron job.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/agents/run` | Run agent (auth required, or cron secret) |
| GET | `/api/auth/google` | Start Google OAuth flow |
| GET | `/api/auth/google/callback` | OAuth callback handler |

**Cron trigger** — send a POST with this header:
```
Authorization: Bearer YOUR_CRON_SECRET
```

---

## Security

- OAuth tokens encrypted with AES-256-GCM before DB storage
- CSRF protection on OAuth flow via state tokens (HTTP-only cookie)
- Automatic token refresh with 5-minute buffer
- Route-level auth via Clerk middleware
- `.env.local` never committed

---

## Deployment (Railway)

1. Push your code to GitHub
2. Go to [railway.app](https://railway.app) and create a new project
3. Click **Deploy from GitHub repo** and select this repo
4. Add a **PostgreSQL** service inside the same Railway project
5. Set all environment variables in Railway → your service → **Variables**:
   - Copy everything from `.env.local`
   - Set `DATABASE_URL` to the Railway Postgres internal URL (Railway injects this automatically if you link the service)
   - Set `NEXT_PUBLIC_APP_URL` to your Railway public domain (e.g. `https://execos-ai.up.railway.app`)
6. Update your Google OAuth redirect URI to `https://your-railway-domain.up.railway.app/api/auth/google/callback`
7. Railway auto-detects Next.js and builds + deploys on every push to main

### Cron job on Railway

Railway doesn't have built-in cron like Vercel. Use one of these options:

**Option A — Railway Cron Service (recommended)**
Add a new service in your Railway project with this start command:
```bash
curl -X POST https://your-domain.up.railway.app/api/agents/run \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```
Set the schedule in Railway's cron settings to `*/15 * * * *`.

**Option B — External cron (free)**
Use [cron-job.org](https://cron-job.org) to hit your endpoint every 15 minutes with the `Authorization` header.

---

## License

MIT
