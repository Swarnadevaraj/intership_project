# Internship Project - Tasks App

Simple Tasks (Express + MongoDB backend, React + Vite frontend).

## Overview
- Backend: Express API with JWT auth, MongoDB (Mongoose). Routes mounted under `/api/v1`.
- Frontend: Vite + React pages for Login, Register, Dashboard, Tasks, Profile. Axios configured to call backend via `VITE_API_URL`.

## Run (development)
From project root:

```bash
# install deps once
npm install

# start backend
npm run dev --prefix backend

# start frontend
npm run dev --prefix frontend
```

Or run both concurrently from project root:

```bash
npm run dev
```

## Environment
- Backend optionally uses `.env` with `MONGO_URI`, `PORT`, and `JWT_SECRET`.
- Frontend uses `frontend/.env` with `VITE_API_URL` (defaults to `http://localhost:5000/api/v1`).

## Notes
- Backend default MongoDB URI: `mongodb://127.0.0.1:27017/tasksdb`.
- If you don't have MongoDB running locally, set `FALLBACK_TO_MEMORY=true` in backend `.env` to use an in-memory DB.

## Creating a GitHub remote and pushing
1. Create a new empty repository on GitHub (via the website or `gh repo create`).
2. Add remote and push:

```bash
# replace <REMOTE_URL> with your GitHub repo URL
git remote add origin <REMOTE_URL>
git branch -M main
git push -u origin main
```

If you want me to create the GitHub repo and push it for you, provide a GitHub remote URL or grant `gh` access in the terminal and I'll push.
