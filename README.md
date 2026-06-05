# TaskFlow - CRUD Task Manager API & Client

A clean, responsive, and student-friendly full-stack Task Manager application built for the TechR Business Solutions Build & Ship 2026 Internship selection process. 

The backend is developed with Express.js and features **local JSON file storage** (no database setup required), while the frontend is built using React with Redux Toolkit and Tailwind CSS.

---

## Technical Specifications & Features

- **Local Storage**: Auto-persists task records directly into a local JSON file (`server/data/tasks.json`). If the folder or file doesn't exist, the server automatically initializes them on start!
- **Task Schema**: Matches the requirements exactly:
  - `id`: Unique string UUID generated using Node's standard `crypto.randomUUID()`.
  - `title`: Non-empty task title.
  - `description`: Optional text details.
  - `status`: Strictly validates values to be `'pending'` or `'done'`.
  - `created_at`: Automatic ISO date string.
- **Bonus Scope (Sorting & Filtering)**:
  - **Filter**: Filter by status via `/tasks?status=pending` or `done` query parameters.
  - **Sorting**: Route sorting by `/tasks?sortBy=created_at&order=desc` or `asc` (defaults to descending/newest first).
- **Validation**: Gracefully rejects requests with missing or empty titles (returns `400 Bad Request`) or invalid statuses, and returns `404 Not Found` for nonexistent task IDs.
- **Unit Tests**: Full Express API route integration testing written with Jest & Supertest.

---

## Project Structure

```text
task-manager/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── app/            # Redux store configuration
│   │   ├── components/     # Reusable UI (Navbar, TaskForm, TaskItem, TaskList)
│   │   ├── features/       # State slice (tasksSlice)
│   │   ├── pages/          # Pages (Home dashboard, 404 NotFound)
│   │   ├── index.css       # Tailwind base directive
│   │   └── App.jsx         # Navigation routes
│   └── vite.config.js      # Vite config utilizing @tailwindcss/vite
└── server/                 # Express.js Backend
    ├── data/               # Folder where tasks.json resides
    ├── routes/             # REST API routing (routes/tasks.js)
    ├── tests/              # Unit tests (tests/tasks.test.js)
    ├── utils/              # File helper (utils/db.js)
    └── index.js            # Express server entry point
```

---

## API Endpoints

All routes are mounted directly on `/tasks`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/tasks` | List all tasks (supports query parameter filters `?status=pending` or `?status=done`, and sorting `?sortBy=created_at&order=desc` / `asc`) |
| `POST` | `/tasks` | Create a new task (body: `title` [required], `description` [optional]) |
| `GET` | `/tasks/:id` | Get details of a single task |
| `PUT` | `/tasks/:id` | Update task details (`title`, `description`, `status`) |
| `DELETE` | `/tasks/:id` | Delete task by ID |

### Sample JSON Payloads

#### Create Task Request (`POST /tasks`)
```json
{
  "title": "Finish internship assignment",
  "description": "Clean up files and submit GitHub repository link"
}
```
*Response (`201 Created`):*
```json
{
  "id": "7a35123d-0cf3-4089-8d18-2e0618037b51",
  "title": "Finish internship assignment",
  "description": "Clean up files and submit GitHub repository link",
  "status": "pending",
  "created_at": "2026-06-05T13:16:00.000Z"
}
```

#### Update Task Request (`PUT /tasks/:id`)
```json
{
  "title": "Finish internship assignment (Updated)",
  "status": "done"
}
```
*Response (`200 OK`):*
```json
{
  "id": "7a35123d-0cf3-4089-8d18-2e0618037b51",
  "title": "Finish internship assignment (Updated)",
  "description": "Clean up files and submit GitHub repository link",
  "status": "done",
  "created_at": "2026-06-05T13:16:00.000Z"
}
```

---

## Setup & Running Instructions

### Prerequisites
- Node.js (v18+ recommended)

### 1. Run the Backend API
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express development server:
   ```bash
   npm run dev
   ```
   *The server starts on port `5000`.*

4. **Run Unit Tests**:
   To execute the Jest integration tests, run:
   ```bash
   npm run test
   ```

### 2. Run the React Frontend Client
1. Open a new terminal window and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development client:
   ```bash
   npm run dev
   ```
4. Open your web browser to **[http://localhost:5173](http://localhost:5173)** to interact with the dashboard.
