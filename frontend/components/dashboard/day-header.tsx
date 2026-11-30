import { Camera, MoonStar, PenLine, Sunrise } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { WakingDay } from "@/lib/nutrition"

type DayHeaderProps = {
  wakingDay: WakingDay
  onStartNewDay: () => void
  onLogFood: (mode: "photo" | "text") => void
}

export function DayHeader({ wakingDay, onStartNewDay, onLogFood }: DayHeaderProps) {
  return (
    <section aria-labelledby="today-heading" className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-sm font-medium text-primary">
          <Sunrise className="size-4" aria-hidden="true" />
          Waking day · started {wakingDay.startedAt}
        </p>
        <h1 id="today-heading" className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
          {wakingDay.label}
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Your day runs from when you wake until you sleep — not midnight.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="lg" className="h-10 rounded-xl px-4" onClick={onStartNewDay}>
          <MoonStar className="size-4" aria-hidden="true" />
          Start new day
        </Button>
        <div className="hidden items-center gap-2 md:flex">
          <Button size="lg" className="h-10 rounded-xl px-4" onClick={() => onLogFood("photo")}>
            <Camera className="size-4" aria-hidden="true" />
            Log with photo
          </Button>
          <Button variant="secondary" size="lg" className="h-10 rounded-xl px-4" onClick={() => onLogFood("text")}>
            <PenLine className="size-4" aria-hidden="true" />
            Describe a meal
          </Button>
        </div>
      </div>
    </section>
  )
}
