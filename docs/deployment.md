# BizSim AI Deployment Notes

This document explains a practical portfolio deployment path for BizSim AI.

Recommended split:

- Frontend: Vercel
- Backend: Render or Railway
- Database: SQLite for demo deployments, PostgreSQL for production-grade deployments

## Frontend Deployment to Vercel

1. Push the repository to GitHub.
2. Create a new Vercel project.
3. Set the project root to:

```text
frontend
```

4. Use the default Next.js build settings:

```text
Install Command: npm install
Build Command: npm run build
Output: .next
```

5. Add the production API URL environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-backend-service.onrender.com
```

6. Deploy the project.

After deployment, verify that the frontend can call:

```text
https://your-backend-service.onrender.com/health
```

## Backend Deployment to Render

1. Create a new Render Web Service.
2. Connect the GitHub repository.
3. Set the service root directory to:

```text
backend
```

4. Set the runtime to Python.
5. Use:

```text
Build Command: pip install -r requirements.txt
Start Command: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

6. Add environment variables as needed.
7. Deploy and test:

```text
https://your-backend-service.onrender.com/health
```

## Backend Deployment to Railway

1. Create a new Railway project.
2. Connect the GitHub repository.
3. Set the service root directory to:

```text
backend
```

4. Use a Python service.
5. Configure the start command:

```text
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

6. Add required environment variables.
7. Deploy and confirm the `/health` endpoint is reachable.

## Environment Variables

Frontend:

```env
NEXT_PUBLIC_API_URL=https://your-backend-service.example.com
```

Backend:

```env
FRONTEND_ORIGIN=https://your-vercel-project.vercel.app
DATABASE_URL=sqlite:///./bizsim.db
```

Current MVP notes:

- The frontend already reads `NEXT_PUBLIC_API_URL`.
- The backend currently uses a local SQLite database and static local CORS origins.
- Before production release, update the backend CORS configuration to read allowed origins from environment variables.

## CORS Settings

Local development currently allows:

```text
http://localhost:3000
http://127.0.0.1:3000
```

For production, add the deployed Vercel URL to FastAPI CORS settings.

Recommended future backend pattern:

```python
import os

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
```

## Production API URL Configuration

The frontend API base URL is configured through:

```env
NEXT_PUBLIC_API_URL
```

Examples:

Local:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Production:

```env
NEXT_PUBLIC_API_URL=https://bizsim-ai-api.onrender.com
```

After changing this value in Vercel, redeploy the frontend so the public environment variable is baked into the production build.

## Production Readiness Checklist

- Add MIT or preferred open-source license
- Configure production CORS origin
- Use PostgreSQL instead of SQLite for multi-user production
- Add database migrations
- Add API rate limiting
- Add structured logging
- Add deployment health checks
- Add monitoring for failed API requests
- Add financial disclaimer in public-facing pages
