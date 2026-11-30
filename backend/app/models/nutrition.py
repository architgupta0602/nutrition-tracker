"""Contracts for a calculation, independent of any saved meal."""

from typing import Annotated, Self

from pydantic import BaseModel, ConfigDict, Field, model_validator


NonnegativeNumber = Annotated[
    float, Field(ge=0, allow_inf_nan=False, strict=True)
]
PositiveNumber = Annotated[float, Field(gt=0, allow_inf_nan=False, strict=True)]


class NutritionValues(BaseModel):
    model_config = ConfigDict(extra="forbid")

    calories: NonnegativeNumber
    protein_g: NonnegativeNumber | None = None
    carbohydrates_g: NonnegativeNumber | None = None
    fat_g: NonnegativeNumber | None = None
    fiber_g: NonnegativeNumber | None = None
    sugar_g: NonnegativeNumber | None = None
    sodium_mg: NonnegativeNumber | None = None
    calories_min: NonnegativeNumber | None = None
    calories_max: NonnegativeNumber | None = None

    @model_validator(mode="after")
    def validate_calorie_range(self) -> Self:
        if (self.calories_min is None) != (self.calories_max is None):
            raise ValueError("Provide both calories_min and calories_max, or neither")
        if self.calories_min is not None and self.calories_max is not None:
            if not self.calories_min <= self.calories <= self.calories_max:
                raise ValueError("Calorie range must contain calories")
        return self


class PortionCalculationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    base_nutrition: NutritionValues
    portion_multiplier: PositiveNumber = Field(
        description="Consumed portion divided by the reference portion; 0.5 means half."
    )


class PortionCalculationResponse(BaseModel):
    portion_multiplier: PositiveNumber
    nutrition: NutritionValues
