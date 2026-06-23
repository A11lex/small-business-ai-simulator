# BizSim AI Decisions

## Decision Log

Date: 2026-06-23
Decision: Use Next.js 15 with TypeScript and Tailwind CSS for the frontend.
Reason: The project needs a recruiter-friendly, modern full-stack portfolio frontend with strong TypeScript support and responsive UI development.
Impact: Frontend work should follow component-based patterns, typed API contracts, and Tailwind utility styling.

Date: 2026-06-23
Decision: Use FastAPI with Pydantic for the backend API.
Reason: FastAPI provides typed request/response models, OpenAPI docs, and a clean Python path for data analysis and future AI integration.
Impact: Backend endpoints should validate inputs at the API boundary and keep response shapes stable.

Date: 2026-06-23
Decision: Use a rule-based AI Business Advisor before integrating Ollama/Qwen3.
Reason: The portfolio MVP needs reliable, explainable recommendations without requiring external AI runtime dependencies.
Impact: The `/advisor` API contract can remain stable while the internal implementation later changes to an LLM-backed advisor.

Date: 2026-06-23
Decision: Add project-level AI guardrails and memory files.
Reason: Future AI sessions need durable context and explicit constraints to avoid guessing, over-editing, or claiming success without verification.
Impact: Future sessions must read `CLAUDE.md`, `SPEC.md`, `MEMORY.md`, `TASKS.md`, and `DECISIONS.md` before meaningful work.

Date: 2026-06-23
Decision: Improve dashboard usability through in-page navigation, stronger first-run guidance, selected preset feedback, and larger touch targets.
Reason: Small business users need a clearer path from assumptions to simulation results without learning the whole dashboard structure first.
Impact: Frontend UI components can change for usability, but backend simulation logic and API behavior must remain unchanged.
