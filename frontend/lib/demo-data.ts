import type { DayRecord, FoodEntry, Targets, WakingDay } from "@/lib/nutrition"

/**
 * DEMONSTRATION DATA — not real user records.
 * Today's calories in the weekly chart are derived from DEMO_ENTRIES at runtime,
 * so the ring, macros, food log, and chart always agree.
 */

export const DEMO_WAKING_DAY: WakingDay = {
  label: "Mon, Nov 30",
  startedAt: "6:42 AM",
  startedAtDate: "2026-11-30T06:42:00-05:00",
}

export const DEMO_TARGETS: Targets = {
  calories: 2400,
  protein: 160,
  carbs: 260,
  fat: 80,
  fiber: 32,
  sugarLimit: 50,
  sodiumLimit: 2300,
}

export const DEMO_ENTRIES: FoodEntry[] = [
  {
    id: "e1",
    name: "Greek yogurt, berries & granola",
    meal: "breakfast",
    loggedAt: "7:15 AM",
    serving: "1 bowl · 250 g",
    nutrients: { calories: 320, protein: 20, carbs: 42, fat: 8, fiber: 5, sugar: 22, sodium: 95 },
    calorieRange: { low: 300, high: 340 },
    confidence: "high",
    source: "nutrition-label",
  },
  {
    id: "e2",
    name: "Scrambled eggs",
    meal: "breakfast",
    loggedAt: "7:15 AM",
    serving: "2 large eggs",
    nutrients: { calories: 180, protein: 13, carbs: 2, fat: 13, fiber: 0, sugar: 1, sodium: 190 },
    calorieRange: { low: 170, high: 190 },
    confidence: "high",
    source: "food-database",
  },
  {
    id: "e3",
    name: "Chicken grain bowl",
    meal: "lunch",
    loggedAt: "12:40 PM",
    serving: "1 bowl · ~450 g",
    nutrients: { calories: 620, protein: 42, carbs: 68, fat: 18, fiber: 9, sugar: 6, sodium: 880 },
    calorieRange: { low: 540, high: 720 },
    confidence: "medium",
    source: "photo-estimate",
  },
  {
    id: "e4",
    name: "Apple with almond butter",
    meal: "snacks",
    loggedAt: "3:30 PM",
    serving: "1 medium apple · 1 tbsp",
    nutrients: { calories: 195, protein: 4, carbs: 27, fat: 9, fiber: 5, sugar: 19, sodium: 2 },
    calorieRange: { low: 175, high: 220 },
    confidence: "medium",
    source: "text-estimate",
  },
  {
    id: "e5",
    name: "Homemade protein bar",
    meal: "snacks",
    loggedAt: "4:50 PM",
    serving: "1 bar · ~60 g",
    nutrients: { calories: 230, protein: 15, carbs: 24, fat: 9, fiber: 3, sugar: null, sodium: null },
    calorieRange: { low: 180, high: 290 },
    confidence: "low",
    source: "photo-estimate",
  },
  {
    id: "e6",
    name: "Black coffee",
    meal: "beverages",
    loggedAt: "7:05 AM",
    serving: "12 fl oz",
    nutrients: { calories: 5, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 10 },
    calorieRange: { low: 2, high: 8 },
    confidence: "high",
    source: "food-database",
  },
  {
    id: "e7",
    name: "Oat milk latte",
    meal: "beverages",
    loggedAt: "2:10 PM",
    serving: "16 fl oz",
    nutrients: { calories: 190, protein: 3, carbs: 27, fat: 7, fiber: 2, sugar: 17, sodium: 160 },
    calorieRange: { low: 170, high: 210 },
    confidence: "medium",
    source: "text-estimate",
  },
  {
    id: "e8",
    name: "Sparkling water",
    meal: "beverages",
    loggedAt: "12:40 PM",
    serving: "1 can · 12 fl oz",
    nutrients: { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 },
    calorieRange: { low: 0, high: 0 },
    confidence: "high",
    source: "nutrition-label",
  },
]

/** Previous six waking days. Today is appended from live entries. */
export const DEMO_PREVIOUS_DAYS: DayRecord[] = [
  { key: "2026-11-24", weekday: "Tue", date: "Nov 24", calories: 2310, status: "logged" },
  { key: "2026-11-25", weekday: "Wed", date: "Nov 25", calories: 2180, status: "logged" },
  { key: "2026-11-26", weekday: "Thu", date: "Nov 26", calories: null, status: "missing" },
  { key: "2026-11-27", weekday: "Fri", date: "Nov 27", calories: 2460, status: "logged" },
  { key: "2026-11-28", weekday: "Sat", date: "Nov 28", calories: null, status: "missing" },
  { key: "2026-11-29", weekday: "Sun", date: "Nov 29", calories: 2240, status: "logged" },
]
