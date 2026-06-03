# AutoMeet AI

> AI-powered appointment scheduling agent for local businesses — built by [RVstudios](https://github.com/amanshub)

**Live Demo → [auto-meet-ai.vercel.app](https://auto-meet-ai.vercel.app)**

---

## What it does

AutoMeet AI lets businesses automate appointment booking through a conversational AI interface. Visitors book appointments via a smart landing page; the admin dashboard gives the business owner a real-time view of all leads and their status.

Built as a production-ready sales demo for RVstudios clients — primarily targeting clinics, coaching institutes, and local service businesses.

---

## Features

- Conversational appointment booking powered by Gemini AI
- Admin dashboard to view, manage, and update appointment status
- In-memory fallback when MongoDB is unavailable (great for demos)
- Clean landing page with integrated booking flow
- REST API for appointments — easy to plug into any frontend

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router |
| Backend | Node.js, Express |
| Database | MongoDB (Atlas) + in-memory fallback |
| AI | Google Gemini API |
| Deployment | Vercel (client) + Render (server) |

---

## Project Structure

```
AutoMeet-AI/
├── client/          # React + Vite frontend
├── server/          # Express backend
├── vercel.json      # Vercel deployment config
└── package.json     # Root scripts (monorepo)
```

---

## Local Setup

### Prerequisites

- Node.js v18+
- MongoDB running locally (optional — falls back to in-memory)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/amanshub/AutoMeet-AI.git
cd AutoMeet-AI

# 2. Install all dependencies
npm run install:all

# 3. Set up environment variables
cp server/.env.example server/.env
cp client/.env.example client/.env

# 4. Start both client and server
npm run dev
```

- Client runs at: `http://127.0.0.1:5173`
- Server runs at: `http://127.0.0.1:5000`

> If MongoDB is not running locally, the server automatically uses in-memory demo data — the app is fully functional for demo purposes without a database.

---

## Environment Variables

### Backend — `server/.env`

```env
MONGO_URI=your-mongodb-atlas-connection-string
GEMINI_API_KEY=your-gemini-api-key
CLIENT_URL=https://your-vercel-app.vercel.app
```

### Frontend — `client/.env`

```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/appointment` | Book a new appointment |
| `GET` | `/api/appointments` | Get all appointments |
| `PATCH` | `/api/status/:id` | Update appointment status |

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page with AI booking widget |
| `/admin` | Admin dashboard — view and manage appointments |

---

## Built by

**[RVstudios](https://github.com/amanshub)** — AI automation & web solutions for local businesses.
