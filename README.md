# BizSim AI

BizSim AI is a bilingual full-stack business simulation dashboard for small business owners. It helps users model 12-month revenue growth, expenses, profitability, cash balance, runway, break-even timing, and common what-if scenarios from a simple set of business assumptions.

The project is built as a professional junior Full Stack + AI portfolio project. The current MVP uses deterministic business logic and leaves a clean integration path for future Ollama/Qwen3 AI advisory features.

## Live Demo

Frontend:
https://YOUR_VERCEL_URL

Backend:
https://small-business-ai-simulator.onrender.com

## Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Business Setup Form

![Business Setup Form](docs/screenshots/business-form.png)

### What-if Scenarios

![What-if Scenarios](docs/screenshots/what-if-scenarios.png)

### Charts

![Charts](docs/screenshots/charts.png)

### Dark Mode

![Dark Mode](docs/screenshots/dark-mode.png)

## Project Overview

Small business owners often make operating decisions with spreadsheets, rough estimates, or incomplete financial visibility. BizSim AI turns core monthly assumptions into a visual operating forecast so owners can quickly compare outcomes before making decisions such as increasing prices, spending more, or hiring.

## Problem Statement

Many small businesses need to answer practical questions:

- Will the business still have enough cash after 12 months?
- When does the business break even?
- How much does growth affect profit and runway?
- What happens if expenses increase or the owner hires one employee?
- Is the business financially healthy or exposed to risk?

These questions are important, but traditional financial models can be intimidating for non-finance users.

## Solution

BizSim AI provides a simple SaaS-style dashboard where users enter business assumptions once and receive:

- A 12-month financial simulation
- Dashboard KPIs
- Cash flow and profit charts
- Scenario comparisons
- A transparent business health score
- English and Thai UI support

The app focuses on clarity, speed, and explainable calculations rather than black-box financial advice.

## Key Features

- Business setup form for capital, revenue, expenses, and growth rate
- Realistic demo business presets:
  - Tattoo Shop
  - Nail Salon
  - Coffee Shop
  - Online Store
- 12-month simulation engine
- Monthly profit and annual profit calculation
- Break-even month calculation
- Cash balance after 12 months
- Runway estimate
- Cash flow chart
- Revenue vs expense chart
- Profit growth chart
- What-if scenario simulator:
  - Increase customers by 20%
  - Increase prices by 10%
  - Increase expenses by 5,000
  - Hire one employee
- Business health score from 0 to 100
- Risk level: Low, Medium, or High
- SQLite persistence for saved simulations
- Responsive dashboard layout
- Dark mode support
- Bilingual-friendly English/Thai interface

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Backend | FastAPI, Python |
| Database | SQLite, SQLAlchemy |
| Data Analysis | Pandas, NumPy |
| Validation | Pydantic |
| Testing | Pytest, Node test runner |
| Future AI | Ollama with Qwen3 |

## Architecture Overview

```mermaid
flowchart LR
  User["Small business owner"] --> Frontend["Next.js dashboard"]
  Frontend --> API["FastAPI REST API"]
  API --> Engine["Simulation engine<br/>Pandas + NumPy"]
  API --> DB["SQLite database"]
  Engine --> API
  API --> Frontend
```

Project folders:

```text
BizSim AI/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI routes and CORS
│   │   ├── simulation.py    # Forecast, scenarios, health score
│   │   ├── schemas.py       # Pydantic request/response models
│   │   ├── models.py        # SQLAlchemy model
│   │   └── database.py      # SQLite session setup
│   └── tests/
├── frontend/
│   ├── app/
│   ├── components/
│   └── lib/
│       ├── api.ts           # API integration layer
│       ├── demo-presets.ts  # Portfolio demo business data
│       ├── i18n.ts          # English/Thai messages
│       └── types.ts         # Shared frontend types
└── docs/
    ├── case-study.md
    ├── deployment.md
    ├── screenshots/
    └── spec.md
```

## Local Setup Instructions

Prerequisites:

- Node.js 20+
- npm
- Python 3.11+
- PowerShell, Terminal, or another shell

Clone the project and install each app separately:

```powershell
git clone <your-repository-url>
cd "BizSim AI"
```

Run the backend on port `8000` and the frontend on port `3000`.

## Backend Setup Instructions

From the project root:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend URLs:

- Health check: [http://localhost:8000/health](http://localhost:8000/health)
- Interactive API docs: [http://localhost:8000/docs](http://localhost:8000/docs)

SQLite database files are created locally and ignored by Git.

## Frontend Setup Instructions

Open a second terminal:

```powershell
cd frontend
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open:

[http://localhost:3000](http://localhost:3000)

Default local environment:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## API Endpoints

Base URL for local development:

```text
http://localhost:8000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks whether the FastAPI service is running |
| POST | `/api/v1/simulations` | Creates a simulation and returns forecast, scenarios, and health score |
| GET | `/api/v1/simulations` | Lists saved simulations with pagination |
| GET | `/api/v1/simulations/{simulation_id}` | Returns one saved simulation |

Example simulation request:

```json
{
  "businessName": "Morning Bean Coffee",
  "initialCapital": 250000,
  "monthlyRevenue": 180000,
  "monthlyFixedExpenses": 82000,
  "monthlyVariableExpenses": 52000,
  "monthlyGrowthRate": 2.8
}
```

## Testing Commands

Backend:

```powershell
cd backend
pytest
```

Frontend:

```powershell
cd frontend
npm test
npm run lint
npm run typecheck
```

## Build Commands

Frontend production build:

```powershell
cd frontend
npm run build
```

Frontend production start:

```powershell
npm run start
```

Backend production-style local start:

```powershell
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Deployment

### Frontend (Vercel)

Root Directory:

```text
frontend
```

Environment Variable:

```env
NEXT_PUBLIC_API_URL=https://small-business-ai-simulator.onrender.com
```

### Backend (Render)

Root Directory:

```text
backend
```

Build Command:

```text
pip install -r requirements.txt
```

Start Command:

```text
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

## Documentation

- [Case Study](docs/case-study.md)
- [Deployment Notes](docs/deployment.md)
- [Technical Spec](docs/spec.md)

## Roadmap

- Add authentication and user-owned simulation history
- Add editable scenario builder
- Add export to PDF or CSV
- Add currency and locale configuration
- Add charts for cumulative profit and runway
- Add PostgreSQL support for production deployment
- Add Ollama/Qwen3 AI-generated business recommendations
- Add AI explanation mode with clear disclaimers
- Add richer Thai translations and localized business examples

## License

This project is prepared for portfolio use. Add a license before public release.

Recommended option: MIT License.
