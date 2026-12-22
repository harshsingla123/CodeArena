<div align="center">

# CodeArena

### Code together, learn together.

A full-stack platform for practicing technical interviews in pairs: pick a problem, invite a partner, talk over video and chat, and run code right in the browser.

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Clerk](https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)

[Features](#-features) •
[How it works](#-how-it-works) •
[Getting started](#-getting-started) •
[API](#-api-reference)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🎥 Live interview rooms
- One-to-one sessions with **video** and **chat** (Stream)
- Rooms hold **two people**: a host and a participant
- Host-only **End Session**; the participant returns to the dashboard automatically

</td>
<td width="50%" valign="top">

### 💻 In-browser coding
- **Monaco** editor, the same editor that powers VS Code
- Run **JavaScript**, **Python**, and **Java** through the **Piston** API
- Starter code for every problem and language

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧩 Solo practice
- Problems with descriptions, examples, and constraints
- **Automatic output checks**, with confetti 🎉 when all tests pass

</td>
<td width="50%" valign="top">

### 📊 Dashboard
- Create, browse, and join **active sessions**
- Stats and a history of your **completed sessions**
- **Clerk** sign-in, with users synced to MongoDB and Stream

</td>
</tr>
</table>

---

## 🛠 Tech stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router, Tailwind CSS 4, DaisyUI, TanStack React Query, Monaco Editor |
| **Backend** | Node.js, Express 5, MongoDB (Mongoose) |
| **Services** | Clerk (auth), Stream (video and chat), Inngest (user sync), Piston (code execution) |

---

## ⚙ How it works

### User flow

```mermaid
flowchart TD
    A([Sign in with Clerk]) --> B[Dashboard]
    B -->|Create| C[Pick a problem]
    C --> D[Session saved + Stream call and chat created]
    D --> E[Listed in Active sessions]
    B -->|Join| E
    E --> F[Live session: video, chat, code editor]
    F --> G[Run code via Piston]
    G --> F
    F -->|Host ends| H([Session completed, saved to history])
```

### Architecture

```mermaid
flowchart LR
    FE[React frontend] -- API calls --> BE[Express backend]
    FE -- sign in --> Clerk[(Clerk)]
    FE -- video and chat --> Stream[(Stream)]
    BE -- run code --> Piston[(Piston, self-hosted)]
    BE --> Mongo[(MongoDB)]
    BE --> Stream
    Clerk -- user events --> Inngest[(Inngest)] --> BE
```

### Session lifecycle

```mermaid
sequenceDiagram
    actor Host
    actor Guest
    participant API as Express API
    participant DB as MongoDB
    participant S as Stream
    Host->>API: POST /api/sessions
    API->>DB: Save session (status: active)
    API->>S: Create video call + chat channel
    Guest->>API: POST /api/sessions/:id/join
    API->>DB: Claim the participant seat
    API->>S: Add guest to chat channel
    Host->>S: Join video call and chat
    Guest->>S: Join video call and chat
    Host->>API: POST /api/sessions/:id/end
    API->>DB: Mark session completed
    API->>S: Delete call + chat channel
    Note over Guest: Polling sees "completed"<br/>and returns to the dashboard
```

**Authentication:** every API request carries the user's Clerk token. The backend's `protectRoute` middleware verifies it and loads the MongoDB user. Inngest keeps MongoDB and Stream in sync when Clerk creates or deletes a user, and `protectRoute` creates any user that hasn't been synced yet.

---

## 🧩 Problem bank

| Problem | Difficulty |
| --- | --- |
| Two Sum | 🟢 Easy |
| Reverse String | 🟢 Easy |
| Valid Palindrome | 🟢 Easy |
| Maximum Subarray | 🟡 Medium |
| Container With Most Water | 🟡 Medium |

To add a problem, add an entry to `PROBLEMS` in [`frontend/src/data/problems.js`](frontend/src/data/problems.js) with its description, examples, constraints, starter code, and expected output.

---

## 📁 Project structure

```text
CodeArena/
├── backend/src/
│   ├── controller/      # Route handlers (sessions, chat token, code runner)
│   ├── lib/             # DB, env, Inngest functions, Stream clients
│   ├── middleware/      # protectRoute: Clerk auth + user sync
│   ├── models/          # User, Session
│   ├── routes/          # Express routers
│   └── server.js        # App entry point
└── frontend/src/
    ├── api/             # API client functions
    ├── components/      # Editor, output, video call, dashboard cards
    ├── data/            # Problem bank
    ├── hooks/           # React Query hooks, Stream client hook
    ├── lib/             # Axios, Piston, Stream helpers
    └── pages/           # Home, Dashboard, Problems, Problem, Session
```

---

## 🚀 Getting started

**Prerequisites:** Node.js 20+, [Docker](https://www.docker.com/products/docker-desktop/) (for the code runner), and free accounts for [MongoDB Atlas](https://www.mongodb.com/atlas), [Clerk](https://clerk.com), [Stream](https://getstream.io), and [Inngest](https://www.inngest.com).

### 1. Clone and install

```bash
git clone https://github.com/harshsingla123/CodeArena.git
cd CodeArena
npm install --prefix backend
npm install --prefix frontend
```

### 2. Add environment variables

**`backend/.env`**

```env
PORT=3000
NODE_ENV=development
DB_URL=your_mongodb_connection_string
CLIENT_URL=http://localhost:15173
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
INNGEST_EVENT_KEY=your_inngest_event_key
INNGEST_SIGNING_KEY=your_inngest_signing_key
PISTON_URL=http://localhost:2000/api/v2   # optional, this is the default
```

**`frontend/.env`**

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_API_URL=http://localhost:3000/api
VITE_STREAM_API_KEY=your_stream_api_key
```

Use the same Stream API key in both files. To sync users through Inngest, connect Clerk to Inngest so it receives the `clerk/user.created` and `clerk/user.deleted` events.

### 3. Start the code runner

The public Piston API is whitelist-only since February 2026, so CodeArena runs its own Piston server in Docker:

```bash
docker compose up -d

# first time only: install the three languages
curl -X POST http://localhost:2000/api/v2/packages -H "Content-Type: application/json" -d '{"language":"node","version":"18.15.0"}'
curl -X POST http://localhost:2000/api/v2/packages -H "Content-Type: application/json" -d '{"language":"python","version":"3.10.0"}'
curl -X POST http://localhost:2000/api/v2/packages -H "Content-Type: application/json" -d '{"language":"java","version":"15.0.2"}'
```

Keep port 2000 private. Piston runs any code it receives, so only the backend should reach it.

### 4. Run the app

```bash
npm run dev --prefix backend    # API on http://localhost:3000
npm run dev --prefix frontend   # App on http://localhost:15173
```

Open **http://localhost:15173**, sign in, and create a session. To try a full interview, open the session in a second browser (or a private window) and sign in as another user.

> **Tip:** You can skip Inngest for local development. Users are created automatically on their first API request.

---

## 📡 API reference

Base URL: `http://localhost:3000/api`. Every endpoint needs a Clerk token in the `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/chat/token` | Get a Stream token for the current user |
| `POST` | `/code/execute` | Run code (`{ "language": "python", "code": "print(1)" }`) |
| `POST` | `/sessions` | Create a session (`{ "problem": "Two Sum", "difficulty": "easy" }`) |
| `GET` | `/sessions/active` | List up to 20 active sessions |
| `GET` | `/sessions/my-recent` | List up to 20 of your completed sessions |
| `GET` | `/sessions/:id` | Get one session |
| `POST` | `/sessions/:id/join` | Join a session as the participant |
| `POST` | `/sessions/:id/end` | End a session (host only) |

Errors return `{ "message": "..." }` with status `400`, `401`, `403` (not the host), `404`, `409` (session full), or `500`. A `/health` check, with no auth, is served outside `/api`.

---

## 📄 License

Released under the **ISC License**.

<div align="center">

Made by [harshsingla123](https://github.com/harshsingla123) · ⭐ Star the repo if you find it useful!

</div>
