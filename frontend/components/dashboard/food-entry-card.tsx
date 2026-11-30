"use client"

import { Camera, ChevronDown, Database, PenLine, Pencil, Tag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  CONFIDENCE_LABELS,
  SOURCE_LABELS,
  formatNumber,
  type Confidence,
  type FoodEntry,
  type NutritionSource,
} from "@/lib/nutrition"
import { cn } from "@/lib/utils"

const SOURCE_ICONS: Record<NutritionSource, typeof Camera> = {
  "nutrition-label": Tag,
  "food-database": Database,
  "photo-estimate": Camera,
  "text-estimate": PenLine,
}

const CONFIDENCE_STYLES: Record<Confidence, string> = {
  high: "bg-primary",
  medium: "bg-warning",
  low: "bg-destructive",
}

type FoodEntryCardProps = {
  entry: FoodEntry
  onEdit: (entry: FoodEntry) => void
  onDelete: (entry: FoodEntry) => void
}

export function FoodEntryCard({ entry, onEdit, onDelete }: FoodEntryCardProps) {
  const SourceIcon = SOURCE_ICONS[entry.source]
  const { nutrients } = entry
  const hasRange = entry.calorieRange.low !== entry.calorieRange.high

  return (
    <Collapsible className="group/entry rounded-2xl border bg-card transition-colors data-[open]:bg-muted/30">
      <CollapsibleTrigger className="flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <span
          className={cn("size-2 shrink-0 rounded-full", CONFIDENCE_STYLES[entry.confidence])}
          aria-hidden="true"
        />
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-medium">{entry.name}</span>
          <span className="truncate text-xs text-muted-foreground">
            {entry.serving} · {entry.loggedAt}
          </span>
        </span>
        <span className="text-right">
          <span className="block font-mono text-sm font-semibold tabular-nums">{formatNumber(nutrients.calories)}</span>
          <span className="block text-[11px] text-muted-foreground">kcal</span>
        </span>
        <ChevronDown
          className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[open]/entry:rotate-180"
          aria-hidden="true"
        />
        <span className="sr-only">Toggle details for {entry.name}</span>
      </CollapsibleTrigger>

      <CollapsibleContent className="overflow-hidden">
        <div className="flex flex-col gap-4 px-4 pb-4">
          <dl className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            <Nutrient label="Protein" value={nutrients.protein} unit="g" />
            <Nutrient label="Carbs" value={nutrients.carbs} unit="g" />
            <Nutrient label="Fat" value={nutrients.fat} unit="g" />
            <Nutrient label="Fiber" value={nutrients.fiber} unit="g" />
            <Nutrient label="Sugar" value={nutrients.sugar} unit="g" />
            <Nutrient label="Sodium" value={nutrients.sodium} unit="mg" />
            <Nutrient
              label="Range"
              display={hasRange ? `${entry.calorieRange.low}–${entry.calorieRange.high}` : "Exact"}
              className="col-span-2 sm:col-span-1"
            />
          </dl>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1">
              <span className={cn("size-1.5 rounded-full", CONFIDENCE_STYLES[entry.confidence])} aria-hidden="true" />
              {CONFIDENCE_LABELS[entry.confidence]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1">
              <SourceIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
              {SOURCE_LABELS[entry.source]}
            </span>
            <div className="ml-auto flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => onEdit(entry)}>
                <Pencil aria-hidden="true" />
                Edit
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => onDelete(entry)}
              >
                <Trash2 aria-hidden="true" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function Nutrient({
  label,
  value,
  unit,
  display,
  className,
}: {
  label: string
  value?: number | null
  unit?: string
  display?: string
  className?: string
}) {
  const isUnknown = display === undefined && value === null
  return (
    <div className={cn("flex flex-col gap-0.5 rounded-xl bg-background px-2.5 py-2 ring-1 ring-border", className)}>
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className={cn("font-mono text-sm font-semibold tabular-nums", isUnknown && "font-sans font-normal text-muted-foreground italic")}>
        {display ?? (isUnknown ? "Unknown" : `${formatNumber(value ?? 0)}${unit === "mg" ? " mg" : "g"}`)}
      </dd>
    </div>
  )
}
