"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ProgressIndicator, ProgressLabel, ProgressTrack } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { formatNumber, type Targets, type Totals } from "@/lib/nutrition"

type Macro = {
  key: string
  label: string
  value: number | null
  unknownCount: number
  target: number
  colorClass: string
}

export function MacrosCard({ totals, targets }: { totals: Totals; targets: Targets }) {
  const macros: Macro[] = [
    { key: "protein", label: "Protein", value: totals.protein, unknownCount: 0, target: targets.protein, colorClass: "bg-chart-1" },
    { key: "carbs", label: "Carbohydrates", value: totals.carbs, unknownCount: 0, target: targets.carbs, colorClass: "bg-chart-2" },
    { key: "fat", label: "Fat", value: totals.fat, unknownCount: 0, target: targets.fat, colorClass: "bg-chart-3" },
    {
      key: "fiber",
      label: "Fiber",
      value: totals.fiber.known,
      unknownCount: totals.fiber.unknownCount,
      target: targets.fiber,
      colorClass: "bg-chart-4",
    },
  ]

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Macronutrients</CardTitle>
        <CardDescription>Progress toward today&apos;s targets</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {macros.map((macro) => {
          const percent = macro.value === null ? 0 : Math.min((macro.value / macro.target) * 100, 100)
          const left = macro.value === null ? null : macro.target - macro.value
          return (
            <ProgressPrimitive.Root
              key={macro.key}
              value={percent}
              getAriaValueText={() =>
                macro.value === null ? `${macro.label} unknown` : `${macro.value} of ${macro.target} grams`
              }
              className="flex flex-wrap items-baseline gap-x-3 gap-y-2"
            >
              <ProgressLabel className="flex items-center gap-2 text-sm font-medium">
                <span className={cn("size-2 rounded-full", macro.colorClass)} aria-hidden="true" />
                {macro.label}
              </ProgressLabel>
              <span className="ml-auto text-sm tabular-nums text-muted-foreground">
                <span className="font-mono font-semibold text-foreground">
                  {macro.value === null ? "—" : formatNumber(macro.value)}
                </span>
                {` / ${macro.target} g`}
              </span>
              <ProgressTrack className="h-2.5 rounded-full">
                <ProgressIndicator className={cn("rounded-full", macro.colorClass)} />
              </ProgressTrack>
              <span className="text-xs text-muted-foreground">
                {left === null
                  ? "Not enough data"
                  : left > 0
                    ? `${formatNumber(left)} g to go`
                    : "Target reached"}
                {macro.unknownCount > 0 && ` · ${macro.unknownCount} item${macro.unknownCount > 1 ? "s" : ""} missing data`}
              </span>
            </ProgressPrimitive.Root>
          )
        })}
      </CardContent>
    </Card>
  )
}
