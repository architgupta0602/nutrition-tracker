"""Stateless local nutrition calculation endpoint."""

from fastapi import APIRouter, HTTPException

from app.models.nutrition import PortionCalculationRequest, PortionCalculationResponse
from app.services.nutrition import calculate_portion


router = APIRouter(prefix="/nutrition", tags=["Nutrition"])


@router.post(
    "/calculate",
    response_model=PortionCalculationResponse,
    responses={422: {"description": "Invalid input or numeric range exceeded"}},
)
def calculate(request: PortionCalculationRequest) -> PortionCalculationResponse:
    """Scale supplied reference values; no research, conversion, or saving."""
    try:
        return calculate_portion(request)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
