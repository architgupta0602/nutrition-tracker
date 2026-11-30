"""Portion arithmetic. This module does not call AI or write records."""

from math import isfinite

from app.models.nutrition import (
    NutritionValues,
    PortionCalculationRequest,
    PortionCalculationResponse,
)


def calculate_portion(
    request: PortionCalculationRequest,
) -> PortionCalculationResponse:
    scaled = {}
    for nutrient, amount in request.base_nutrition.model_dump().items():
        value = None if amount is None else amount * request.portion_multiplier
        if value is not None and not isfinite(value):
            raise ValueError("Calculation exceeds supported numeric range")
        scaled[nutrient] = value

    return PortionCalculationResponse(
        portion_multiplier=request.portion_multiplier,
        nutrition=NutritionValues(**scaled),
    )
