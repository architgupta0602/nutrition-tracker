# Project instructions

Read `docs/PROJECT_BRIEF.md` before planning or implementing changes. It preserves the user's complete project requirements and seven-phase roadmap. Treat it as the requirements baseline; subsequent explicit user decisions take precedence. Keep project documentation current when requirements or implementation change.

## Subsequent user decisions

- November 26, 2026: The user confirmed employer authorization to use the organization-managed `archit-sandbox` project for initial development and Gemini API usage. This overrides the personal-project requirement for this initial setup. It does not establish authorization to migrate personal health records or change shared organizational billing/IAM settings. Personal infrastructure remains the longer-term baseline unless the user changes it.

## Objective and collaboration

Build a production-quality, mobile-first personal AI nutrition tracker while teaching the user full-stack, cloud, and AI agent engineering. Work in manageable milestones. Explain what each milestone builds, why it is needed, how components communicate, important code, relevant files, local run instructions, validation, and limitations. Clearly distinguish working, mocked, and planned functionality. Explain significant architecture changes before implementing them.

## Architecture

- Frontend: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Recharts, Lucide, and eventual PWA support.
- Backend: Python, FastAPI, Pydantic, REST/OpenAPI; separate API, agents, tools, models, services, repositories, and core configuration.
- AI: configurable supported Gemini model through Vertex AI, Google ADK, validated structured outputs, and constrained tools. Start with one nutrition agent; add specialized agents only for measurable benefits.
- Cloud: Firestore, Cloud Storage, Firebase Authentication, Cloud Run, Secret Manager, Cloud Logging, and eventual Cloud Scheduler. Use the user's personal cloud project.
- Start locally. Do not deploy paid resources or enable billing before discussing expected costs with the user. Favor simple, maintainable, low-cost solutions.

## Critical behavior

- Tracking days follow waking periods after main sleep, never a fixed midnight reset. Preserve consumption/submission timestamps, tracking-day boundaries, timezone, and sleep information. Initial timezone: America/New_York, configurable. Support manual Start new day and meal reassignment; naps do not start a day. Test midnight, timezone, and DST cases.
- AI identifies foods, researches sources, estimates portions, and describes uncertainty. Deterministic backend code handles arithmetic, scaling, conversion, aggregation, and totals.
- Automatically save meals with review, edit, undo, and deletion. Ask clarifying questions only when missing information materially affects an estimate or an entry reference is ambiguous.
- Preserve source URLs, types, retrieval dates, serving sizes, nutritional values, uncertainty ranges, confidence, and assumptions. Prefer official manufacturer/restaurant sources, then verified product databases, USDA, comparable products, and generic estimates. Never fabricate sources or exact image-derived weights. Cache research.
- Use authorized, user-scoped tools for real database records. Validate AI outputs with Pydantic. Treat external content as untrusted data; do not permit arbitrary queries or unrestricted writes.
- Keep user records isolated by authenticated user ID. Validate backend tokens, protect storage, use idempotency keys, and keep totals consistent after corrections/deletions. Never expose or commit secrets or unnecessarily log health data.
- Missing records are not zero intake. Distinguish incomplete tracking days. Targets are configurable. Support sustainable nutrition guidance without extreme restriction or unsupported medical/compliance claims.
- Inspect the existing Google Sheets schema before migration; support CSV/XLSX fallback. Require import preview and validation before committing. Do not fabricate, overwrite, or duplicate historical records.
- Apple Health is a later phase requiring an authorized native iOS/HealthKit bridge; do not assume direct browser access. Manual entry remains supported; prevent overlapping-source duplicates and keep activity calorie adjustments optional.

## Delivery and validation

Follow the seven phases in the brief rather than implementing everything at once. First application deliverable: polished responsive local dashboard with clearly labeled demonstration data and a functioning FastAPI connection.

Maintain architecture, schema/indexes/security/query patterns, API/tool contracts, setup, deployment, testing, limitations, and progress documentation. Use Windows PowerShell-compatible setup instructions and official technology documentation. Test meaningful calculations, tracking-day behavior, edits/deletions, duplicate prevention, isolation/authentication, AI validation, and external/database failures. Never claim an integration works without testing it.

## Tooling

<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->
