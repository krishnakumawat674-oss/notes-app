# API testing (Thunder Client / Postman)

Test the backend **without** the React UI. This is how professionals isolate bugs.

Base URL: `http://localhost:5000`

---

## 0. Health check

- **GET** `/api/health`
- Expect: `{ "ok": true, ... }`

---

## 1. Sign up

- **POST** `/api/auth/signup`
- Headers: `Content-Type: application/json`
- Body:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "secret123"
}
```

- Expect: `201` with `{ token, user }`
- Copy the `token` value.

---

## 2. Log in

- **POST** `/api/auth/login`
- Body:

```json
{
  "email": "alex@example.com",
  "password": "secret123"
}
```

---

## 3. Who am I?

- **GET** `/api/auth/me`
- Headers: `Authorization: Bearer PASTE_TOKEN_HERE`

---

## 4. Create a note

- **POST** `/api/notes`
- Headers:
  - `Authorization: Bearer PASTE_TOKEN_HERE`
  - `Content-Type: application/json`
- Body:

```json
{
  "title": "Internship prep",
  "content": "Explain JWT and CRUD clearly."
}
```

---

## 5. List notes

- **GET** `/api/notes`
- Headers: `Authorization: Bearer PASTE_TOKEN_HERE`

---

## 6. Update note

- **PUT** `/api/notes/NOTE_ID`
- Body:

```json
{
  "title": "Updated title",
  "content": "Updated body"
}
```

---

## 7. Delete note

- **DELETE** `/api/notes/NOTE_ID`
- Headers: `Authorization: Bearer PASTE_TOKEN_HERE`

---

## Common failures (learn to debug)

| Symptom | Likely cause |
|---------|----------------|
| `ECONNREFUSED` / server won’t start | MongoDB URI wrong or DB not reachable |
| CORS error in browser | Frontend origin not allowed / wrong port |
| `401 Not authorized` | Missing/expired token, or typo in `Bearer ` |
| `404 Note not found` | Wrong id, or note belongs to another user |

**Concept:** Always test API alone first. If API works and UI fails, the bug is in React/fetch — not the database.
