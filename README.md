# TaskFlow — Full-Stack Task Manager

A full-stack task management app built with **React + TypeScript**, **Node.js + Express**, and **MongoDB**.

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, TypeScript, Vite          |
| Backend   | Node.js, Express, TypeScript        |
| Database  | MongoDB + Mongoose                  |
| Auth      | JWT (JSON Web Tokens) + bcrypt      |
| HTTP      | Axios (with interceptors)           |

---

## Folder Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── models/          # Mongoose schemas (User, Task)
│   │   ├── controllers/     # Business logic (auth, tasks)
│   │   ├── routes/          # Express route definitions
│   │   ├── middleware/       # JWT auth middleware
│   │   └── server.ts        # Express app entry point
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios instance
│   │   ├── components/      # Navbar, TaskCard, TaskModal
│   │   ├── hooks/           # useAuth, useTasks
│   │   ├── pages/           # LoginPage, RegisterPage, DashboardPage
│   │   ├── types/           # TypeScript interfaces
│   │   ├── App.tsx          # Routes
│   │   ├── main.tsx         # React entry point
│   │   └── styles.css       # Global styles
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

---

## Quick Start

### Prerequisites
- Node.js v18+
- MongoDB running locally (or a MongoDB Atlas URI)

---

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create your .env file from the example
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET

# Start development server
npm run dev
# Backend runs on http://localhost:5000
```

### 3. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Start development server
npm run dev
# Frontend runs on http://localhost:5173
```

### 4. Open in browser
Visit **http://localhost:5173** → Register an account → Start adding tasks!

---

## API Endpoints

### Auth
| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| POST   | /api/auth/register  | Create new account |
| POST   | /api/auth/login     | Login, get token   |

### Tasks (all require `Authorization: Bearer <token>`)
| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/tasks      | Get all tasks for user   |
| POST   | /api/tasks      | Create new task          |
| PUT    | /api/tasks/:id  | Update task by ID        |
| DELETE | /api/tasks/:id  | Delete task by ID        |

---

## Push to GitHub

### Step 1: Create a new repo on GitHub
Go to https://github.com/new and create a new **empty** repo called `task-manager`

### Step 2: Initialize git in your project folder
```bash
# From the task-manager root folder
git init
git add .
git commit -m "Initial commit: Full-stack task manager"
```

### Step 3: Connect and push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git branch -M main
git push -u origin main
```

### Step 4: Verify
Visit `https://github.com/YOUR_USERNAME/task-manager` — your code is live!

---

## Features

- **JWT Authentication** — Secure register/login with hashed passwords
- **Full CRUD** — Create, read, update, delete tasks
- **Task Filters** —  To Do / In Progress / Done
- **Priority Levels** — Low, Medium, High with color badges
- **Due Dates** — With overdue detection
- **Protected Routes** — Dashboard only accessible when logged in
- **Persistent Auth** — Stays logged in on page refresh

---

