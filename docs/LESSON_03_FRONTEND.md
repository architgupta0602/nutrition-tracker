# Lesson 3: the frontend connects to FastAPI

## What changed

The user supplied a v0 export in `C:\Users\Archit.Gupta\Downloads\project`.
We copied its source into `frontend/` without changing the original folder.
It includes the dashboard's design and browser-only demonstration interactions.

React describes the interface as components. TypeScript checks the shapes
of their inputs. Next.js supplies the development server, page routing, and
server-side route handler. Tailwind provides styling, shadcn/base-ui provides
interactive primitives, and Recharts draws the weekly chart.

## Read these files in order

1. `frontend/app/page.tsx`: the `/` page returns `<TodayDashboard />`.
2. `frontend/components/dashboard/today-dashboard.tsx`: composes the cards
   and owns temporary state through `useState`. Updating that state makes
   React render the affected UI again.
3. `frontend/lib/demo-data.ts`: fictional meals, targets, and chart data.
4. `frontend/components/dashboard/backend-status.tsx`: `useEffect` performs
   an HTTP request when the card mounts or the user checks again. It shows
   checking, connected, or unavailable states.
5. `frontend/app/api/health/route.ts`: runs on the Next.js server and calls
   FastAPI's `/health`, with timeout and response validation.

The browser requests `/api/health` from Next.js. Next.js then acts as an HTTP
client of FastAPI. A component marked `"use client"` can use browser state
and event handlers; the API route runs on the server.

## Working versus demo versus planned

- Real: the health request travels through Next.js to FastAPI. Failure is
  shown honestly and can be retried. This verifies only process connectivity.
- Demo: calorie cards, macros, sources/confidence, historical chart, and
  edit/delete/undo/new-day changes. Refreshing resets everything. Frontend
  totals are for the demo; backend aggregation becomes authoritative in Phase 2.
- Photo selection: local preview only. Nothing is sent to Gemini or storage.
  Estimation submission explicitly says it is not connected.
- Planned: working History/Profile pages, persistent records, source research,
  actual waking-day logic, configurable targets, and the macro donut chart.

The example day has an explicit New York UTC offset. Manual demo day starts
show New York time; automatic sleep detection and DST behavior remain future
backend work. New-day actions never claim that a partial day is complete.

## Try it

Run both servers using the root README. Open the frontend, confirm the Demo
data badge and FastAPI connection card, then delete a sample food and undo.
Observe the totals update together. Refresh to restore the fixture.

If FastAPI is unavailable, the demo should remain usable while the connection
card shows failure. Start the backend and click Check connection to recover.

## References

- https://nextjs.org/docs/app/getting-started/route-handlers
- https://nextjs.org/docs/app/api-reference/functions/fetch
