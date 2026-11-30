# Development progress

## November 30, 2026: first local API teaching milestone

- Reviewed the project brief and existing Gemini prototype.
- Confirmed Python 3.12 and the required backend packages are installed in
  the existing virtual environment. Earlier setup notes about missing
  Python are historical.
- Added a local FastAPI application with a typed `GET /health` response.
- Added direct dependency pins, PowerShell run instructions, and a first
  API lesson.
- Validation passed against a live Uvicorn server on loopback port 8765:
  `/health` returned HTTP 200 with the expected JSON; `/openapi.json`
  included the health GET route; `/docs` returned HTTP 200. The check
  server was stopped afterward. `git diff --check` passed.

Phase 1 remains in progress. Next: the demonstration dashboard and its
backend connection. Meal persistence, authorization, and AI integration
remain later milestones. No cloud requests or deployments were made.

## November 30, 2026: portion calculation teaching milestone

- User requested the deterministic tool after discussing photo-based AI
  estimates. Added `POST /nutrition/calculate` with separate model, API, and
  service modules; future agent tools can call the service directly.
- Scales nutrients and supplied calorie bounds from a reference serving.
  Unknown nutrients remain null. Rejects invalid, negative, nonfinite, and
  overflowing values, unknown fields, and inconsistent calorie ranges.
- Six automated tests passed, covering HTTP validation, arithmetic,
  preservation of reference values, repeatability, and missing values.
- Live Uvicorn/PowerShell check passed: 400 calories and 30 g protein at
  multiplier 0.5 returned 200 calories and 15 g protein, with bounds scaled
  from 320–480 to 160–240. Confirmed the POST route in OpenAPI; stopped
  the check server afterward. `git diff --check` passed.
- Added a development dependency manifest, API contract, PowerShell example,
  and second lesson. The installed TestClient's httpx adapter emits a
  deprecation warning; migration remains pending.
- No AI research, unit conversion, record access, authentication, or saving
  was added. Phase 1 remains incomplete; the dashboard is still next.
