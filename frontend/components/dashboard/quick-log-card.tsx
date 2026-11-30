import { Camera, PenLine } from "lucide-react"
import type { LogMode } from "@/components/dashboard/log-food-sheet"

export function QuickLogCard({ onLogFood }: { onLogFood: (mode: LogMode) => void }) {
  return (
    <section aria-label="Log food" className="grid grid-cols-2 gap-3 md:hidden">
      <button
        type="button"
        onClick={() => onLogFood("photo")}
        className="flex flex-col items-start gap-3 rounded-3xl bg-primary p-4 text-left text-primary-foreground transition-transform active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span className="flex size-10 items-center justify-center rounded-2xl bg-primary-foreground/15">
          <Camera className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-semibold">Log with photo</span>
          <span className="block text-xs opacity-80">Snap your plate</span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => onLogFood("text")}
        className="flex flex-col items-start gap-3 rounded-3xl border bg-card p-4 text-left transition-transform active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <span className="flex size-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          <PenLine className="size-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-sm font-semibold">Describe a meal</span>
          <span className="block text-xs text-muted-foreground">Type what you ate</span>
        </span>
      </button>
    </section>
  )
}
