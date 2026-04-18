# The Envoy Global

Module slug: `envoy-global`
Brand color: `#0a1f44`

## Local dev

```bash
cp .env.example .env
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:8000/health

## Tests

```bash
cd backend && pytest
cd frontend && npm run test:e2e
```

## Deploy

Frontend → Vercel (point at `frontend/`)
Backend  → Railway (point at `backend/` + add Postgres + Redis services)
