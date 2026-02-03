<!-- Copilot instructions tailored for this Express + React tasks app -->
# Copilot / AI coding agent instructions

Purpose: Quickly orient an AI assistant to this monorepo so contributions are correct, minimal, and consistent.

- Big picture
  - Two main parts: an Express + MongoDB API in `backend/` and a React (Vite) frontend in `frontend/`.
  - API routes are mounted under `/api/v1` (see `backend/app.js`). Authentication uses JWT tokens validated by `backend/middleware/auth.js`.
  - Data models: `User` and `Task` in `backend/models/` (Mongoose schemas). Tasks are always tied to a `user` ObjectId.

- Request/response conventions
  - Successful responses are typically shaped like `{ success: true, ... }`. Errors often return `{ success: false, message: '...' }` or plain `{ message: '...' }` in auth flows.
  - Controllers mostly use `next(err)` to delegate to the global error handler in `backend/app.js`.
  - Password fields are intentionally excluded before sending user objects (`.select('-password')`). Keep this pattern when returning users.

- Auth and protected routes
  - Login issues: `backend/controllers/authController.js` issues a JWT signed with `process.env.JWT_SECRET`.
  - To protect routes follow the pattern in `backend/routes/taskRoutes.js`: call `router.use(auth)` to protect a whole router, or add `auth` middleware per-route.

- Common code edits (examples)
  - Add a new protected endpoint: add a route file under `backend/routes`, attach `auth` middleware (or call `router.use(auth)`), implement logic in `backend/controllers` and use `req.userId` as the authenticated user.
  - Filter tasks: `backend/controllers/taskController.js` uses `req.query` for `status` and `q` (title search) — reuse this style for similar list endpoints.

- Developer workflows (how to run & debug)
  - Backend: `cd backend && npm install` then `npm run dev` (nodemon) — see `backend/README.md`. Requires `.env` with `MONGO_URI` (and optionally `JWT_SECRET`, `PORT`). The server entry is `backend/server.js` which connects to MongoDB then starts `app`.
  - Frontend: `cd frontend && npm install && npm run dev` (Vite). The frontend Axios baseURL is `http://localhost:5000/api/v1` in `frontend/src/api/axios.js`.
  - Quick static serve for the frontend: `python3 -m http.server 5173` from `frontend/` (useful for quick checks).

- Project-specific conventions and gotchas
  - Route mounting: routes are mounted at different prefixes in `backend/app.js` (`/api/v1/auth`, `/api/v1/tasks`, and `/api/v1` for profile). Editing route paths requires checking `app.js` to confirm final URL.
  - Error handling: keep throwing or calling `next(err)` in controllers so the single global handler formats responses consistently.
  - Token location: frontend stores the token in `localStorage` and sends it with `Authorization: Bearer <token>` (see `frontend/src/api/axios.js`).
  - When updating user email, controllers check uniqueness (`profileController.updateProfile`) — follow the same checks to avoid conflicts.

- Integration points & external dependencies
  - MongoDB via `MONGO_URI` env var. Changing DB logic will likely touch `backend/server.js` and Mongoose models in `backend/models`.
  - JWT secret: `process.env.JWT_SECRET` used in `backend/controllers/authController.js` and verified in `backend/middleware/auth.js`.

- Where to look first when debugging
  - If auth fails: check `backend/middleware/auth.js` and `frontend/src/api/axios.js` headers.
  - If DB issues occur: inspect connection/logging in `backend/server.js` and the MONGO_URI environment variable.
  - For broken routes or response formats: open the corresponding controller in `backend/controllers/` and confirm it uses `res.json({ success: true, ... })` or `next(err)`.

If anything above is unclear or you'd like additional examples (e.g., add a new API endpoint end-to-end), tell me which area and I'll expand the instructions or produce a small PR example.
