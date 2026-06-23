# BizSim AI

BizSim AI is a bilingual full-stack business analytics platform that helps small business owners simulate 12-month revenue growth, profitability, cash flow, runway, business risk, and rule-based AI business recommendations.

It is designed as a portfolio-quality Junior Full Stack Developer / AI Engineer project using a production-style frontend, backend API, financial simulation engine, deployment workflow, and clear technical documentation.

## Live Demo

Frontend: [https://small-business-ai-simulator-5t0na9tlo-allexs-projects-c73de59e.vercel.app](https://small-business-ai-simulator-5t0na9tlo-allexs-projects-c73de59e.vercel.app)

Backend: [https://small-business-ai-simulator.onrender.com](https://small-business-ai-simulator.onrender.com)

Health Check: [https://small-business-ai-simulator.onrender.com/health](https://small-business-ai-simulator.onrender.com/health)

## Screenshots

Screenshots are stored in `docs/screenshots/`.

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

Additional portfolio screenshots to capture:

- Simulation Results
- Business Health Score
- AI Business Advisor

See [Screenshot Guide](docs/screenshots/README.md).

## Project Overview

Small business owners often need quick answers to financial planning questions:

- Will the business remain cash positive?
- When will the business break even?
- How much runway does the business have?
- What happens if revenue grows or expenses increase?
- Which risks should the owner address first?

BizSim AI converts simple business assumptions into a visual operating forecast, scenario comparison dashboard, health score, and advisor recommendations.

## Features

- Business setup form for capital, revenue, expenses, and monthly growth
- Demo presets for Tattoo Shop, Nail Salon, Coffee Shop, and Online Store
- 12-month simulation engine
- Monthly profit, annual profit, cash balance, runway, and break-even calculations
- Dashboard summary cards
- Cash flow, revenue vs expense, and profit growth charts
- What-if scenario simulator
- Business Health Score from 0-100
- Risk level classification: Low, Medium, High
- Rule-based AI Business Advisor
- SQLite persistence for saved simulations
- Responsive SaaS dashboard UI
- Dark mode
- English and Thai interface support

## AI Business Advisor

The first advisor version is rule-based and does not require an external AI API. It analyzes simulation results and returns:

- Executive Summary
- Key Risks
- Growth Opportunities
- Recommended Actions

This keeps the MVP reliable and explainable while leaving a clean path for future Ollama/Qwen3 integration.

Example rule:

```text
Risk: Runway is below 6 months.
Recommendation: Delay hiring and increase cash reserves until runway is above 6 months.
```

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Backend | FastAPI, Python 3.11 |
| Database | SQLite, SQLAlchemy |
| Data Analysis | Pandas, NumPy |
| Validation | Pydantic |
| Testing | Pytest, Node test runner, ESLint |
| Deployment | Vercel, Render |
| Future AI | Ollama with Qwen3 |

## Architecture Diagram

```mermaid
flowchart LR
  User["Small Business Owner"] --> UI["Next.js Dashboard"]
  UI --> API["FastAPI API"]
  API --> Engine["Simulation Engine<br/>Pandas + NumPy"]
  API --> Advisor["Rule-based AI Business Advisor"]
  API --> DB["SQLite Database"]
  Engine --> API
  Advisor --> API
  API --> UI
```

Detailed architecture: [docs/architecture.md](docs/architecture.md)

## Business Use Cases

- A coffee shop owner evaluates whether hiring is safe next quarter.
- A nail salon compares the impact of price increases against customer growth.
- A tattoo studio estimates runway before buying new equipment.
- An online store tests whether higher ad spend creates enough profit upside.
- A founder creates portfolio-ready financial planning demos for small business clients.

## Local Development Setup

Prerequisites:

- Node.js 20+
- npm
- Python 3.11+
- PowerShell, Terminal, or another shell

Clone and enter the project:

```powershell
git clone <your-repository-url>
cd "BizSim AI"
```

### Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Backend URLs:

- [http://localhost:8000/health](http://localhost:8000/health)
- [http://localhost:8000/docs](http://localhost:8000/docs)

### Frontend

Open a second terminal:

```powershell
cd frontend
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Local environment:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks whether the FastAPI service is running |
| POST | `/api/v1/simulations` | Creates a simulation and returns forecast, scenarios, and health score |
| GET | `/api/v1/simulations` | Lists saved simulations with pagination |
| GET | `/api/v1/simulations/{simulation_id}` | Returns one saved simulation |
| POST | `/advisor` | Returns rule-based business advisor recommendations |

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

## Testing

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

## Build

```powershell
cd frontend
npm run build
```

Production-style backend:

```powershell
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Deployment Guide

### Frontend: Vercel

Root Directory:

```text
frontend
```

Environment Variable:

```env
NEXT_PUBLIC_API_URL=https://small-business-ai-simulator.onrender.com
```

### Backend: Render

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

Environment Variables:

```env
PYTHON_VERSION=3.11.11
FRONTEND_ORIGIN=https://small-business-ai-simulator-5t0na9tlo-allexs-projects-c73de59e.vercel.app
```

More details: [docs/deployment.md](docs/deployment.md)

## Documentation

- [Architecture](docs/architecture.md)
- [Case Study](docs/case-study.md)
- [Deployment Notes](docs/deployment.md)
- [Resume Bullets](docs/resume-bullets.md)
- [Technical Spec](docs/spec.md)

## Future Roadmap

- Add persistent user accounts and private simulation history
- Add editable custom what-if scenarios
- Add PDF/CSV export for business reports
- Add currency and locale configuration
- Add PostgreSQL support for production persistence
- Add historical trend comparison between saved simulations
- Add Ollama/Qwen3 advisor generation using the existing advisor API contract
- Add stronger Thai localization for advisor output
- Add Playwright end-to-end tests for the deployed user flow

## License

This project is prepared for portfolio use. Add a license before public release.

Recommended option: MIT License.
