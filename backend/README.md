# LifeOS Backend (FastAPI + Supabase)

**Phase 2** backend API for LifeOS, cleanly separated from the Expo frontend and integrated with **Supabase Auth** and **PostgreSQL (RLS enforced)**.

## Structure

```text
backend/
├── app/
│   ├── main.py              # FastAPI app factory, CORS, routers, error handling
│   ├── config.py            # Typed env config (pydantic-settings)
│   ├── core/
│   │   ├── supabase.py      # Reusable Supabase client & user-scoped RLS client
│   │   └── auth.py          # Bearer JWT verification dependency (get_current_user)
│   ├── routes/
│   │   ├── health.py        # GET /health (public)
│   │   └── auth.py          # GET /api/v1/me (protected)
│   ├── models/              # Reserved for future domain models
│   ├── schemas/             # Reserved for future request/response schemas
│   └── services/            # Reserved for tasks, habits, goals & AI services
├── database/
│   └── schema.sql           # Supabase PostgreSQL schema with RLS
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## Setup (Windows PowerShell)

1. Navigate to the `backend` directory:
   ```powershell
   cd E:\backupwindow\OneDrive\Documents\LifeOS\LifeOS\backend
   ```

2. Activate the Python virtual environment (or create one if missing):
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```

4. Create your local `.env` file:
   ```powershell
   Copy-Item .env.example .env
   ```

5. Add your Supabase values in `backend/.env`:
   ```env
   SUPABASE_URL=https://<your-project-ref>.supabase.co
   SUPABASE_KEY=<your-publishable-or-anon-key>
   ```
   > **Security:** Only use your Supabase **publishable / anon** key. Never put the `service_role` key or database password in `.env` or frontend code.

6. Start the development server:
   ```powershell
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## Endpoints

- **`GET /health`** — Public service health check.
- **`GET /api/v1/me`** — Protected endpoint. Requires header:
  ```http
  Authorization: Bearer <supabase_access_token>
  ```
  Verifies the token with Supabase Auth and fetches the caller's row from `public.profiles` using the caller's access token so PostgreSQL RLS policies remain active.
- **Swagger UI**: `http://127.0.0.1:8000/docs`
- **ReDoc**: `http://127.0.0.1:8000/redoc`

## Testing `/api/v1/me`

- Without a token → returns `401 Unauthorized`.
- With a valid Supabase Auth user access token → returns `{ "id", "email", "role", "profile" }`.
- With an invalid/expired token → returns `401 Unauthorized`.
- If `SUPABASE_URL` or `SUPABASE_KEY` is missing → returns `503 Service Unavailable`.

## Notes for Expo Development

- CORS origins are configured via `CORS_ORIGINS` in `backend/.env`.
- On a physical device using Expo Go, use your computer's local LAN IP instead of `localhost`.
- Never commit `.env` files, API keys, or secrets.
