# Notes App — MERN Stack

A full-stack notes application built with the MERN stack (MongoDB, Express.js, React, Node.js). Users can register, log in securely with JWT authentication, and create, edit, search, categorize, color-code, and delete personal notes from a responsive dashboard.

**Live demo:** https://notes-app-mern-three.vercel.app/

## Try the Demo (No Sign-Up Needed)

Click **"Try Demo — No Sign-Up Needed"** on the login page. It signs you into a shared demo account (`demo@notesapp.app`) pre-loaded with sample notes, so you can immediately try creating, editing, searching, and deleting notes.

- The demo account is created automatically on first use and its sample notes are seeded idempotently (no duplicates on repeat logins).
- Demo notes are scoped to the demo user only — they never mix with real users' notes.
- Demo access uses a dedicated `POST /api/auth/demo` endpoint that issues a JWT directly; the demo account's password is randomly generated and cannot be used on the normal login form.
- Because the demo account is shared, other visitors may see changes you make to demo notes. If all demo notes are deleted, the sample set is re-seeded on the next demo login.

## Features

- 🔐 **Authentication** — register/login with bcrypt-hashed passwords and JWT (7-day tokens), protected routes on both client and server
- 📝 **Notes CRUD** — create, read, update (title, content, category, color), and delete notes
- 🔍 **Instant search** — debounced live search across note titles and content
- 🗂️ **Categories & colors** — organize notes by Study / Work / Personal / Ideas with color tags
- 🎨 **Responsive dashboard** — dark/light theme, skeleton loading states, toast notifications, smooth animations (Framer Motion)
- 👤 **User-scoped data** — every note belongs to its owner; the API rejects access to other users' notes
- 🚀 **One-click demo** — explore the full app without registering

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS 4, Framer Motion, React Hook Form, Axios, React Hot Toast, Lucide icons |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB (Atlas) |
| Auth | JWT (jsonwebtoken), bcryptjs |

## Screenshots

> Screenshots coming soon. Suggested captures:
>
> - Login page with demo button — `docs/screenshots/login.png`
> - Dashboard with sample notes — `docs/screenshots/dashboard.png`
> - Search in action — `docs/screenshots/search.png`
> - Edit note modal — `docs/screenshots/edit-note.png`

## Project Structure

```
notes-app-mern/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── api/         # Axios instance with JWT interceptor
│   │   ├── components/  # Navbar, NoteCard, modals, AuthBranding, DemoLoginButton
│   │   ├── context/     # AuthContext, ThemeContext
│   │   ├── pages/       # Login, Register, Dashboard, Profile, NotFound
│   │   └── services/    # API service functions
│   └── vercel.json  # SPA fallback rewrites for Vercel
└── server/          # Express backend
    ├── controllers/ # authController, noteController
    ├── middleware/  # JWT protect middleware, error handler
    ├── models/      # User, Note (Mongoose)
    ├── routes/      # /api/auth, /api/notes
    └── utils/       # asyncHandler, demoSeed
```

## Local Setup

### Prerequisites

- Node.js 18+
- A MongoDB database (local MongoDB or a free MongoDB Atlas cluster)

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # then fill in the values
npm run dev            # or: npm start
```

Server environment variables (`server/.env`):

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `PORT` | API port (optional, defaults to `5000`) |

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

Client environment variables (`client/.env`):

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL including `/api`, e.g. `http://localhost:5000/api` |

### 3. Production build (frontend)

```bash
cd client
npm run build
```

## API Overview

Base URL: `/api`

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | — | Register with `{ name, email, password }` |
| POST | `/auth/login` | — | Log in with `{ email, password }`, returns JWT + user |
| POST | `/auth/demo` | — | One-click demo login; seeds demo user + sample notes, returns JWT + user |

### Notes (all require `Authorization: Bearer <token>`)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/notes` | List the logged-in user's notes (newest first) |
| POST | `/notes` | Create a note `{ title, content, category?, color? }` |
| GET | `/notes/:id` | Get one note (owner only) |
| PUT | `/notes/:id` | Update a note's title, content, category, and/or color (owner only) |
| DELETE | `/notes/:id` | Delete a note (owner only) |

## Deployment Notes

- **Frontend (Vercel):** set the project Root Directory to `client`. `client/vercel.json` rewrites all routes to `index.html` so deep links like `/register` and `/dashboard` survive refresh. Set `VITE_API_URL` to the deployed API URL (including `/api`).
- **Backend:** deploy `server/` to any Node host (e.g. Render, Railway). Set `MONGO_URI`, `JWT_SECRET`, and `PORT` in the host's environment settings. The server reads `PORT` from the environment.
- After deploying the updated backend, the demo account and sample notes are created automatically the first time someone clicks **Try Demo**.

## Author

**Umar Hashir** — Full Stack Developer
- GitHub: https://github.com/UmarHashir
- LinkedIn: https://www.linkedin.com/in/umar-hashir-171218280/
