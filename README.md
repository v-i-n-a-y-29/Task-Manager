# Task Manager

A simple full-stack Task Manager application built with React, Express, and MongoDB.

## Tech Stack

- **Frontend**: React (Vite)
- **Backend**: Node.js + Express
- **Database**: MongoDB (via Mongoose)

## Project Structure

```
task-manager/
├── backend/
│   ├── controllers/taskController.js
│   ├── middleware/errorHandler.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   └── .env
└── frontend/
    └── src/
        ├── api/tasks.js
        ├── components/
        │   ├── AddTaskForm.jsx
        │   ├── TaskItem.jsx
        │   └── TaskList.jsx
        ├── App.jsx
        └── index.css
```

## Prerequisites

- Node.js (v18+)
- MongoDB running locally on port 27017

## Setup & Run

### 1. Start MongoDB

Make sure MongoDB is running locally:
```bash
mongod
```

### 2. Backend

```bash
cd backend
npm install
npm run dev
```

Server starts at `http://localhost:5000`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`

## API Endpoints

| Method | Endpoint     | Description          |
|--------|--------------|----------------------|
| GET    | /tasks       | Return all tasks     |
| POST   | /tasks       | Create a new task    |
| PATCH  | /tasks/:id   | Update a task        |
| DELETE | /tasks/:id   | Delete a task        |

### Example Requests

**Create a task**
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'
```

**Toggle completion**
```bash
curl -X PATCH http://localhost:5000/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a task**
```bash
curl -X DELETE http://localhost:5000/tasks/<id>
```

## Features

- Create, view, edit, and delete tasks
- Mark tasks as completed
- Filter tasks by All / Active / Completed
- Loading and error states
- Input validation (frontend + backend)
- Persists data in MongoDB

## Assumptions & Trade-offs

- No authentication — single user assumed for simplicity given the 1-2 hour scope
- MongoDB runs locally; connection URI is in `.env`
- Tasks are sorted newest-first from the API
- No pagination — acceptable for a small task list
