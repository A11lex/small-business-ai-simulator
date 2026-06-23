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
NEXT_PUBLIC_API_URL=https://small-business-ai-simulator.onrender.com
```

6. Deploy the project.

After deployment, verify that the frontend can call:

```text
https://small-business-ai-simulator.onrender.com/health
```

## Backend Deployment to Render

1. Create a new Render Web Service.
2. Connect the GitHub repository.
3. Set the root directory to:

```text
Root Directory: backend
```

4. Set the runtime to Python.
5. Set the Python version. The backend includes `backend/runtime.txt` with:

```text
python-3.11.11
```

Also add this Render environment variable for clarity:

```env
PYTHON_VERSION=3.11.11
```

6. Use these commands:

```text
Build Command: pip install -r requirements.txt
Start Command: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

7. Deploy and test:

```text
https://your-backend-service.onrender.com/health
```

If Render uses a newer default Python version, such as Python 3.14, packages with native wheels such as `pydantic-core`, `numpy`, or `pandas` may fail during build. Pinning Python 3.11.11 keeps the deployment on a stable runtime supported by the backend dependencies.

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
NEXT_PUBLIC_API_URL=https://small-business-ai-simulator.onrender.com
```

Backend:

```env
PYTHON_VERSION=3.11.11
FRONTEND_ORIGIN=https://small-business-ai-simulator-5t0na9tlo-allexs-projects-c73de59e.vercel.app
DATABASE_URL=sqlite:///./bizsim.db
```

Current MVP notes:

- The frontend already reads `NEXT_PUBLIC_API_URL`.
- The backend reads `FRONTEND_ORIGIN` for production CORS while keeping localhost defaults for local development.
- SQLite is acceptable for a portfolio demo, but PostgreSQL is recommended for multi-user production.

## CORS Settings

Local development currently allows:

```text
http://localhost:3000
http://127.0.0.1:3000
```

For production, set the deployed Vercel URL in the backend `FRONTEND_ORIGIN` environment variable. Multiple origins can be comma-separated for preview deployments.

Render backend environment variable:

```env
FRONTEND_ORIGIN=https://small-business-ai-simulator-5t0na9tlo-allexs-projects-c73de59e.vercel.app
```

If Vercel generates a new preview deployment URL, add that exact URL to `FRONTEND_ORIGIN` or use a stable production/custom domain.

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
NEXT_PUBLIC_API_URL=https://small-business-ai-simulator.onrender.com
```

After changing this value in Vercel, redeploy the frontend so the public environment variable is baked into the production build.

## Advisor Endpoint

The AI Business Advisor is exposed by the backend and uses the same production API URL:

```text
POST https://small-business-ai-simulator.onrender.com/advisor
```

The frontend calls this endpoint after a successful simulation and displays the returned executive summary, risks, opportunities, and recommended actions.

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
