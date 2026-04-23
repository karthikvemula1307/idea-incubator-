# Smart Research Collaboration & Idea Incubator Platform

## 1. Introduction
Smart Research Collaboration & Idea Incubator Platform is a full-stack MERN web application designed to help students, researchers, mentors, and administrators collaborate on research ideas in a structured digital environment. The platform solves a common academic problem: many innovative ideas remain unexecuted because students struggle to find the right collaborators, manage project tasks, and receive continuous guidance from mentors.

This platform provides a centralized workspace where users can publish research ideas, discover ongoing projects, request to join teams, assign tasks, track updates, and receive mentor feedback. By combining collaboration, project management, and role-based access control, the system improves transparency, accountability, and innovation within academic research communities.

## 2. Scenario Based Case Study
Consider a university where students frequently generate promising research ideas but lack a structured system to convert them into successful projects. A student may propose an idea such as an AI-based crop disease detection system. Another student with machine learning experience may want to collaborate, while a different student with UI/UX knowledge may contribute to interface design. A mentor may also review the idea and provide research guidance.

Using this platform, the project creator posts the idea, other users discover it through the dashboard, interested collaborators send join requests, the creator approves relevant members, and the team begins tracking tasks and progress inside the project workspace. Mentors can review the project and add feedback, while administrators maintain visibility over users, projects, and requests across the platform.

## 3. Problem Statement
In many institutions, research collaboration happens informally through classroom discussions, personal contacts, or ad-hoc messaging. This creates several challenges:

- difficulty finding collaborators with relevant skills
- lack of proper mentorship and feedback tracking
- poor organization of project ideas and tasks
- no centralized system for collaboration approval and team formation
- limited visibility into project progress
- inefficient communication among project stakeholders

The Smart Research Collaboration & Idea Incubator Platform addresses these issues by offering a scalable and structured web application that supports idea discovery, collaboration workflows, project tracking, and mentor involvement.

## 4. Objectives
- To provide a central platform for publishing and discovering research ideas
- To enable structured collaboration request and approval workflows
- To support role-based interaction for students, mentors, and administrators
- To allow teams to manage project tasks and progress updates
- To create a transparent and collaborative research ecosystem

## 5. System Requirements

### 5.1 Software Requirements

| Component | Requirement |
|---|---|
| Operating System | Windows 10/11, macOS, or Linux |
| Runtime | Node.js 18 or above |
| Package Manager | npm 8 or above |
| Frontend | React.js, Vite, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Authentication | JWT, bcryptjs |
| API Testing | Postman or Thunder Client |
| Code Editor | Visual Studio Code |
| Browser | Google Chrome / Firefox / Edge |

### 5.2 Hardware Requirements

| Component | Minimum Requirement |
|---|---|
| Processor | Intel Core i5 / AMD Ryzen 5 or above |
| RAM | 8 GB minimum, 16 GB recommended |
| Storage | 2 GB free space or above |
| Display | 1366 x 768 or higher |

## 6. Project Architecture
The application follows a three-tier MERN architecture:

- Presentation Layer: React frontend for UI rendering and user interaction
- Application Layer: Express backend for authentication, business logic, APIs, and authorization
- Data Layer: MongoDB database for storing users, projects, requests, tasks, and updates

### 6.1 High-Level Architecture Diagram
```mermaid
flowchart LR
    U["User (Student / Mentor / Admin)"] --> F["React Frontend"]
    F --> A["Axios API Calls"]
    A --> B["Node.js + Express Backend"]
    B --> AU["JWT Authentication + Role Middleware"]
    B --> DB["MongoDB Database"]
    DB --> U1["Users Collection"]
    DB --> P1["Projects Collection"]
    DB --> C1["CollaborationRequests Collection"]
    DB --> T1["Tasks Collection"]
    DB --> UP1["Updates Collection"]
```

### 6.2 Technical Architecture
The frontend is developed using React with Vite and Tailwind CSS. It handles user navigation, forms, dashboard views, project browsing, and role-specific pages. Axios is used to communicate with the backend.

The backend is built with Node.js and Express.js. It exposes REST APIs for authentication, project management, collaboration requests, task handling, progress updates, and analytics. JWT-based authentication secures private endpoints, while role middleware ensures that only authorized users can access specific resources.

