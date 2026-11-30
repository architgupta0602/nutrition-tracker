"""Local API entry point. Run from the repository root with Uvicorn."""

from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel

from app.api.nutrition import router as nutrition_router

app = FastAPI(title="Nutrition Tracker API", version="0.1.0")
app.include_router(nutrition_router)


class HealthResponse(BaseModel):
    status: Literal["ok"]
    service: str


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health() -> HealthResponse:
    """Report that this API process can respond; no dependency checks."""
    return HealthResponse(status="ok", service="nutrition-tracker-api")
