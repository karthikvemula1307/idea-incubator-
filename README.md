# Smart Research Collaboration & Idea Incubator Platform

A full-stack MERN application for students, mentors, and administrators to collaborate on research projects and incubate innovative ideas.

## Project Structure

- `client/`: React + Vite + TailwindCSS
- `server/`: Node.js + Express + MongoDB

## Getting Started

### Prerequisites

- Node.js
- MongoDB (Local or Atlas)

### Installation

1. Clone the repo
2. Install dependencies:
   ```bash
   npm run install-all
   ```
3. Set up environment variables:
   - Create `server/.env` based on `server/.env.example`

### Running the App

Run both client and server:
```bash
npm run dev
```

### Seed Demo Data

To populate the database with demo users (Admin, Student, Mentor):
```bash
npm run seed
```

## API Routes

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get token
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Projects
- `GET /api/projects` - List all projects (query: keyword, tag, status)
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Collaboration
- `POST /api/collaboration/request` - Join request
- `PUT /api/collaboration/request/:id` - Approve/Reject
- `GET /api/collaboration/project/:projectId` - View requests

### Tasks & Updates
- `POST /api/tasks` - Create task
- `GET /api/tasks/project/:projectId` - List tasks
- `POST /api/updates` - Post progress/feedback
- `GET /api/updates/project/:projectId` - List updates
