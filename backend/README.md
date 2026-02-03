# Simple Tasks Backend (Mongoose)

Run the backend:

```bash
cd backend
npm install
# copy .env.example to .env and set MONGO_URI
npm run dev # uses nodemon
```

Environment:
- `MONGO_URI` — MongoDB connection string (required)
- `JWT_SECRET` — optional override for JWT secret
- `PORT` — optional port (default 5000)
