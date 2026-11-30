# Roadmap

The full requirements baseline is PROJECT_BRIEF.md. Checkboxes describe
implemented scope, not assumptions about untested integrations.

## Phase 1: foundation and dashboard

- [x] Repository instructions and requirements baseline.
- [x] FastAPI health endpoint and portion calculation teaching milestone.
- [x] Import the user's Next.js dashboard into the monorepo.
- [x] Responsive demo layout, calorie ring, macro bars, and weekly chart.
- [x] Demo edit, delete, undo, and manual new-day controls.
- [x] Real frontend-to-FastAPI health check with loading, failure, and retry UI.
- [x] Initial proposed database schema and architecture documentation.
- [ ] Finish visual and runtime verification of the imported dashboard.

## Phase 2: persistent nutrition tracking

- [ ] Firestore emulator, user-scoped repositories, meal CRUD, and targets.
- [ ] Waking-day assignment, reassignment, timezone/DST behavior.
- [ ] Backend totals, safe corrections, idempotency, and failure tests.
- [ ] Replace browser-only demo state with backend records.

## Phase 3: AI food recognition

- [ ] Reconcile existing Gemini script configuration and verify connectivity.
- [ ] Protected image ingestion, text analysis, validated AI outputs.
- [ ] Save estimates and refresh dashboard automatically.

## Phase 4: agent and nutritional research

- [ ] ADK tools, source research, USDA/Open Food Facts, product cache.
- [ ] Provenance, confidence, assumptions, and evaluation data.

## Phase 5: conversation and analytics

- [ ] Authorized chat tools, corrections, rolling averages, insights, weight.

## Phase 6: authentication and deployment

- [ ] Firebase Authentication and backend authorization before real-user access.
- [ ] Security rules, Cloud Run, secrets, monitoring, cost controls, PWA.

## Phase 7: health integrations

- [ ] Authorized native iOS HealthKit bridge and duplicate-safe synchronization.
