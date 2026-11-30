"""Run with python -m unittest discover -s backend/tests from the repo root."""

from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from fastapi.testclient import TestClient

from app.main import app
from app.models.nutrition import PortionCalculationRequest
from app.services.nutrition import calculate_portion


class PortionCalculationTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.base = {
            "calories": 400,
            "protein_g": 30,
            "carbohydrates_g": 40,
            "fat_g": 12,
            "fiber_g": 6,
            "sugar_g": 4,
            "sodium_mg": 600,
            "calories_min": 320,
            "calories_max": 480,
        }

    def test_half_portion_scales_all_values_and_uncertainty(self):
        response = self.client.post("/nutrition/calculate", json={
            "base_nutrition": self.base, "portion_multiplier": 0.5,
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["nutrition"], {
            "calories": 200, "protein_g": 15, "carbohydrates_g": 20,
            "fat_g": 6, "fiber_g": 3, "sugar_g": 2, "sodium_mg": 300,
            "calories_min": 160, "calories_max": 240,
        })

    def test_fractional_scaling_is_repeatable_and_keeps_base(self):
        request = PortionCalculationRequest(
            base_nutrition=self.base, portion_multiplier=1 / 3,
        )
        before = request.model_dump()
        first = calculate_portion(request)
        self.assertEqual(first, calculate_portion(request))
        self.assertEqual(before, request.model_dump())
        self.assertAlmostEqual(first.nutrition.calories, 400 / 3)

    def test_unknown_is_preserved_and_zero_is_valid(self):
        response = self.client.post("/nutrition/calculate", json={
            "base_nutrition": {"calories": 0, "protein_g": 0},
            "portion_multiplier": 2,
        })
        self.assertEqual(response.status_code, 200)
        nutrition = response.json()["nutrition"]
        self.assertEqual(nutrition["protein_g"], 0)
        self.assertIsNone(nutrition["sodium_mg"])

    def test_invalid_requests_are_rejected(self):
        valid = {"base_nutrition": self.base, "portion_multiplier": 1}
        cases = [
            {**valid, "portion_multiplier": value}
            for value in [0, -2, True, "half", "0.5", None]
        ]
        cases.extend([
            {**valid, "base_nutrition": {"calories": -1}},
            {**valid, "base_nutrition": {"protein_g": 10}},
            {**valid, "base_nutrition": {"calories": 100, "sodium_g": 1}},
            {**valid, "base_nutrition": {"calories": 100, "protein_g": True}},
            {**valid, "base_nutrition": {"calories": 100, "calories_min": 80}},
            {**valid, "base_nutrition": {
                "calories": 100, "calories_min": 110, "calories_max": 120,
            }},
            {**valid, "unexpected": "value"},
        ])
        for payload in cases:
            with self.subTest(payload=payload):
                self.assertEqual(
                    self.client.post("/nutrition/calculate", json=payload).status_code,
                    422,
                )

    def test_nonfinite_inputs_are_rejected(self):
        # Strings let us test these inputs without emitting non-standard JSON.
        for value in ["NaN", "Infinity", "-Infinity"]:
            for payload in [
                {"base_nutrition": {"calories": value}, "portion_multiplier": 1},
                {"base_nutrition": self.base, "portion_multiplier": value},
            ]:
                with self.subTest(payload=payload):
                    self.assertEqual(
                        self.client.post("/nutrition/calculate", json=payload).status_code,
                        422,
                    )

    def test_finite_input_overflow_returns_422(self):
        response = self.client.post("/nutrition/calculate", json={
            "base_nutrition": {"calories": 1e308}, "portion_multiplier": 2,
        })
        self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()
