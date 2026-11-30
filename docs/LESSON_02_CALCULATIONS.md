# Lesson 2: validated input and deterministic calculation

## Goal and architecture

We added a small calculation tool in response to the teaching discussion.
It is groundwork for later tracking and AI milestones; the Phase 1 dashboard
is still pending.

```text
Client -> POST /nutrition/calculate -> Pydantic validation
                                            |
                                     calculate_portion
                                            |
                                  validated JSON response
```

The eventual agent will identify a food, research a suitable nutrition source,
and estimate how the consumed quantity compares with that source's serving.
This service performs only the resulting multiplication. No Gemini calls,
online searches, persistence, or authenticated records are implemented here.

## Relevant files

- `backend/app/models/nutrition.py`: request and response contracts.
- `backend/app/services/nutrition.py`: reusable arithmetic with no HTTP dependency.
- `backend/app/api/nutrition.py`: HTTP handler and calculation-error mapping.
- `backend/app/main.py`: registers the router with the FastAPI application.
- `backend/tests/test_nutrition.py`: calculation and endpoint validation tests.

The important calculation is:

```python
value = None if amount is None else amount * request.portion_multiplier
```

An unknown value remains unknown. A known zero remains zero. Each calculation
starts from the supplied reference nutrition without modifying it. A future
saved meal must preserve its reference values so repeated edits use that base.
Floating-point values are not rounded at this layer; display formatting is a
separate concern. This endpoint is not a cumulative total or meal-edit API.

## API contract

`POST /nutrition/calculate` takes a JSON object containing:

- `base_nutrition`: values for one reference portion, with required `calories`.
  Optional fields: `protein_g`, `carbohydrates_g`, `fat_g`, `fiber_g`,
  `sugar_g`, `sodium_mg`, `calories_min`, and `calories_max`.
- `portion_multiplier`: a finite numeric value greater than zero. Half the
  reference portion is `0.5`, twice that portion is `2`.

Nutrition values must be finite and nonnegative. Optional values may be null
or omitted. If a calorie range is provided, both bounds must be present and
must contain the calorie estimate. Unknown fields and numeric strings are
rejected, helping catch errors such as sending sodium in grams rather than
the required milligrams. JSON integer and fractional numbers are accepted.

HTTP 200 returns `portion_multiplier` and the scaled `nutrition` object.
HTTP 422 reports invalid input or a calculation that exceeds the supported
floating-point range. Missing nutrients are returned as null, never invented
as zeros. Calorie bounds are scaled using the same multiplier; they do not
model additional uncertainty in the multiplier itself.

This is a stateless local endpoint without authentication. It accesses no
records and makes no writes. It must not be mistaken for an authorized agent
tool for saved meals. Source provenance and confidence will belong to later
food/source contracts; this endpoint neither verifies nor fabricates them.

## Try it in PowerShell

Start the server using the root README instructions. In another terminal:

```powershell
$portionBody = @{
    base_nutrition = @{
        calories = 400
        protein_g = 30
        calories_min = 320
        calories_max = 480
    }
    portion_multiplier = 0.5
} | ConvertTo-Json -Depth 4

Invoke-RestMethod -Method Post `
    -Uri 'http://127.0.0.1:8000/nutrition/calculate' `
    -ContentType 'application/json' `
    -Body $portionBody | ConvertTo-Json -Depth 4
```

These are illustrative values. Expect 200 calories, 15 g protein, and a
160–240 calorie range. The other nutrients remain null. You can also open
`http://127.0.0.1:8000/docs` and try this POST endpoint there.

A cup is a volume measurement. The caller must first find a matching cup
serving or establish a food-specific conversion. This service does not treat
a cup as a fixed weight in grams.

## Run tests

From the repository root:

```powershell
.\.venv\Scripts\python.exe -m pip install -r .\backend\requirements-dev.txt
.\.venv\Scripts\python.exe -m unittest discover -s backend/tests -v
```

Tests cover nutrient and range scaling, repeated calculations without base
mutation, fractional portions, unknown versus zero values, invalid fields,
negative and nonfinite values, and overflow. The installed TestClient emits
a deprecation warning about its httpx adapter; migration remains pending.

## References

- https://fastapi.tiangolo.com/tutorial/body/
- https://docs.pydantic.dev/latest/api/standard_library_types/
