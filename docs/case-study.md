# BizSim AI Portfolio Case Study

## Project Background

BizSim AI was created as a full-stack portfolio project that demonstrates practical product thinking, API design, financial simulation logic, frontend dashboard engineering, data analysis, and a future-ready AI integration path.

The MVP focuses on deterministic business simulation instead of generative AI output. This keeps the first release reliable and explainable while leaving room for a future Ollama/Qwen3 advisory layer.

## Target Users

Primary users:

- Small business owners
- First-time founders
- Freelancers planning to grow into a small team
- Students or junior entrepreneurs learning business finance

Example business types:

- Tattoo shops
- Nail salons
- Coffee shops
- Online stores
- Local service businesses

## Business Problem

Small business owners often understand their business at a high level but may not have a structured way to forecast:

- Monthly profit
- Cash runway
- Break-even timing
- Impact of growth
- Risk from new expenses or hiring

Spreadsheet models are flexible but can be hard to build, maintain, and explain. BizSim AI turns those calculations into a guided dashboard.

## Technical Approach

The project uses a split frontend/backend architecture:

- Next.js handles the SaaS-style dashboard, forms, charts, dark mode, and bilingual UI.
- FastAPI exposes a typed REST API for simulation requests and saved results.
- Pydantic validates all numeric business inputs.
- Pandas and NumPy calculate the 12-month forecast.
- SQLite stores simulations locally for MVP persistence.
- Recharts visualizes cash flow, revenue vs expenses, and profit growth.

This structure keeps the simulation engine independent from the UI and makes the API usable by future clients or AI services.

## Features Implemented

- Business setup form
- Demo business presets
- 12-month forecast
- Monthly and annual profit
- Break-even month
- Cash balance after 12 months
- Runway estimate
- Scenario comparisons
- Business health score
- Risk classification
- Dashboard metric cards
- Recharts-based analytics charts
- Dark mode
- English/Thai interface support
- SQLite persistence
- API documentation through FastAPI Swagger UI

## What-if Simulation Logic

The scenario engine compares the original simulation against modified input assumptions.

Implemented scenarios:

1. Increase customers by 20%
   - Monthly revenue increases by 20%.
   - Variable expenses also increase by 20%.

2. Increase prices by 10%
   - Monthly revenue increases by 10%.
   - Expenses remain unchanged.

3. Increase expenses by 5,000
   - Monthly fixed expenses increase by 5,000.

4. Hire one employee
   - Monthly fixed expenses increase by 25,000.

Each scenario returns:

- Original summary
- New summary
- Percentage difference in annual profit

This makes tradeoffs visible without requiring users to edit every field manually.

## Business Health Score Logic

The business health score ranges from 0 to 100 and combines four operating dimensions:

- Profitability: based on average profit margin
- Cash flow: based on ending cash relative to initial capital
- Growth: based on monthly growth rate
- Resilience: based on runway when the business is burning cash

Risk level is derived from the total score:

- Low risk: 70–100
- Medium risk: 40–69
- High risk: 0–39

The scoring model is intentionally transparent. It is not financial advice; it is a planning signal that helps users identify areas to review.

## Challenges

Key implementation challenges:

- Keeping financial calculations deterministic and explainable
- Designing a simple API contract that works for frontend charts and future AI features
- Handling bilingual UI without making business logic language-dependent
- Making the dashboard useful before any simulation result exists
- Keeping scenario comparisons clear enough for non-finance users
- Balancing portfolio polish with MVP scope discipline

## Future Improvements

Potential next steps:

- Add authentication and per-user saved simulations
- Replace SQLite with PostgreSQL for production
- Add custom scenario builder
- Add downloadable reports
- Add PDF export for portfolio-ready business reports
- Add localized currency options
- Add AI explanations using Ollama/Qwen3
- Add AI-generated recommendations with strict disclaimers
- Add richer onboarding for users unfamiliar with business finance
- Add deployment CI/CD and preview environments
