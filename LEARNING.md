# Learning notes — how this project maps to a software engineering career

Read this while you explore the code. The goal is understanding, not memorizing syntax.

---

## 1. Full-stack mental model

```text
Browser (React)
   │  HTTP JSON (fetch)
   ▼
API (Express routes + controllers)
   │  Mongoose queries
   ▼
Database (MongoDB)
```

**Why it matters:** Almost every product company splits UI / API / data. Internships expect you to explain this flow clearly.

**Debug tip:** If the UI fails, open DevTools → Network. Is the request sent? Status 401? 500? CORS error? That tells you which layer broke.

---

## 2. REST + CRUD

| Action | HTTP method | Example route |
|--------|-------------|---------------|
| Create | POST | `/api/notes` |
| Read   | GET | `/api/notes`, `/api/notes/:id` |
| Update | PUT | `/api/notes/:id` |
| Delete | DELETE | `/api/notes/:id` |

**Career tip:** In interviews, say “CRUD” and name the verbs. Then mention status codes: `201` created, `400` bad input, `401` unauthorized, `404` not found.

---

## 3. Express building blocks

- **Route** — matches URL + method
- **Middleware** — runs before the handler (`protect`, `express.json`, CORS)
- **Controller** — business logic (create user, save note)
- **Model** — document shape + DB access

**Why folders?** Real codebases grow. Separating concerns makes features easier to review and test.

---

## 4. MongoDB + Mongoose

- A **document** is like one note row (but flexible JSON-like data)
- A **collection** is a group of documents (`notes`, `users`)
- **Schema** defines required fields, types, indexes
- `user: ObjectId` links a note to its owner

**Career tip:** Know the difference between SQL tables and document collections. Many internships use either Postgres or Mongo — the relationship idea (owner → notes) is the same.

---

## 5. Authentication (JWT)

1. Signup/login checks email + password
2. Password is **hashed** with bcrypt (never store plain text)
3. Server returns a **JWT** (signed token)
4. Frontend stores token (here: `localStorage`)
5. Later requests send `Authorization: Bearer <token>`
6. `protect` middleware verifies the token and sets `req.user.id`

**Interview line:** “We use JWT so the API stays stateless; each request proves identity without server session memory.”

**Security note for later learning:** `localStorage` is simple for learning; production apps often prefer httpOnly cookies to reduce XSS risk.

---

## 6. React concepts used here

- **Components** — `AuthForm`, `NotesApp`
- **State** — `useState` for form fields, notes list, loading/error
- **Effects** — `useEffect` to load notes / restore session
- **Context** — `AuthProvider` shares `token` + `user` without prop drilling
- **Controlled inputs** — input value comes from state

**Career tip:** Senior engineers care that you handle **loading** and **error** states. Empty happy-path demos look junior.

---

## 7. Git (beginner practice)

- Working tree → staged → commit
- Commit often with clear messages: `Add note delete endpoint`
- Never commit `.env` (secrets)

Companies use Git for code review (pull requests). Knowing `status`, `diff`, `add`, `commit`, `log` is enough to start.

---

## 8. How to talk about this project in interviews

Use this story:

> “I built a full-stack notes app to practice the request lifecycle. React calls a REST API, Express validates JWT auth, and MongoDB stores per-user notes. I handled loading/error states on the client and centralized API errors on the server. Next I’d add tests and deploy frontend + API separately.”

Then be ready to dive into **one** deep topic: JWT, mongoose refs, or CORS.
