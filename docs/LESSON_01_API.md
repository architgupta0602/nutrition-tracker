# Lesson 1: a request becomes a Python function call

## What we built

`GET /health` is a small, public endpoint with no personal data. It gives us a
way to verify the backend independently before connecting a frontend.

```text
PowerShell or browser -> HTTP GET /health -> Uvicorn -> FastAPI
                                                        |
                                                   health()
                                                        |
Client <- HTTP 200 with JSON <- validated HealthResponse
```

Uvicorn listens for network requests and runs the Python web application.
FastAPI matches the HTTP method and URL path to a Python function.
Pydantic describes and validates the response structure.

## Read the code

Open `backend/app/main.py`:

- `app = FastAPI(...)` creates the application object.
- `HealthResponse` defines the response contract. `Literal["ok"]` restricts
  the status field to that exact value.
- `@app.get("/health", ...)` registers the function below it for GET requests
  to `/health`. This line is a Python decorator.
- `response_model=HealthResponse` gives FastAPI the output schema used for
  validation and API documentation.
- `health()` returns a model that FastAPI serializes into JSON.

This function uses `def` because it performs no asynchronous I/O. We'll
introduce `async def` when a handler needs to await suitable I/O operations.

## Run and explore

Follow the PowerShell commands in the root README. In the run command,
`app.main:app` means "import the object named app from app/main.py";
`--app-dir backend` makes that package importable. `--reload` restarts the
development server when code changes.

Open `/docs`, expand GET `/health`, click **Try it out**, then **Execute**.
Inspect the request URL, HTTP 200 status, and JSON body. `/openapi.json`
contains the machine-readable API contract.

Exercise: explain the difference between the URL `/health`, the Python
function `health`, and the JSON field `status`.

## Scope

This completes only the first backend step of Phase 1. There are no mocked
nutrition records and no meal, database, authentication, or AI calls here.
The full Phase 1 deliverable still includes a polished demonstration
dashboard connected to this backend.

Official reference: https://fastapi.tiangolo.com/tutorial/first-steps/
