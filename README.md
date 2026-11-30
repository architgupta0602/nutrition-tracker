# AI Nutrition Tracker

A mobile-first nutrition tracker being built in small teaching milestones.
Requirements: [project brief](docs/PROJECT_BRIEF.md).

## Current milestone: local API and portion calculations

Python 3.12 is present in the existing `.venv`. From the repository root in
Windows PowerShell:

```powershell
# For a fresh checkout, create the environment first:
# py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r .\backend\requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000 --reload
```

Keep that terminal running. In a second PowerShell terminal:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/health
```

Expected JSON: `{"status":"ok","service":"nutrition-tracker-api"}`.
Open <http://127.0.0.1:8000/docs> to try the endpoint interactively.
Stop the server with Ctrl+C. The server is bound to this computer only;
an iPhone cannot access it using its own localhost address.

## Working and planned functionality

- Implemented: local FastAPI health endpoint, validated stateless portion
  calculation endpoint, and generated OpenAPI documentation.
- Existing prototype: Gemini image script, not verified in this milestone.
  Its hardcoded project differs from the authorized `archit-sandbox` project;
  reconcile configuration before running it. The older Gemini setup guide
  predates the currently installed Python environment.
- Planned: demo dashboard, meal APIs, nutrition totals and unit conversions,
  persistence, authentication, validated AI integration, and cloud deployment.

The health endpoint checks only whether the API process can respond. It does
not verify Gemini, a database, authentication, or production readiness.

See [the first API lesson](docs/LESSON_01_API.md),
[the calculation lesson and PowerShell example](docs/LESSON_02_CALCULATIONS.md), and
[development progress](docs/PROGRESS.md).
