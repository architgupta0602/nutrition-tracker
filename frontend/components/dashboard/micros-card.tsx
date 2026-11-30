import { CircleHelp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatNumber, type KnownTotal, type Targets, type Totals } from "@/lib/nutrition"
import { cn } from "@/lib/utils"

export function MicrosCard({ totals, targets }: { totals: Totals; targets: Targets }) {
  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Sugar & sodium</CardTitle>
        <CardDescription>Unrecorded values are excluded, never counted as zero</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <MicroTile label="Sugar" unit="g" total={totals.sugar} limit={targets.sugarLimit} />
        <MicroTile label="Sodium" unit="mg" total={totals.sodium} limit={targets.sodiumLimit} />
      </CardContent>
    </Card>
  )
}

function MicroTile({
  label,
  unit,
  total,
  limit,
}: {
  label: string
  unit: string
  total: KnownTotal
  limit: number
}) {
  const isUnknown = total.known === null
  const isPartial = !isUnknown && total.unknownCount > 0
  const overLimit = !isUnknown && (total.known ?? 0) > limit

  return (
    <div className="flex flex-col gap-2 rounded-2xl border bg-muted/40 p-4">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <p className="flex items-baseline gap-1">
        {isPartial && <span className="text-sm text-muted-foreground">≥</span>}
        <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">
          {isUnknown ? "Unknown" : formatNumber(total.known ?? 0)}
        </span>
        {!isUnknown && <span className="text-sm text-muted-foreground">{unit}</span>}
      </p>
      <p className={cn("text-xs", overLimit ? "text-warning" : "text-muted-foreground")}>
        {isUnknown
          ? "No recorded values yet"
          : overLimit
            ? `Above ${formatNumber(limit)} ${unit} guide`
            : `of ${formatNumber(limit)} ${unit} guide`}
      </p>
      {total.unknownCount > 0 && (
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          <CircleHelp className="size-3.5" aria-hidden="true" />
          {total.unknownCount} item{total.unknownCount > 1 ? "s" : ""} unrecorded
        </p>
      )}
    </div>
  )
}
