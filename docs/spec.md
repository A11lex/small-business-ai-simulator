# Spec: BizSim AI MVP

## Objective

Build a single-user business simulation workspace for small-business owners. A user can save baseline business inputs, inspect a deterministic 12-month forecast, compare common what-if scenarios, and understand a transparent health score.

## Tech Stack

- Frontend: Next.js 15, TypeScript, Tailwind CSS, Recharts
- Backend: FastAPI, Pydantic, SQLAlchemy, Pandas, NumPy
- Database: SQLite
- Future boundary: an advice service may later call Ollama/Qwen3; the MVP performs no AI calls.

## Commands

- Frontend dev: `cd frontend && npm run dev`
- Frontend quality: `cd frontend && npm run lint && npm run typecheck && npm run build`
- Backend dev: `cd backend && uvicorn app.main:app --reload --port 8000`
- Backend test: `cd backend && pytest`

## Project Structure

- `frontend/`: Next.js application, UI components, types, and API client
- `backend/app/`: FastAPI routes, schemas, database models, and simulation engine
- `backend/tests/`: engine and API tests
- `docs/`: product/API specification and implementation notes

## API Contract

- `POST /api/v1/simulations`: validate, calculate, persist, and return a simulation.
- `GET /api/v1/simulations`: return recent simulations, newest first.
- `GET /api/v1/simulations/{id}`: return one saved simulation or structured 404.
- Error shape: `{ "error": { "code": string, "message": string, "details"?: unknown } }`.
- JSON fields use camelCase. Monetary outputs are rounded to two decimals.

## Code Style

```python
def calculate_simulation(inputs: SimulationInput) -> SimulationResult:
    """Return a deterministic 12-month forecast for validated inputs."""
```

Use focused components/functions, explicit types, semantic HTML, snake_case in Python, camelCase in JSON/TypeScript, and no hidden global business rules.

## Testing Strategy

- Unit tests cover growth compounding, cash flow, break-even, runway, scenarios, and score boundaries.
- API integration tests cover validation, persistence, retrieval, and stable response shapes.
- Frontend verification includes ESLint, TypeScript, production build, and browser smoke testing.

## Boundaries

- Always: validate boundary input; keep calculations deterministic; expose scoring assumptions; support keyboard and mobile layouts.
- Ask first: authentication, multi-tenancy, external deployment, paid services, or changing scenario assumptions.
- Never: commit secrets, use AI-generated financial advice as fact, or represent forecasts as guarantees.

## Assumptions

- MVP has no authentication and uses one local SQLite workspace.
- Variable expense grows at the same rate as revenue; fixed expense stays constant.
- Break-even is the first month cumulative operating profit is non-negative.
- Runway is `initial capital / average monthly loss`; it is `null` when the forecast is non-negative.
- Hiring adds 25,000 per month. Other scenarios modify baseline monthly values.
- Currency is user-neutral and rendered as formatted numbers without a forced symbol.

## Success Criteria

- Valid business inputs produce 12 monthly forecast rows and all requested summary metrics.
- Four scenarios display original, changed, and percentage difference values.
- Runs persist in SQLite and can be retrieved through the API.
- Dashboard provides summary metrics, three charts, score/risk, responsive design, and dark mode.
- All dashboard content is available in English and Thai with a persistent language selector.
- Backend tests and frontend lint/type/build checks pass.