MongoDB serves as the persistent data layer, and Mongoose is used to define schemas and relationships between entities.

## 7. ER Diagram
The major entities in the system are User, Project, CollaborationRequest, Task, Update, and Notification.

```mermaid
erDiagram
    USER ||--o{ PROJECT : creates
    USER ||--o{ COLLABORATION_REQUEST : sends
    PROJECT ||--o{ COLLABORATION_REQUEST : receives
    PROJECT ||--o{ TASK : contains
    USER ||--o{ TASK : assigned_to
    PROJECT ||--o{ UPDATE : has
    USER ||--o{ UPDATE : posts
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ NOTIFICATION : sends

    USER {
        string name
        string email
        string password
        string role
        string[] skills
        string[] interests
        string bio
    }

    PROJECT {
        string title
        string description
        string[] tags
        string status
        objectId createdBy
        objectId[] teamMembers
        objectId[] mentorIds
        date createdAt
    }

    COLLABORATION_REQUEST {
        objectId projectId
        objectId userId
        string message
        string status
        date requestedAt
    }

    TASK {
        objectId projectId
        string title
        string description
        objectId assignedTo
        string status
        date deadline
    }

    UPDATE {
        objectId projectId
        objectId userId
        string message
        string type
        date createdAt
    }

    NOTIFICATION {
        objectId recipient
        objectId sender
        string type
        objectId project
        string message
        boolean read
    }
```

## 8. Key Features

### 8.1 Authentication and Authorization
- User registration and login
- JWT-based secure authentication
- Password hashing using bcryptjs
- Role-based access control for student, mentor, and admin

### 8.2 Profile Management
- Create and update user profile
- Add academic skills and interests
- Maintain role-based identity

### 8.3 Idea and Project Management
- Create and publish research projects
- Browse all available projects
- Search and filter by title, tags, and status
- View complete project details

### 8.4 Collaboration Workflow
- Send project join requests
- Approve or reject requests
- Automatic team member addition after approval

### 8.5 Task and Progress Tracking
- Create tasks inside projects
- Assign tasks to team members
- Update task status
- Post project progress updates
- Allow mentors to post project feedback

### 8.6 Admin Analytics
- View total users, projects, and requests
- View project status distribution
- View role distribution across the platform

## 9. Roles and Responsibilities

| Role | Responsibilities |
|---|---|
| Student | Register, manage profile, create projects, browse projects, send join requests, collaborate in teams, post progress updates |
| Mentor | Review projects, provide guidance, post feedback, participate in task oversight |
| Admin | Monitor platform activity, access analytics, manage system-level visibility and control |
| Project Creator | Publish project ideas, review join requests, approve or reject members, manage project tasks |

## 10. User Flow

### 10.1 Student Flow
1. Register and log in
2. Update profile with skills and interests
3. Browse projects or create a new project idea
4. Request to join a project
5. Get approval from project creator
6. Work on tasks and post updates

### 10.2 Mentor Flow
1. Log in to the platform
2. Review projects
3. Access project workspace
4. Provide feedback and academic suggestions

### 10.3 Admin Flow
1. Log in as administrator
2. Access admin dashboard
3. Review system statistics
4. Monitor user and project distribution

### 10.4 User Flow Diagram
```mermaid
flowchart TD
    A["User Registers / Logs In"] --> B["Profile Setup"]
    B --> C["Browse Projects"]
    B --> D["Create Project"]
    C --> E["Send Join Request"]
    E --> F["Creator Reviews Request"]
    F --> G["Approved / Rejected"]
    G -->|Approved| H["Join Team"]
    H --> I["View Tasks"]
    I --> J["Post Updates"]
    J --> K["Mentor Feedback"]
    K --> L["Project Progress Tracking"]
```

## 11. MVC Pattern
The backend follows the Model-View-Controller architectural style.

### 11.1 Model Layer
The model layer is implemented using Mongoose schemas and includes:
- `User.js`
- `Project.js`
- `CollaborationRequest.js`
- `Task.js`
- `Update.js`
- `Notification.js`

