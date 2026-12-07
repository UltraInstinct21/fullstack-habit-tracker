# HabitTracker

A full-stack web application for tracking daily habits, monitoring streaks, and building consistent routines. Built with Express.js, MongoDB, and React, with support for local Node.js, Docker Compose, Vercel, and Cloudflare Workers.

## Table of Contents

- [Features](#features)
- [UI Screenshots](#ui-screenshots)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Frontend Overview](#frontend-overview)
- [Database Models](#database-models)
- [Security Features](#security-features)

<a id="features"></a>
## Features

- **User Authentication**: Registration and login using email/password with JWT tokens (returned in responses and stored in HTTP-only cookies), plus optional Google OAuth 2.0 sign-in.
- **Habit Management**: Create, update, and soft-delete habits (`isActive` flag).
- **Habit Logging & Streaks**: Toggle daily habit completion by date and view multi-day overviews with current and longest streak calculations.
- **Protected & Admin Routes**: Role-based access control (`user` and `admin`) protecting API endpoints and frontend pages.
- **Flexible Deployment**: Run locally with Node.js, containerize with Docker Compose, or deploy the frontend to Vercel and the backend to Cloudflare Workers.

<a id="ui-screenshots"></a>
## UI Screenshots

| Landing Page | Login and Registration |
| :---: | :---: |
| ![Landing Page](docs/images/landing-page.png) | ![Login Page](docs/images/login-page.png) |
| **Habit Dashboard** | **Create Habit Drawer** |
| ![Habit Dashboard](docs/images/dashboard.png) | ![Create Habit Drawer](docs/images/create-habit.png) |

<a id="architecture"></a>
## Architecture

### System Architecture

```mermaid
flowchart TB
    subgraph Client["Frontend SPA (React + Vite)"]
        Pages["Pages: LandingPage, Login1, Home, Admin"]
        Guards["Route Guards: Protected, AdminRoute"]
        ApiClient["Axios Client (lib/api.js)"]
        Pages --> Guards --> ApiClient
    end

    subgraph Backend["Backend API (Express 5)"]
        Routes["Routes: /auth, /api/habits, /api/admin"]
        Middleware["Middlewares: protect (JWT), admin (RBAC)"]
        Controllers["Controllers: auth, habits, admin"]
        Services["Services: auth.services, habits.services"]
        Repos["Repositories: user.repository, habits.repository"]
        Models["Mongoose Models: users, habits, habit_logs"]

        Routes --> Middleware --> Controllers --> Services --> Repos --> Models
    end

    subgraph Database["MongoDB"]
        Users[("users")]
        Habits[("habits")]
        HabitLogs[("habit_logs")]
    end

    ApiClient -- "HTTPS REST + Bearer JWT / Cookie" --> Routes
    Models --> Users
    Models --> Habits
    Models --> HabitLogs
```

### Authentication and Request Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as "React Frontend"
    participant Auth as "Express /auth"
    participant API as "Express /api/habits"
    participant DB as "MongoDB"

    alt Email and Password Login
        User->>UI: Submit credentials
        UI->>Auth: POST /auth/login
        Auth->>DB: Verify user and password hash
        DB-->>Auth: User record
        Auth-->>UI: Set HTTP-only cookie + return JWT
    else Google OAuth 2.0
        User->>UI: Click Login with Google
        UI->>Auth: GET /auth/google
        Auth-->>User: Redirect to Google consent
        User->>Auth: GET /auth/google/callback
        Auth->>DB: Find or create user
        Auth-->>UI: Set cookie + redirect /habits?token=JWT
    end

    User->>UI: Toggle habit completion
    UI->>API: PATCH /api/habits/:habitId/log (JWT)
    API->>DB: Upsert habit_logs document
    DB-->>API: Updated log
    API-->>UI: 200 OK
```

### Deployment Topology

```mermaid
flowchart LR
    Browser["User Browser"]

    subgraph LocalOrDocker["Local / Docker Compose"]
        LocalWeb["Vite Dev Server (:5173)"]
        LocalAPI["Express Node Server (:3000)"]
        LocalDB[("Local MongoDB (:27017)")]
        LocalWeb --> LocalAPI --> LocalDB
    end

    subgraph Production["Production Cloud"]
        Vercel["Vercel (Static Vite SPA)"]
        Worker["Cloudflare Workers (worker.js + Express)"]
        Atlas[("MongoDB Atlas")]
        Vercel -- "VITE_API_URL + CORS" --> Worker --> Atlas
    end

    Browser --> LocalWeb
    Browser --> Vercel
```

<a id="tech-stack"></a>
## Tech Stack

### Backend
- **Runtime**: Node.js (CommonJS) / Cloudflare Workers (`nodejs_compat`)
- **Framework**: Express 5
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (`jsonwebtoken`), `express-session`, Passport (`passport-google-oauth20`)
- **Password Hashing**: `bcryptjs`
- **Deployment Tooling**: Wrangler

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 7
- **Routing**: React Router DOM
- **Styling & UI**: Tailwind CSS v4, Radix UI / Shadcn components, Chakra UI, Lucide icons, GSAP, Three.js (`@react-three/fiber`)
- **HTTP Client**: Axios

<a id="project-structure"></a>
## Project Structure

```text
HabbitTracker/
├── backend/
│   ├── config/              # Database, environment, and Passport OAuth config
│   ├── controllers/         # Request handlers (auth, habits, admin)
│   ├── middlewares/         # Auth (protect) and admin role middlewares
│   ├── models/              # Mongoose schemas (users, habits, habit_logs)
│   ├── repositories/        # Database query layer
│   ├── routes/              # Express route definitions
│   ├── services/            # Business logic and streak calculation
│   ├── utils/               # JWT and password helpers
│   ├── .env.example         # Example backend environment variables
│   ├── Dockerfile           # Backend container definition
│   ├── package.json
│   ├── server.js            # Express app entry point
│   ├── worker.js            # Cloudflare Workers entry point
│   └── wrangler.jsonc       # Cloudflare Workers configuration
│
├── frontend/
│   └── habbit-tracker/
│       ├── src/
│       │   ├── components/  # Reusable UI and route guard components
│       │   ├── lib/         # Axios API client and utilities
│       │   ├── pages/       # LandingPage, Login1, Home, Admin
│       │   ├── App.jsx      # Router and layout setup
│       │   └── main.jsx     # React entry point
│       ├── .env.example     # Example frontend environment variables
│       ├── Dockerfile       # Frontend container definition
│       ├── package.json
│       ├── vercel.json      # Vercel SPA rewrite and build config
│       └── vite.config.js
│
├── docs/
│   └── images/              # UI screenshots referenced in README
├── docker-compose.yml       # Multi-container setup (MongoDB, backend, frontend)
└── README.md
```

<a id="prerequisites"></a>
## Prerequisites

- Node.js (v18 or higher recommended)
- npm
- MongoDB (local instance or MongoDB Atlas)
- Docker and Docker Compose (optional, for containerized setup)

<a id="installation"></a>
## Installation

### Option 1: Using Docker Compose

1. Copy the example environment file for the backend:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Update `backend/.env` with your local secrets (see [Configuration](#configuration)). Note that `docker-compose.yml` overrides `MONGODB_URI` to connect to the internal `mongo` service.
3. Build and start all services from the project root:
   ```bash
   docker-compose up --build
   ```

Default container URLs:
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:3000`
- **MongoDB**: Internal container with persistent volume `mongo-data`

Useful Docker commands:
```bash
# Run in detached mode
docker-compose up -d --build

# Stop containers
docker-compose down
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

#### Frontend Setup
```bash
cd frontend/habbit-tracker
npm install
cp .env.example .env
```

<a id="configuration"></a>
## Configuration

### Backend Environment Variables (`backend/.env`)

See `backend/.env.example` for the full template:

```env
# App
NODE_ENV=development
PORT=3000

# Deployment URLs (used for CORS, cookies, and Google OAuth redirects)
FRONTEND_URL=http://localhost:5173
# Optional comma-separated extra allowed CORS origins
# CORS_ORIGINS=https://your-preview.vercel.app
BACKEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://127.0.0.1:27017/habit-tracker

# Auth
JWT_SECRET=replace_with_a_strong_jwt_secret
SESSION_SECRET=replace_with_a_strong_session_secret

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Use strong, randomly generated values for `JWT_SECRET` and `SESSION_SECRET` in production, and never commit `.env` or `.dev.vars` files.

### Frontend Environment Variables (`frontend/habbit-tracker/.env`)

See `frontend/habbit-tracker/.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

<a id="running-the-application"></a>
## Running the Application

### Start the Backend Server
```bash
cd backend

# Development mode with auto-reload
npm run dev

# Production mode
npm start
```
The backend listens on `http://localhost:3000` by default.

### Start the Frontend Development Server
```bash
cd frontend/habbit-tracker
npm run dev
```
The frontend runs on `http://localhost:5173` by default.

<a id="deployment"></a>
## Deployment

### Backend on Cloudflare Workers

The backend uses `backend/worker.js` and `backend/wrangler.jsonc` (`nodejs_compat` enabled).

1. Configure `FRONTEND_URL` and `BACKEND_URL` under `"vars"` in `backend/wrangler.jsonc`.
2. Store all sensitive credentials as Wrangler secrets (never commit them to `wrangler.jsonc`):
   ```bash
   cd backend
   npx wrangler secret put MONGODB_URI
   npx wrangler secret put JWT_SECRET
   npx wrangler secret put SESSION_SECRET
   # Optional if using Google OAuth:
   npx wrangler secret put GOOGLE_CLIENT_ID
   npx wrangler secret put GOOGLE_CLIENT_SECRET
   ```
3. Ensure your MongoDB Atlas network access allows connections from Cloudflare Workers.
4. Deploy:
   ```bash
   npm run cf:deploy
   ```

### Frontend on Vercel

The frontend includes `frontend/habbit-tracker/vercel.json` with SPA rewrites configured for Vite.

1. Set the Vercel project root directory to `frontend/habbit-tracker`.
2. Add the environment variable `VITE_API_URL` pointing to your deployed backend URL (for example, `https://your-worker.workers.dev`).
3. Deploy via the Vercel dashboard or CLI.

If Google OAuth is enabled, add `<BACKEND_URL>/auth/google/callback` to the authorized redirect URIs in your Google Cloud OAuth 2.0 Client settings.

<a id="api-documentation"></a>
## API Documentation

### Health Check
- `GET /health` - Returns `{ "ok": true }`.

### Authentication Endpoints (`/auth`)

- **Register User**
  ```http
  POST /auth/register
  Content-Type: application/json

  {
    "username": "jane_doe",
    "email": "jane@example.com",
    "password": "your_password"
  }
  ```
- **Login User**
  ```http
  POST /auth/login
  Content-Type: application/json

  {
    "email": "jane@example.com",
    "password": "your_password"
  }
  ```
- **Logout User**: `POST /auth/logout`
- **Google OAuth**:
  - `GET /auth/google` - Initiates Google OAuth flow (returns `503` if Google OAuth is not configured)
  - `GET /auth/google/callback` - Handles OAuth callback and redirects to the frontend with a JWT
- **Current User**: `GET /auth/current-user` (requires authentication)

### Habit Endpoints (`/api/habits`)

All habit endpoints require authentication via the `token` cookie or `Authorization: Bearer <jwt_token>` header.

- **Get Habits Overview & Streaks**
  ```http
  GET /api/habits/overview?days=7
  ```
- **Create Habit**
  ```http
  POST /api/habits
  Content-Type: application/json

  {
    "title": "Morning Exercise",
    "description": "30 minutes of running"
  }
  ```
- **Update Habit**
  ```http
  PATCH /api/habits/:habitId
  Content-Type: application/json

  {
    "title": "Morning Yoga",
    "description": "45 minute yoga session"
  }
  ```
- **Delete Habit (Soft Delete)**
  ```http
  DELETE /api/habits/:habitId
  ```
- **Toggle / Upsert Habit Log**
  ```http
  PATCH /api/habits/:habitId/log
  Content-Type: application/json

  {
    "date": "2026-01-15"
  }
  ```

### Admin Endpoints (`/api/admin`)

All admin endpoints require both authentication and an `admin` role.

- `GET /api/admin/users` - List users (without password hashes) along with habit counts and last active dates.
- `PATCH /api/admin/make-admin` - Promote a user to `admin` by `{ "email": "user@example.com" }`.

<a id="frontend-overview"></a>
## Frontend Overview

### Routes (`src/App.jsx`)
- `/` - Landing page (`LandingPage`)
- `/login` - Login and registration (`Login1`)
- `/habits` - Protected habit dashboard (`Home`)
- `/admin` - Admin-only user overview (`Admin`)

### Key Components (`src/components/`)
- `Navbar.jsx` - Navigation bar and user menu
- `HabitCard1.jsx` - Individual habit display with logging and streak info
- `HabitForm1.jsx` - Form for creating habits
- `UpdateCard.jsx` - Modal/card for editing habits
- `Check1.jsx` - Completion toggle control
- `Protected.jsx` & `AdminRoute.jsx` - Route guards for authenticated and admin users
- `Squares.jsx`, `TargetCursor.jsx`, `TypeText.jsx` - Visual and animation components
- `ui/` - Reusable Shadcn/Radix UI primitives

<a id="database-models"></a>
## Database Models

### User (`users.model.js`)
- `username`: String
- `email`: String (required, lowercase)
- `password`: String (hashed; optional for Google OAuth users)
- `googleId`: String (for Google OAuth users)
- `authProvider`: String (defaults to `"local"`)
- `role`: String (`"user"` | `"admin"`, defaults to `"user"`)
- `createdAt`: Date

### Habit (`habits.model.js`)
- `userId`: ObjectId (references `User`, required)
- `title`: String (required, trimmed)
- `description`: String
- `isActive`: Boolean (defaults to `true`)
- `createdAt`: Date (immutable)

### Habit Log (`habit_logs.model.js`)
- `habitId`: ObjectId (references `Habit`, required, indexed)
- `userId`: ObjectId (references `User`, required, indexed)
- `date`: Date (required)
- `status`: Boolean (defaults to `false`, required)
- `createdAt` / `updatedAt`: Date (via Mongoose `timestamps: true`)

<a id="security-features"></a>
## Security Features

- Password hashing with `bcryptjs`
- Stateless JWT authentication delivered via HTTP-only cookies and `Authorization` headers
- Route protection (`protect`) and role-based authorization (`admin`) middlewares
- Configurable CORS origin allowlist with credential support
- Environment-based secret management (`.env` locally, Wrangler secrets in production)
