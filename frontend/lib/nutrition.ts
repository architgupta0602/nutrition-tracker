export type MealType = "breakfast" | "lunch" | "dinner" | "snacks" | "beverages"

export type Confidence = "high" | "medium" | "low"

export type NutritionSource =
  | "nutrition-label"
  | "food-database"
  | "photo-estimate"
  | "text-estimate"

/** `null` means the value is unknown — never treat it as zero. */
export type Nutrients = {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number | null
  sugar: number | null
  sodium: number | null
}

export type FoodEntry = {
  id: string
  name: string
  meal: MealType
  loggedAt: string
  serving: string
  nutrients: Nutrients
  calorieRange: { low: number; high: number }
  confidence: Confidence
  source: NutritionSource
}

export type WakingDay = {
  label: string
  startedAt: string
  startedAtDate: string
}

export type Targets = {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sugarLimit: number
  sodiumLimit: number
}

export type DayRecordStatus = "logged" | "zero" | "missing" | "in-progress"

export type DayRecord = {
  key: string
  weekday: string
  date: string
  calories: number | null
  status: DayRecordStatus
}

export const MEAL_ORDER: MealType[] = ["breakfast", "lunch", "dinner", "snacks", "beverages"]

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snacks: "Snacks",
  beverages: "Beverages",
}

export const SOURCE_LABELS: Record<NutritionSource, string> = {
  "nutrition-label": "Nutrition label",
  "food-database": "Food database",
  "photo-estimate": "Photo estimate",
  "text-estimate": "Text estimate",
}

export const CONFIDENCE_LABELS: Record<Confidence, string> = {
  high: "High confidence",
  medium: "Medium confidence",
  low: "Low confidence",
}

export type KnownTotal = {
  /** Sum of all known values, or null when no entry has a known value. */
  known: number | null
  unknownCount: number
}

export function sumNullable(entries: FoodEntry[], key: "fiber" | "sugar" | "sodium"): KnownTotal {
  let known: number | null = null
  let unknownCount = 0
  for (const entry of entries) {
    const value = entry.nutrients[key]
    if (value === null) {
      unknownCount += 1
    } else {
      known = (known ?? 0) + value
    }
  }
  return { known, unknownCount }
}

export function computeTotals(entries: FoodEntry[]) {
  const sum = (key: "calories" | "protein" | "carbs" | "fat") =>
    entries.reduce((total, entry) => total + entry.nutrients[key], 0)

  return {
    calories: sum("calories"),
    protein: sum("protein"),
    carbs: sum("carbs"),
    fat: sum("fat"),
    fiber: sumNullable(entries, "fiber"),
    sugar: sumNullable(entries, "sugar"),
    sodium: sumNullable(entries, "sodium"),
    calorieRange: {
      low: entries.reduce((total, entry) => total + entry.calorieRange.low, 0),
      high: entries.reduce((total, entry) => total + entry.calorieRange.high, 0),
    },
  }
}

export type Totals = ReturnType<typeof computeTotals>

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value))
}
