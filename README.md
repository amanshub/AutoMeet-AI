# AutoMeet AI

Sales demo for RVstudios showing dental appointment automation.

## Run locally

```bash
npm run install:all
copy server\.env.example server\.env
npm run dev
```

Client: http://127.0.0.1:5173  
Server: http://127.0.0.1:5000

MongoDB defaults to:

```text
mongodb://127.0.0.1:27017/automeetai
```

## Pages

- Landing page: `/`
- Admin dashboard: `/admin`

## API

- `POST /api/appointment`
- `GET /api/appointments`
- `PATCH /api/status/:id`
