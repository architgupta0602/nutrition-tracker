"use client"

import { Apple, Coffee, CookingPot, Croissant, Plus, Salad, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FoodEntryCard } from "@/components/dashboard/food-entry-card"
import { MEAL_LABELS, MEAL_ORDER, formatNumber, type FoodEntry, type MealType } from "@/lib/nutrition"

const MEAL_ICONS: Record<MealType, typeof Coffee> = {
  breakfast: Croissant,
  lunch: Salad,
  dinner: CookingPot,
  snacks: Apple,
  beverages: Coffee,
}

type FoodLogProps = {
  entries: FoodEntry[]
  recentlyDeleted: FoodEntry | null
  onUndoDelete: () => void
  onAdd: (meal: MealType) => void
  onEdit: (entry: FoodEntry) => void
  onDelete: (entry: FoodEntry) => void
}

export function FoodLog({ entries, recentlyDeleted, onUndoDelete, onAdd, onEdit, onDelete }: FoodLogProps) {
  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Food log</CardTitle>
        <CardDescription>
          {entries.length} {entries.length === 1 ? "item" : "items"} this waking day · tap an item for details
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {recentlyDeleted && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl border bg-muted/50 px-4 py-2.5 text-sm"
          >
            <span className="truncate">
              Removed <span className="font-medium">{recentlyDeleted.name}</span>
            </span>
            <Button variant="outline" size="sm" onClick={onUndoDelete}>
              <Undo2 aria-hidden="true" />
              Undo
            </Button>
          </div>
        )}

        {MEAL_ORDER.map((meal) => {
          const items = entries.filter((entry) => entry.meal === meal)
          const subtotal = items.reduce((total, entry) => total + entry.nutrients.calories, 0)
          const Icon = MEAL_ICONS[meal]
          const headingId = `meal-${meal}`

          return (
            <section key={meal} aria-labelledby={headingId} className="flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 id={headingId} className="text-sm font-semibold">
                  {MEAL_LABELS[meal]}
                </h3>
                <span className="ml-auto font-mono text-sm tabular-nums text-muted-foreground">
                  {items.length > 0 ? `${formatNumber(subtotal)} kcal` : "—"}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="rounded-full"
                  onClick={() => onAdd(meal)}
                  aria-label={`Add to ${MEAL_LABELS[meal]}`}
                >
                  <Plus aria-hidden="true" />
                </Button>
              </div>

              {items.length > 0 ? (
                <ul className="flex flex-col gap-2">
                  {items.map((entry) => (
                    <li key={entry.id}>
                      <FoodEntryCard entry={entry} onEdit={onEdit} onDelete={onDelete} />
                    </li>
                  ))}
                </ul>
              ) : (
                <button
                  type="button"
                  onClick={() => onAdd(meal)}
                  className="rounded-2xl border border-dashed px-4 py-4 text-left text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  Nothing logged for {MEAL_LABELS[meal].toLowerCase()} yet
                </button>
              )}
            </section>
          )
        })}
      </CardContent>
    </Card>
  )
}
