# AutoMeet AI

Sales demo for RVstudios showing dental appointment automation.

## Run locally

```bash
npm run install:all
copy server\.env.example server\.env
copy client\.env.example client\.env
npm run dev
```

Client: http://127.0.0.1:5173  
Server: http://127.0.0.1:5000

MongoDB defaults to:

```text
mongodb://127.0.0.1:27017/automeetai
```

If MongoDB is unavailable, the API uses in-memory demo leads so the pitch demo can still run locally.

## Deployment Env Vars

Backend:

```text
MONGO_URI=your-mongodb-atlas-connection-string
GEMINI_API_KEY=replace-with-your-key
CLIENT_URL=https://your-vercel-app.vercel.app
```

Frontend:

```text
VITE_API_URL=https://your-backend-url.onrender.com/api
```

## Pages

- Landing page: `/`
- Admin dashboard: `/admin`

## API

- `POST /api/appointment`
- `GET /api/appointments`
- `PATCH /api/status/:id`
