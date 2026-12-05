# CodeArena

CodeArena is a full-stack platform for practicing technical interviews and pair-programming sessions. Create a session around a coding problem, invite a participant, discuss it over video and chat, and run solutions directly in the browser.

![CodeArena landing page](frontend/public/hero.png)

## Highlights

- Clerk-powered sign-in and protected API routes
- Create, join, and end one-to-one interview sessions
- Stream-powered video calls and in-session chat
- Monaco code editor with JavaScript, Python, and Java support
- Browser-based code execution through the Piston API
- Curated practice problems with starter code, examples, constraints, and output checks
- Active-session dashboard and recent-session history
- Clerk user lifecycle sync to MongoDB through Inngest

## How a session works

1. A signed-in user opens the dashboard and creates a session by choosing a problem and difficulty.
2. The backend stores the session in MongoDB and creates a matching Stream video call and chat channel.
3. The session appears in the **Active sessions** list, where one other user can join it.
4. Both participants share a video call and chat while they write and run code in the editor.
5. The host ends the session. The Stream call and chat channel are deleted, and the session is marked completed and added to each user's recent-session history.

```mermaid
flowchart TD
    A([User signs in with Clerk]) --> B[Dashboard]
    B --> C{Create or join?}
    C -->|Create| D[Pick problem and difficulty]
    D --> E[Session saved in MongoDB<br/>status: active]
    E --> F[Stream video call and<br/>chat channel created]
    F --> G[Session listed under Active sessions]
    C -->|Join| H{Session joinable?}
    G --> H
    H -->|Completed, full, or own session| X[Error shown]
    H -->|Yes| I[Participant added to session<br/>and chat channel]
    I --> J[Live session: video, chat,<br/>shared problem, code editor]
    J --> K[Run code via Piston API]
    K --> J
    J --> L{Host ends session?}
    L -->|Yes| M[Stream call and channel deleted<br/>status: completed]
    M --> N([Shown in Recent sessions])
```

## Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (React + Vite)"]
        UI[Pages and components]
        Editor[Monaco editor]
    end

    subgraph Server["Backend (Express)"]
        API[REST API<br/>/api/sessions, /api/chat]
        Auth[Clerk middleware]
        IngestEP[/api/inngest/]
    end

    Clerk[(Clerk)]
    Stream[(Stream<br/>Video + Chat)]
    Mongo[(MongoDB)]
    Piston[(Piston API)]
    Inngest[(Inngest)]

    UI -- sign in --> Clerk
    UI -- bearer token --> Auth --> API
    API --> Mongo
    API -- create call/channel, tokens --> Stream
    UI -- video and chat --> Stream
    Editor -- execute code --> Piston
    Clerk -- user.created / user.deleted --> Inngest
    Inngest --> IngestEP
    IngestEP --> Mongo
    IngestEP --> Stream
```

### Create and join sequence

```mermaid
sequenceDiagram
    actor Host
    actor Guest
    participant FE as Frontend
    participant BE as Backend
    participant DB as MongoDB
    participant ST as Stream

    Host->>FE: Create session
    FE->>BE: POST /api/sessions
    BE->>DB: Create session (active)
    BE->>ST: Create video call + chat channel
    BE-->>FE: Session
    Guest->>FE: Join from Active sessions
    FE->>BE: POST /api/sessions/:id/join
    BE->>DB: Set participant
    BE->>ST: Add guest to chat channel
    BE-->>FE: Session
    Host->>FE: End session
    FE->>BE: POST /api/sessions/:id/end
    BE->>ST: Delete call + channel
    BE->>DB: Mark completed
```

## App pages

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/dashboard` | Stats, active sessions, recent sessions, and session creation |
| `/problems` | Practice problem list (signed-in users only) |
| `/problem/:id` | Solo practice with problem statement, editor, and output panel |
| `/session/:id` | Live interview session with video, chat, and editor |

## Practice problems

Problems are defined in [frontend/src/data/problems.js](frontend/src/data/problems.js):

- Two Sum
- Reverse String
- Valid Palindrome
- Maximum Subarray
- Container With Most Water

Each problem includes a description, examples, constraints, starter code for every supported language, and the expected output used to check a run. To add a problem, add an entry to that file following the existing shape.

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, DaisyUI, React Query |
| Backend | Node.js, Express, Mongoose |
| Authentication | Clerk |
| Realtime video and chat | Stream Video and Stream Chat |
| Background events | Inngest |
| Database | MongoDB |
| Code execution | Piston API |

## Project structure

