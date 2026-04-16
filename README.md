# Task Tracker

A full-stack task management app built with React, Node.js, Express, and SQLite.

## Features

- Add, delete, and complete tasks
- Filter tasks by All / Active / Completed
- Data persists in a SQLite database

## Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | React, CSS          |
| Backend  | Node.js, Express    |
| Database | SQLite (better-sqlite3) |

## Project Structure

```
task-tracker/
├── src/                  # React frontend
│   ├── App.js
│   └── components/
│       ├── TaskForm.js
│       ├── TaskList.js
│       ├── TaskItem.js
│       └── Filter.js
└── server/               # Express backend
    ├── server.js
    ├── db.js
    └── routes/
        └── tasks.js
```

## REST API

| Method | Endpoint          | Description       |
|--------|-------------------|-------------------|
| GET    | /api/tasks        | Get all tasks     |
| GET    | /api/tasks/:id    | Get one task      |
| POST   | /api/tasks        | Create a task     |
| PUT    | /api/tasks/:id    | Update a task     |
| DELETE | /api/tasks/:id    | Delete a task     |

## Running Locally

**1. Start the backend**
```bash
cd server
npm install
npm run dev
# Runs on http://localhost:5000
```

**2. Start the frontend**
```bash
npm install
npm start
# Runs on http://localhost:3000
```
