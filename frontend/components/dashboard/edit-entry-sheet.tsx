"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useMediaQuery } from "@/hooks/use-media-query"
import type { FoodEntry } from "@/lib/nutrition"
import { cn } from "@/lib/utils"

type EditEntrySheetProps = {
  entry: FoodEntry | null
  onOpenChange: (open: boolean) => void
  onSave: (entry: FoodEntry) => void
}

export function EditEntrySheet({ entry, onOpenChange, onSave }: EditEntrySheetProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return (
    <Sheet open={entry !== null} onOpenChange={onOpenChange}>
      <SheetContent
        side={isDesktop ? "right" : "bottom"}
        className={cn("gap-0 overflow-y-auto", isDesktop ? "w-full sm:max-w-md" : "max-h-[92dvh] rounded-t-3xl")}
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-xl font-semibold tracking-tight">Edit entry</SheetTitle>
          <SheetDescription>Adjust the serving or nutrition values. Changes apply to this demo session only.</SheetDescription>
        </SheetHeader>
        {entry && <EditForm key={entry.id} entry={entry} onSave={onSave} onCancel={() => onOpenChange(false)} />}
      </SheetContent>
    </Sheet>
  )
}

const NUMBER_FIELDS = [
  { key: "calories", label: "Calories", unit: "kcal" },
  { key: "protein", label: "Protein", unit: "g" },
  { key: "carbs", label: "Carbs", unit: "g" },
  { key: "fat", label: "Fat", unit: "g" },
] as const

function EditForm({ entry, onSave, onCancel }: { entry: FoodEntry; onSave: (entry: FoodEntry) => void; onCancel: () => void }) {
  const [name, setName] = useState(entry.name)
  const [serving, setServing] = useState(entry.serving)
  const [values, setValues] = useState({
    calories: String(entry.nutrients.calories),
    protein: String(entry.nutrients.protein),
    carbs: String(entry.nutrients.carbs),
    fat: String(entry.nutrients.fat),
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, Math.max(0, Math.round(Number(value) || 0))]),
    ) as Record<keyof typeof values, number>

    const previous = entry.nutrients.calories
    const ratio = previous > 0 ? parsed.calories / previous : 1
    const calorieRange =
      previous > 0
        ? { low: Math.round(entry.calorieRange.low * ratio), high: Math.round(entry.calorieRange.high * ratio) }
        : { low: parsed.calories, high: parsed.calories }

    onSave({
      ...entry,
      name: name.trim() || entry.name,
      serving: serving.trim() || entry.serving,
      nutrients: { ...entry.nutrients, ...parsed },
      calorieRange,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 pt-4 pb-8">
      <div className="flex flex-col gap-2">
        <Label htmlFor="edit-name">Food</Label>
        <Input id="edit-name" value={name} onChange={(event) => setName(event.target.value)} className="h-11 rounded-xl" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="edit-serving">Serving</Label>
        <Input
          id="edit-serving"
          value={serving}
          onChange={(event) => setServing(event.target.value)}
          className="h-11 rounded-xl"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {NUMBER_FIELDS.map((field) => (
          <div key={field.key} className="flex flex-col gap-2">
            <Label htmlFor={`edit-${field.key}`}>
              {field.label} <span className="font-normal text-muted-foreground">({field.unit})</span>
            </Label>
            <Input
              id={`edit-${field.key}`}
              type="number"
              inputMode="numeric"
              min={0}
              value={values[field.key]}
              onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
              className="h-11 rounded-xl font-mono tabular-nums"
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-3">
        <Button type="button" variant="outline" size="lg" className="h-11 flex-1 rounded-xl" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="lg" className="h-11 flex-1 rounded-xl">
          Save changes
        </Button>
      </div>
    </form>
  )
}