```text
.
├── backend/
│   └── src/
│       ├── controller/   # Session and chat request handlers
│       ├── lib/          # Env config, DB connection, Stream and Inngest clients
│       ├── middleware/   # Clerk-based route protection
│       ├── models/       # Mongoose User and Session models
│       ├── routes/       # Express routers
│       └── server.js     # App entry point
├── frontend/
│   └── src/
│       ├── api/          # Session API calls
│       ├── components/   # Editor, video call, dashboard widgets, modals
│       ├── data/         # Practice problem definitions
│       ├── hooks/        # React Query and Stream client hooks
│       ├── lib/          # Axios instance, Piston and Stream helpers
│       └── pages/        # Route-level pages
└── package.json          # Production build and start scripts
```

## Prerequisites

- Node.js 20 or newer
- A MongoDB database
- Clerk application keys
- Stream API key and secret
- Inngest event and signing keys (for user-sync webhooks)

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/harshsingla123/CodeArena.git
   cd CodeArena
   npm install --prefix backend
   npm install --prefix frontend
   ```

2. Create `backend/.env`:

   ```env
   PORT=3000
   NODE_ENV=development
   DB_URL=your_mongodb_connection_string
   CLIENT_URL=http://localhost:5173

   CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   STREAM_API_KEY=your_stream_api_key
   STREAM_API_SECRET=your_stream_api_secret

   INNGEST_EVENT_KEY=your_inngest_event_key
   INNGEST_SIGNING_KEY=your_inngest_signing_key
   ```

3. Create `frontend/.env`:

   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   VITE_API_URL=http://localhost:3000/api
   VITE_STREAM_API_KEY=your_stream_api_key
   ```

4. Start the API in one terminal:

   ```bash
   npm run dev --prefix backend
   ```

5. Start the frontend in another terminal:

   ```bash
   npm run dev --prefix frontend
   ```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Scripts

| Location | Command | Description |
| --- | --- | --- |
| root | `npm run build` | Install dependencies and build the frontend |
| root | `npm start` | Start the backend (serves the frontend in production) |
| `backend/` | `npm run dev` | Start the API with nodemon |
| `frontend/` | `npm run dev` | Start the Vite dev server |
| `frontend/` | `npm run lint` | Run ESLint |
| `frontend/` | `npm run preview` | Preview the production build |

## User event sync

Connect Clerk's `user.created` and `user.deleted` events to the Inngest functions for this project. The backend exposes its Inngest serve endpoint at `/api/inngest`.

| Inngest event | Effect |
| --- | --- |
| `clerk/user.created` | Creates the MongoDB user and upserts the Stream user |
| `clerk/user.deleted` | Deletes the MongoDB user and the Stream user |

To test locally, run the Inngest dev server against the running backend:

```bash
npx inngest-cli@latest dev -u http://localhost:3000/api/inngest
```

> Users who signed up before the webhook was connected have no MongoDB record. Re-send `clerk/user.created` for them from the Inngest dashboard; otherwise they get errors when creating or joining sessions.

## API overview

All session and chat endpoints require a valid Clerk bearer token.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/health` | API health check |
| `GET` | `/api/chat/token` | Create a Stream chat token for the signed-in user |
| `POST` | `/api/sessions` | Create an interview session |
| `GET` | `/api/sessions/active` | List active sessions |
| `GET` | `/api/sessions/my-recent` | List the current user's completed sessions |
| `GET` | `/api/sessions/:id` | Retrieve a session |
| `POST` | `/api/sessions/:id/join` | Join an available session |
| `POST` | `/api/sessions/:id/end` | End a session as its host |

`/api/session` is also mounted as an alias of `/api/sessions`.

## Production build

From the repository root:

```bash
npm run build
npm start
```

The build creates the frontend bundle, and the Express server serves it when `NODE_ENV=production`.

## Troubleshooting

- **CORS errors in the browser:** `CLIENT_URL` in `backend/.env` must exactly match the frontend origin, including the port.
- **401 responses from the API:** the frontend and backend must use keys from the same Clerk application.
- **Video or chat won't connect:** `VITE_STREAM_API_KEY` must match the backend's `STREAM_API_KEY`, and the user must exist in Stream (see [User event sync](#user-event-sync)).
- **Code runs fail:** execution calls the public Piston API at `https://emkc.org/api/v2/piston` (see [frontend/src/lib/piston.js](frontend/src/lib/piston.js)). If that endpoint is unavailable or requires authorization, point `PISTON_API` at a self-hosted Piston instance.

## Security note

Never commit `.env` files or service credentials. If a key is ever exposed, rotate it immediately in the relevant provider dashboard.

## License

This project is licensed under the ISC License.
