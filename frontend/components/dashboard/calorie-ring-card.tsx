import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatNumber, type Totals } from "@/lib/nutrition"

const SIZE = 232
const STROKE = 16
const RADIUS = (SIZE - STROKE) / 2 - 6
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)

export function CalorieRingCard({ totals, target }: { totals: Totals; target: number }) {
  const consumed = totals.calories
  const remaining = target - consumed
  const isOver = remaining < 0
  const { low, high } = totals.calorieRange

  const consumedFraction = clamp(consumed / target)
  const lowFraction = clamp(low / target)
  const highFraction = clamp(high / target)

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Calories</CardTitle>
        <CardDescription>Estimated range reflects photo & text uncertainty</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative" style={{ width: SIZE, height: SIZE }}>
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="-rotate-90"
            role="img"
            aria-label={`${formatNumber(consumed)} of ${formatNumber(target)} calories consumed, estimated range ${formatNumber(low)} to ${formatNumber(high)}`}
          >
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              strokeWidth={STROKE}
              className="stroke-muted"
            />
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS + STROKE / 2 + 5}
              fill="none"
              strokeWidth={3}
              strokeLinecap="round"
              className="stroke-primary/35"
              strokeDasharray={`${(highFraction - lowFraction) * 2 * Math.PI * (RADIUS + STROKE / 2 + 5)} ${CIRCUMFERENCE * 2}`}
              strokeDashoffset={-lowFraction * 2 * Math.PI * (RADIUS + STROKE / 2 + 5)}
            />
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              strokeWidth={STROKE}
              strokeLinecap="round"
              className={isOver ? "stroke-warning" : "stroke-primary"}
              strokeDasharray={`${consumedFraction * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
              style={{ transition: "stroke-dasharray 600ms ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-5xl font-semibold tracking-tighter tabular-nums">
              {formatNumber(Math.abs(remaining))}
            </span>
            <span className="mt-1 text-sm text-muted-foreground">{isOver ? "kcal over" : "kcal remaining"}</span>
          </div>
        </div>

        <dl className="grid w-full grid-cols-3 divide-x rounded-2xl border bg-muted/40 text-center">
          <Stat label="Consumed" value={formatNumber(consumed)} />
          <Stat label="Target" value={formatNumber(target)} />
          <Stat label="Est. range" value={`${formatNumber(low)}–${formatNumber(high)}`} small />
        </dl>
      </CardContent>
    </Card>
  )
}

function Stat({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div className="flex flex-col gap-1 px-2 py-3">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className={small ? "font-mono text-sm font-semibold tabular-nums" : "font-mono text-lg font-semibold tabular-nums"}>
        {value}
      </dd>
    </div>
  )
}