### 11.2 Controller Layer
The controller layer contains the business logic and includes:
- `authController.js`
- `projectController.js`
- `collaborationController.js`
- `taskController.js`
- `updateController.js`
- `analyticsController.js`

### 11.3 View / Route Layer
The route layer maps HTTP requests to controller actions:
- `authRoutes.js`
- `projectRoutes.js`
- `collaborationRoutes.js`
- `taskRoutes.js`
- `updateRoutes.js`
- `analyticsRoutes.js`

### 11.4 MVC Diagram
```mermaid
flowchart LR
    R["Routes / API Endpoints"] --> C["Controllers"]
    C --> M["Mongoose Models"]
    M --> DB["MongoDB"]
    DB --> C
    C --> RES["JSON Response"]
```

## 12. Project Setup and Configuration

### 12.1 Project Folder Structure
```text
karthikfullstack/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── seed.js
├── package.json
└── README.md
```

### 12.2 Installation Steps
1. Open the project folder in Visual Studio Code.
2. Install root dependencies:
   ```bash
   npm install
   ```
3. Install client and server dependencies if required:
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```
4. Create `server/.env` using `server/.env.example`
5. Add MongoDB connection string and JWT secret
6. Run the project:
   ```bash
   npm run dev
   ```

### 12.3 Demo Data
The project includes a seed file to create demo users:
- Admin: `admin@example.com`
- Student: `student@example.com`
- Mentor: `mentor@example.com`

Default password for demo accounts:
```text
password123
```

## 13. Backend Development

### 13.1 Backend Modules

| Module | Purpose |
|---|---|
| `config/db.js` | Connects the backend to MongoDB |
| `middleware/authMiddleware.js` | Verifies JWT token and protects private routes |
| `middleware/errorMiddleware.js` | Handles errors centrally |
| `controllers/authController.js` | Handles register, login, and profile logic |
| `controllers/projectController.js` | Manages project creation, listing, update, deletion, and recommendations |
| `controllers/collaborationController.js` | Handles join requests and approval workflow |
| `controllers/taskController.js` | Handles task creation, listing, and updates |
| `controllers/updateController.js` | Handles progress updates and mentor feedback |
| `controllers/analyticsController.js` | Provides admin dashboard statistics |

### 13.2 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive token |
| GET | `/api/auth/profile` | Fetch profile of logged-in user |
| PUT | `/api/auth/profile` | Update profile |
| GET | `/api/projects` | View all projects with filters |
| POST | `/api/projects` | Create a new project |
| GET | `/api/projects/:id` | View project details |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |
| GET | `/api/projects/recommended` | Get recommended projects based on skills |
| POST | `/api/collaboration/request` | Send join request |
| PUT | `/api/collaboration/request/:id` | Approve or reject request |
| GET | `/api/collaboration/project/:projectId` | Get all requests for a project |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks/project/:projectId` | Get project tasks |
| PUT | `/api/tasks/:id` | Update task |
| POST | `/api/updates` | Post progress update or mentor feedback |
| GET | `/api/updates/project/:projectId` | Get project updates |
| GET | `/api/analytics/stats` | Get admin analytics |

## 14. Database Development

### 14.1 Collections Used

| Collection | Purpose |
|---|---|
| Users | Stores user account and profile details |
| Projects | Stores research ideas and project records |
| CollaborationRequests | Stores join requests made by users |
| Tasks | Stores project task assignments and status |
| Updates | Stores progress updates and mentor feedback |
| Notifications | Stores platform notifications |

### 14.2 Schema Summary

| Entity | Important Fields |
|---|---|
| User | name, email, password, role, skills, interests, bio |
| Project | title, description, tags, createdBy, teamMembers, mentorIds, status |
| CollaborationRequest | projectId, userId, message, status, requestedAt |
| Task | projectId, title, description, assignedTo, status, deadline |
| Update | projectId, userId, message, type, createdAt |
| Notification | recipient, sender, type, project, message, read |

## 15. Frontend Development

### 15.1 Frontend Structure

