# Notes — Full-Stack Learning Project

A beginner-friendly **notes app** built with:

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Atlas or local)
- **Auth:** JWT + bcrypt

You build this to learn how real apps are structured — not to copy-paste without understanding.

## Live demo

- App: https://notes-app-seven-beige.vercel.app/
- API health: https://notes-app-api-aevo.onrender.com/api/health

Note: the free Render API may sleep when idle; the first request can take about a minute.

---

## Project structure

```
new-proejct/
├── frontend/          # React UI (port 5173)
├── backend/           # Express API (port 5000)
│   └── src/
│       ├── config/    # DB connection
│       ├── models/    # User, Note schemas
│       ├── routes/    # URL → controller mapping
│       ├── controllers/
│       ├── middleware/ # auth + errors
│       └── server.js
├── LEARNING.md        # Concepts + career tips
└── API_TESTING.md     # How to test with Thunder Client / Postman
```

---

## Setup (first time)

### 1. Install dependencies

```bash
cd frontend
npm install

cd ../backend
npm install
```

### 2. Configure environment

Backend ships with `backend/.env` ready for learning:

```env
PORT=5000
MONGODB_URI=memory
JWT_SECRET=dev_notes_app_secret_change_in_production
FRONTEND_ORIGIN=http://localhost:5173
```

`MONGODB_URI=memory` starts an in-memory database so you can code today without installing MongoDB. Data resets when the server stops.

**Next level — MongoDB Atlas (cloud, free, persistent data):**

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a database user + allow network access (`0.0.0.0/0` for learning)
3. Copy the connection string into `backend/.env` as `MONGODB_URI`
4. Replace `<password>` and add a DB name, e.g. `...mongodb.net/notesapp?...`

Frontend API URL: `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run both servers

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173 — sign up, then create notes.

---

## What you can do

- Sign up / log in
- Create, read, update, delete **your** notes
- JWT protects note routes (other users cannot see your notes)

---

## Git basics (practice these)

```bash
git status                 # what changed?
git add .                  # stage files (do NOT stage .env)
git commit -m "message"    # save a snapshot
git log --oneline          # history
```

Concept: Git is a time machine for your code. Companies use it every day for review and collaboration.

---

## Interview talking points

See [LEARNING.md](LEARNING.md) for concepts and how to explain this project in interviews.

## About

This is a full-stack Notes app where you can create, read, update, and delete personal notes after signing up or logging in.

**Tech stack:** React (Vite + Tailwind) on the frontend, Express on the backend, and MongoDB with Mongoose for data. The backend uses routes, middleware, and controllers. The frontend has `AuthForm` for login/signup, `NotesApp` for the notes workspace, and `AuthContext` to store the user/token (token in `localStorage` and sent as `Authorization: Bearer ...`).

**Auth:** Passwords are hashed with bcrypt. After login/signup, the API returns a JWT that includes the user id. Protected note routes verify that token before any CRUD.

**What I learned:** Centralizing HTTP calls in `api.js` keeps the code cleaner. I write each API call once, then reuse it from components.

**How to run:**
1. In `backend`, set up `.env`, then run `npm run dev` (API on port 5000).
2. In `frontend`, run `npm run dev` and open `http://localhost:5173`.
3. CORS allows the frontend origin (`5173`) to call the backend.