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
├── backend/       # Express API, MongoDB models, Stream and Inngest integrations
├── frontend/      # React/Vite client application
└── package.json   # Production build and start scripts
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

## User event sync

Connect Clerk's `user.created` and `user.deleted` events to the Inngest functions for this project. The backend exposes its Inngest serve endpoint at `/api/inngest`; use the Inngest dashboard or CLI to sync and test the functions. These events create or remove the matching MongoDB and Stream user records.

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

## Production build

From the repository root:

```bash
npm run build
npm start
```

The build creates the frontend bundle and the Express server serves it when `NODE_ENV=production`.

## Security note

Never commit `.env` files or service credentials. If a key is ever exposed, rotate it immediately in the relevant provider dashboard.

## License

This project is licensed under the ISC License.
