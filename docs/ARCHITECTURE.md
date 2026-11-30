# System architecture

## Current local application

```mermaid
flowchart LR
    Browser[Browser: React dashboard] -->|GET /api/health| Next[Next.js on port 3000]
    Next -->|GET /health| API[FastAPI on port 8000]
    Browser --> Demo[Demo fixtures and temporary React state]
    API --> Calculation[Validated Python portion service]
```

The v0 export was copied from the user's Downloads/project folder into
`frontend/`. The original folder is preserved. This retains the requested
Next.js/React/TypeScript/Tailwind/shadcn/Recharts stack.

`frontend/app/page.tsx` renders `TodayDashboard`. It uses React state for
temporary demonstration edits, deletions, undo, and manual day changes.
`frontend/lib/demo-data.ts` contains explicitly fictional records. Totals
and chart averages currently recompute in the browser for the demonstration;
they are not authoritative saved nutrition calculations. Phase 2 moves
authoritative scaling, conversion, and aggregation to the backend.

The connection card makes a real browser request to `/api/health`. The
Next.js route forwards a fixed request to FastAPI, checks its response,
and returns HTTP 503 on failure. It uses a five-second timeout and no cache.
The backend URL is a server-side environment variable, defaulting to
`http://127.0.0.1:8000`. There is no arbitrary user-selected proxy target.
The same-origin browser request needs no CORS configuration. This health
check does not establish database or AI connectivity.

The frontend uses system fonts and has no active Vercel Analytics component.
Build-time TypeScript validation is enabled.

## Planned architecture

Browser -> Next.js -> FastAPI -> authorized services/repositories -> Firestore.
FastAPI will validate Firebase identity tokens and scope all record access
to their authenticated user ID. Meal and source schemas will preserve
timestamps, reference nutrition, uncertainty, and provenance.

One Gemini/ADK nutrition agent will identify foods, research sources, and
estimate portions through constrained tools. Python will perform arithmetic
and aggregation. Photos will use protected Cloud Storage. No cloud database,
authentication, photo upload, or AI research is implemented by this milestone.
Deployment remains local; discuss costs before paid resources are deployed.
