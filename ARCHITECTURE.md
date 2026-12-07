# HabbitTracker — Architecture

```mermaid
graph TB
    subgraph Client["🖥️ Frontend  (React + Vite · port 5173)"]
        direction TB
        Pages["Pages\nLandingPage · Login · Home · Admin"]
        Components["Components\nNavbar · HabitCard · HabitForm\nUpdateCard · Protected · AdminRoute"]
        Pages --> Components
    end

    subgraph Server["⚙️ Backend  (Node / Express · port 3000)"]
        direction TB
        Routes["Routes\n/api/auth · /api/habits · /api/admin"]
        Middleware["Middleware\nprotect (JWT) · admin"]
        Controllers["Controllers\nauth · habits · admin"]a
        Services["Services\nauth.services · habits.services"]
        Repos["Repositories\nhabits · user"]

        Routes --> Middleware --> Controllers --> Services --> Repos
    end

    subgraph DB["🗄️ MongoDB"]
        Users[("users")]
        Habits[("habits")]
        HabitLogs[("habit_logs")]
    end

    subgraph Infra["🐳 Docker Compose"]
        Client
        Server
        DB
    end

    Client -- "HTTP REST" --> Routes
    Repos --> Users & Habits & HabitLogs
```

## Layer Responsibilities

| Layer | Location | Purpose |
|---|---|---|
| **Pages** | `frontend/src/pages/` | Route-level views |
| **Components** | `frontend/src/components/` | Reusable UI & guards |
| **Routes** | `backend/routes/` | API endpoint definitions |
| **Middleware** | `backend/middlewares/` | JWT auth & role check |
| **Controllers** | `backend/controllers/` | Request / response handling |
| **Services** | `backend/services/` | Business logic |
| **Repositories** | `backend/repositories/` | DB query abstraction |
| **Models** | `backend/models/` | Mongoose schemas |
| **Database** | MongoDB (Docker volume) | Persistent data store |
