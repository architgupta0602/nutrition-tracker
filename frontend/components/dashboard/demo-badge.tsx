import { FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-1 text-xs font-medium text-foreground",
        className,
      )}
      title="All values shown are demonstration data, not real records."
    >
      <FlaskConical className="size-3.5 text-warning" aria-hidden="true" />
      Demo data
    </span>
  )
}
