# CodeArena

A full-stack platform for practicing technical interviews. Create a session around a coding problem, invite a partner, talk over video and chat, and run code in the browser.

## Features

- One-to-one interview sessions with video calls and chat (Stream)
- Monaco code editor with JavaScript, Python, and Java, run through the Piston API
- Practice problems with starter code, examples, and output checks
- Dashboard with active sessions and session history
- Clerk authentication, with users synced to MongoDB through Inngest

## Tech stack

**Frontend:** React, Vite, Tailwind CSS, DaisyUI, React Query  
**Backend:** Node.js, Express, MongoDB (Mongoose)  
**Services:** Clerk, Stream, Inngest, Piston

## How it works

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

## Architecture

```mermaid
flowchart LR
    FE[React frontend] -- API calls --> BE[Express backend]
    FE -- sign in --> Clerk[(Clerk)]
    FE -- video and chat --> Stream[(Stream)]
    FE -- run code --> Piston[(Piston)]
    BE --> Mongo[(MongoDB)]
    BE --> Stream
    Clerk -- user events --> Inngest[(Inngest)] --> BE
```

## Getting started

**Prerequisites:** Node.js 20+, and accounts for MongoDB, Clerk, Stream, and Inngest.

1. Install dependencies:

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

4. Run the backend and frontend in separate terminals:

   ```bash
   npm run dev --prefix backend
   npm run dev --prefix frontend
   ```

Then open `http://localhost:5173`.

New users are saved to MongoDB and Stream when Clerk sends the `user.created` event to Inngest, which calls the backend at `/api/inngest`.

## API

All endpoints except `/health` require a Clerk bearer token.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/chat/token` | Get a Stream token |
| `POST` | `/api/sessions` | Create a session |
| `GET` | `/api/sessions/active` | List active sessions |
| `GET` | `/api/sessions/my-recent` | List your completed sessions |
| `GET` | `/api/sessions/:id` | Get a session |
| `POST` | `/api/sessions/:id/join` | Join a session |
| `POST` | `/api/sessions/:id/end` | End a session (host only) |

## Production

```bash
npm run build
npm start
```

With `NODE_ENV=production`, the Express server also serves the built frontend.

## License

ISC
