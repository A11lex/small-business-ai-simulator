# BizSim AI Architecture

BizSim AI uses a simple full-stack architecture designed for clarity, portfolio review, and future AI expansion.

## System Overview

```mermaid
flowchart LR
  User["User"] --> Vercel["Vercel-hosted Next.js frontend"]
  Vercel --> Render["Render-hosted FastAPI backend"]
  Render --> Simulation["Simulation engine"]
  Render --> Advisor["Rule-based advisor service"]
  Render --> SQLite["SQLite database"]
```

## Next.js Frontend

The frontend is a Next.js 15 application written in TypeScript. It provides:

- Business input form
- Demo business presets
- Dashboard metric cards
- Recharts visualizations
- Scenario comparison panel
- Business Health Score card
- AI Business Advisor card
- English/Thai language support
- Dark mode

The frontend reads the backend base URL from:

```env
NEXT_PUBLIC_API_URL
```

## FastAPI Backend

The backend exposes REST endpoints for simulations, saved simulation history, health checks, and advisor output.

```mermaid
flowchart TD
  Request["HTTP request"] --> Route["FastAPI route"]
  Route --> Validation["Pydantic validation"]
  Validation --> Service["Simulation or advisor service"]
  Service --> Response["Typed JSON response"]
```

## Simulation Engine

The simulation engine lives in `backend/app/simulation.py`.

It uses Pandas and NumPy to calculate:

- Monthly revenue growth
- Fixed and variable expenses
- Monthly profit
- Cash balance
- Annual profit
- Break-even month
- Runway
- Business Health Score
- What-if scenario comparisons

## AI Business Advisor

The advisor service lives in `backend/app/services/business_advisor.py`.

The current version is rule-based. This keeps recommendations explainable and avoids requiring an OpenAI/Ollama dependency for the deployed MVP.

```mermaid
flowchart LR
  SimulationResult["Simulation result"] --> Rules["Advisor rules"]
  Rules --> Risks["Key risks"]
  Rules --> Opportunities["Growth opportunities"]
  Rules --> Actions["Recommended actions"]
```

Future Ollama/Qwen3 integration can reuse the same `/advisor` API response contract.

## Database Layer

SQLite stores simulation records for MVP persistence.

```mermaid
erDiagram
  simulations {
    int id
    string business_name
    json input_data
    json result_data
    datetime created_at
  }
```

The database layer uses SQLAlchemy in `backend/app/database.py` and `backend/app/models.py`.

## Deployment Architecture

```mermaid
flowchart LR
  Browser["Browser"] --> Vercel["Vercel frontend"]
  Vercel -->|NEXT_PUBLIC_API_URL| Render["Render backend"]
  Render -->|FRONTEND_ORIGIN CORS allowlist| Vercel
  Render --> SQLite["SQLite runtime database"]
```

Production configuration:

- Frontend: Vercel, root directory `frontend`
- Backend: Render, root directory `backend`
- Backend runtime: Python 3.11.11
- Frontend API URL: `NEXT_PUBLIC_API_URL`
- Backend CORS allowlist: `FRONTEND_ORIGIN`
