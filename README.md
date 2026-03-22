# HabitTracker

A full-stack web application project for tracking daily habits and building positive routines. Built with Express.js, MongoDB, and React.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Components](#frontend-components)
- [Database Models](#database-models)
- [Security Features](#security-features)

<a id="features"></a>
## ✨ Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Habit Management**: Create, read, update, and delete habits
- **Habit Logging**: Track habit completion with timestamps
- **User Dashboard**: View all habits and their completion status
- **Protected Routes**: Secure endpoints with JWT middleware

<a id="tech-stack"></a>
## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn
- **State Management**: React hooks

<a id="project-structure"></a>
## 📂 Project Structure

```
HabitTracker/
├── backend/
│   ├── config/              # Configuration files
│   ├── controllers/         # Request handlers
│   ├── middlewares/         # Express middlewares
│   ├── models/             # MongoDB schemas
│   ├── repositories/       # Data access layer
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   ├── utils/              # Utility functions
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env                # Environment variables
│
├── frontend/
│   └── habbit-tracker/
│       ├── src/
│       │   ├── pages/      # Page components
│       │   ├── components/ # Reusable components
│       │   ├── lib/        # Utility functions
│       │   ├── assets/     # Static assets
│       │   ├── App.jsx
│       │   └── main.jsx
│       ├── package.json
│       ├── vite.config.js
│       ├── tailwind.config.js
│       └── tsconfig.json
│
└── README.md
```

<a id="prerequisites"></a>
## 📦 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or via cloud)
- **Docker & Docker Compose** (Optional, for containerized version)

<a id="installation"></a>
## 🚀 Installation

### 🐳 Using Docker (Recommended)

The easiest way to run the entire application (Frontend, Backend, and MongoDB) is using Docker Compose.

1. Ensure you have Docker and Docker Compose installed.
2. Copy the example environment file:
```bash
cp backend/.env.example backend/.env
```
3. Update values in `backend/.env` if needed (see [Configuration](#%E2%9A%99%EF%B8%8F-configuration)).
4. From the project root, build and start the containers:
```bash
docker-compose up --build
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **MongoDB**: Automatically runs internally with a persistent volume

To run in detached mode, use `docker-compose up -d --build`.
To stop the application, run `docker-compose down`.

---
<br>

### 💻 Manual Setup

#### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Install dotenv (if not already installed):
```bash
npm install dotenv
```

#### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend/habbit-tracker
```

2. Install dependencies:
```bash
npm install
```

<a id="configuration"></a>
## ⚙️ Configuration

### Backend Environment Variables

Copy the example file and edit it:

```bash
cp backend/.env.example backend/.env
```

Required and optional variables in `backend/.env`:

```env
# App
NODE_ENV=development
PORT=3000

# MongoDB Connection
MONGODB_URI=mongodb://127.0.0.1:27017/habit-tracker

# Auth
JWT_SECRET=your_secret_key_here
SESSION_SECRET=your_session_secret_here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

**Important**: Use strong random secrets for `JWT_SECRET` and `SESSION_SECRET` in production.

### Frontend Configuration

The frontend is configured to connect to the backend at `http://localhost:3000`. Update the API base URL in the frontend components if your backend runs on a different port.

<a id="running-the-application"></a>
## ▶️ Running the Application (Manual Setup Only)

If you are not using Docker, you will need to start the servers manually.

### Start the Backend Server

```bash
cd backend

# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:3000`

### Start the Frontend Development Server

```bash
cd frontend/habbit-tracker

npm run dev
```

The frontend will run on `http://localhost:5173`

<a id="api-documentation"></a>
## 📡 API Documentation

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password"
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure_password"
}

Response:
{
  "token": "jwt_token",
  "user": { ... }
}
```

### Habit Endpoints

All habit endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

#### Create Habit
```
POST /api/habits
{
  "title": "Morning Exercise",
  "description": "30 minutes of running"
}
```

#### Get All Habits
```
GET /api/habits
```

#### Get Habit by ID
```
GET /api/habits/:habitId
```

#### Update Habit
```
PUT /api/habits/:habitId
{
  "title": "Morning Yoga",
  "description": "1 hour yoga session"
}
```

#### Delete Habit
```
DELETE /api/habits/:habitId
```

#### Log Habit (Mark as completed)
```
POST /api/habits/:habitId/log
{
  "date": "2024-02-11"
}
```

<a id="frontend-components"></a>
## 🎨 Frontend Components

- **Navbar**: Navigation component
- **HabitCard**: Display individual habit cards
- **HabitForm**: Form for creating/editing habits
- **TypeText**: Text animation component
- **TargetCursor**: Custom cursor component
- And more UI components in `ui/` folder

<a id="database-models"></a>
## 📝 Database Models

### User Model
- username
- email
- password (hashed)
- createdAt

### Habit Model
- userId (reference to User)
- title
- description
- createdAt
- updatedAt

### Habit Log Model
- habitId (reference to Habit)
- userId (reference to User)
- date
- completed
- createdAt

<a id="security-features"></a>
## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with middleware
- Environment variables for sensitive data
- CORS configuration

---

**Last Updated**: March 2026