| Folder / File | Purpose |
|---|---|
| `src/App.jsx` | Defines all application routes |
| `src/context/AuthContext.jsx` | Manages authentication state |
| `src/api/index.js` | Configures Axios for backend communication |
| `src/components/Layout.jsx` | Shared application layout |
| `src/components/Navbar.jsx` | Role-aware navigation bar |
| `src/components/ProtectedRoute.jsx` | Protects private and admin-only routes |
| `src/pages/Landing.jsx` | Public landing page |
| `src/pages/Login.jsx` | User login page |
| `src/pages/Signup.jsx` | User signup page |
| `src/pages/Profile.jsx` | Profile creation and update page |
| `src/pages/Dashboard.jsx` | Project browsing and recommendations page |
| `src/pages/CreateProject.jsx` | Project creation form |
| `src/pages/ProjectDetails.jsx` | Project workspace with tabs |
| `src/pages/MyProjects.jsx` | Lists created and joined projects |
| `src/pages/AdminDashboard.jsx` | Admin analytics page |
| `src/pages/NotFound.jsx` | 404 fallback page |

### 15.2 Frontend Features
- Responsive navigation and layout
- Authentication-aware route protection
- Search and filter functionality for projects
- Modern card-based project listing
- Detailed project workspace for team collaboration
- Role-sensitive admin dashboard

## 16. Output Screenshots Section
Use this section in your report and insert actual screenshots from the running application.

| Screenshot Title | What to Capture | Caption |
|---|---|---|
| Landing Page | Public home page with hero section and navigation | Landing page of the Smart Research Collaboration & Idea Incubator Platform |
| Signup Page | User registration form | User registration page for creating a new account |
| Login Page | Authentication form | Login page for secure access to the platform |
| Dashboard Page | Project list with filters and recommendations | Research dashboard showing project discovery and filtering |
| Create Project Page | Form to publish a research idea | Project idea submission page |
| Project Details Page | Overview tab with team members | Detailed project workspace showing project overview and team |
| Task Management Page | Tasks tab with create/update task controls | Task management interface within the project workspace |
| Updates and Feedback Page | Updates tab showing progress and mentor feedback | Project updates and mentor feedback section |
| My Projects Page | Created and joined projects | Personal workspace showing owned and joined projects |
| Admin Dashboard | Statistics and charts | Admin analytics dashboard with system-level insights |
| Profile Page | User profile editing form | Profile management page for updating skills and interests |

## 17. Suggested Tables for Final Report

### 17.1 Role Access Table

| Feature | Student | Mentor | Admin |
|---|---|---|---|
| Register and Login | Yes | Yes | Yes |
| Update Profile | Yes | Yes | Yes |
| Create Project | Yes | Yes | Yes |
| Browse Projects | Yes | Yes | Yes |
| Send Join Request | Yes | Yes | Yes |
| Approve Join Request | Project Creator Only | No | Yes |
| Create Task | Project Creator Only | Yes | Yes |
| Post Progress Update | Yes | No | Yes |
| Post Feedback | No | Yes | Yes |
| View Analytics | No | No | Yes |

### 17.2 Module Summary Table

| Layer | Technologies Used |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Axios, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Security | JWT, bcryptjs |
| Tools | VS Code, Postman, npm |

## 18. Conclusion
The Smart Research Collaboration & Idea Incubator Platform successfully implements a complete MERN-based collaboration system for academic research workflows. The application supports user authentication, project publishing, collaborator onboarding, task management, mentor feedback, and admin analytics within a centralized web platform. The system demonstrates practical usage of full-stack web development concepts such as REST APIs, role-based authorization, MongoDB schema modeling, protected routes, and responsive frontend development.

This project can be further enhanced in the future by adding real-time notifications, chat, email alerts, GitHub integration, file uploads, and richer analytics dashboards.

## 19. Screenshot Capture Checklist
Before final submission, capture screenshots in this order:
1. Landing page
2. Signup page
3. Login page
4. Dashboard page
5. Create Project page
6. My Projects page
7. Project Details overview tab
8. Tasks tab
9. Updates tab
10. Admin dashboard

## 20. Optional Submission Items
- Demo video link
- GitHub repository link
- MongoDB schema screenshots
- API testing screenshots from Postman
- Architecture diagram exported as PNG
- ER diagram exported as PNG
