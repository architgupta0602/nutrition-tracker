# Initial proposed data model

Design only: no Firestore resources or real nutrition records exist as part
of this milestone. Inspect the existing Sheets schema before defining any
historical import mapping. The demo TypeScript types are presentation data,
not the production persistence schema.

## User-owned collections

Every path below begins with `users/{uid}`. The UID must come from a verified
authentication token; client-supplied IDs never establish ownership.

| Path below user | Initial fields and relationships |
| --- | --- |
| User document | timezone, preferences, created_at |
| `nutrition_targets/{id}` | effective_from, calories, macros, fiber, optional limits |
| `tracking_days/{id}` | start_at, end_at, timezone, main_sleep_id, completion_status |
| `meals/{id}` | tracking_day_id, consumed_at, submitted_at, category, idempotency_key, revision |
| `meals/{id}/food_items/{id}` | name, reference nutrition/serving, consumed quantity, calculated nutrition, calorie range, confidence, assumptions, source IDs |
| `nutrition_sources/{id}` | URL, source type, retrieved_at, serving basis, original nutritional values |
| `photos/{id}` | protected object path, meal_id, media type, size, retention metadata |
| `weight_measurements/{id}` | measured_at, value, unit, source, external ID |
| `sleep_sessions/{id}` | start_at, end_at, timezone, main_sleep/nap, source, external ID |
| `activity_measurements/{id}` | interval, type, value, unit, source, external ID |
| `ai_analyses/{id}` | status, validated output, model, source references, usage metadata |
| `audit_events/{id}` | operation, record ID, timestamp, minimal change metadata |
| `idempotency_keys/{key}` | operation, request fingerprint, result record ID |

Cached products can initially remain user-scoped. A shared catalog requires
an explicit separate design that excludes private meal and health content.

## Invariants

- Store actual instants as UTC timestamps and preserve IANA timezone names.
  A tracking day is a waking interval, never a midnight-based date filter.
- Preserve consumption and submission timestamps separately. Naps do not
  create a new day. Closed does not automatically mean completely tracked.
- Missing nutrient values are null, never zero. Aggregates retain missing
  counts/completeness. Missing days are excluded from complete-day averages.
- Preserve base serving values when portions change. Store sources and
  assumptions independently of the calculated portion result.
- Make idempotency checks and meal writes transactional. Corrections and
  deletions must update/recompute totals consistently; authoritative totals
  are backend-owned. Audit and retention details remain to be implemented.

## Planned query and access patterns

- Current day: user's open tracking day, ordered by start_at descending.
- Dashboard: user's meals filtered by tracking_day_id, ordered by consumed_at.
- History: user's meals ordered by consumed_at, with cursor pagination.
- Trends: user's tracking days in a bounded start_at interval, preserving
  completion status; weight measurements ordered by measured_at.
- Cached products: normalized product/source identifier lookup.

Likely composite indexes include meals `(tracking_day_id, consumed_at)`
and tracking days `(completion_status, start_at)`. Finalize and verify index
definitions with emulator query implementations rather than deploying guesses.

Firebase rules will deny cross-user direct access and protect storage paths.
Because server SDKs bypass Firestore client rules, FastAPI repositories must
enforce ownership too. Rules, authentication, authorized query tools, and
failure/isolation tests remain planned; never put personal records into
the unauthenticated demo application.
