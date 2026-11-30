"use client"

import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, type ChartConfig } from "@/components/ui/chart"
import { formatNumber, type DayRecord } from "@/lib/nutrition"
import { cn } from "@/lib/utils"

const chartConfig = {
  calories: { label: "Calories", color: "var(--chart-1)" },
} satisfies ChartConfig

type ChartDatum = DayRecord & { barValue: number }

type BarShapeProps = {
  x: number
  y: number
  width: number
  height: number
  background?: { y: number; height: number }
  payload: ChartDatum
}

function DayBar({ x, y, width, height, background, payload }: BarShapeProps) {
  const radius = Math.min(8, width / 2)
  const baseline = y + height

  if (payload.status === "missing") {
    const top = background?.y ?? y
    const fullHeight = background?.height ?? height
    return (
      <g>
        <rect
          x={x + 1}
          y={top + 1}
          width={width - 2}
          height={fullHeight - 2}
          rx={radius}
          fill="none"
          stroke="var(--muted-foreground)"
          strokeOpacity={0.45}
          strokeDasharray="4 4"
        />
        <text
          x={x + width / 2}
          y={top + fullHeight / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={16}
          fill="var(--muted-foreground)"
        >
          ?
        </text>
      </g>
    )
  }

  if (payload.status === "zero") {
    return (
      <g>
        <rect x={x} y={baseline - 3} width={width} height={3} rx={1.5} fill="var(--foreground)" />
        <text
          x={x + width / 2}
          y={baseline - 10}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill="var(--foreground)"
        >
          0
        </text>
      </g>
    )
  }

  const isToday = payload.status === "in-progress"
  return (
    <path
      d={`M${x},${baseline} L${x},${y + radius} Q${x},${y} ${x + radius},${y} L${x + width - radius},${y} Q${x + width},${y} ${x + width},${y + radius} L${x + width},${baseline} Z`}
      fill="var(--color-calories)"
      fillOpacity={isToday ? 0.45 : 1}
      stroke={isToday ? "var(--color-calories)" : "none"}
      strokeWidth={isToday ? 1.5 : 0}
      strokeDasharray={isToday ? "3 3" : undefined}
    />
  )
}

function describeDay(day: DayRecord) {
  switch (day.status) {
    case "missing":
      return "No record — nothing was logged"
    case "zero":
      return "0 kcal — logged as zero intake"
    case "in-progress":
      return `${formatNumber(day.calories ?? 0)} kcal so far — in progress`
    default:
      return `${formatNumber(day.calories ?? 0)} kcal`
  }
}

export function WeeklyChartCard({ days, target }: { days: DayRecord[]; target: number }) {
  const data: ChartDatum[] = days.map((day) => ({
    ...day,
    barValue: day.status === "missing" ? 0 : (day.calories ?? 0),
  }))

  const completeDays = days.filter((day) => day.status === "logged" || day.status === "zero")
  const recordedCount = days.filter((day) => day.status !== "missing").length
  const average =
    completeDays.length > 0
      ? completeDays.reduce((total, day) => total + (day.calories ?? 0), 0) / completeDays.length
      : null
  const yMax = Math.max(target * 1.15, ...days.map((day) => day.calories ?? 0)) 

  return (
    <Card className="rounded-3xl">
      <CardHeader>
        <CardTitle className="text-base">Last 7 waking days</CardTitle>
        <CardDescription>Missing records are shown separately from zero intake</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border bg-muted/40 px-4 py-3">
            <dt className="text-xs text-muted-foreground">Avg, complete days</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums">
              {average === null ? "—" : formatNumber(average)}
              <span className="ml-1 font-sans text-xs font-normal text-muted-foreground">kcal</span>
            </dd>
          </div>
          <div className="rounded-2xl border bg-muted/40 px-4 py-3">
            <dt className="text-xs text-muted-foreground">Days recorded</dt>
            <dd className="mt-1 font-mono text-xl font-semibold tabular-nums">
              {recordedCount}
              <span className="font-sans text-xs font-normal text-muted-foreground"> of {days.length}</span>
            </dd>
          </div>
        </dl>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-56 w-full"
          role="img"
          aria-label={`Calories for the last ${days.length} waking days. ${days
            .map((day) => `${day.weekday} ${day.date}: ${describeDay(day)}`)
            .join(". ")}`}
        >
          <BarChart data={data} margin={{ top: 16, right: 4, left: 0, bottom: 0 }} barCategoryGap="22%">
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="weekday" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
              domain={[0, Math.ceil(yMax / 500) * 500]}
              tickLine={false}
              axisLine={false}
              tickMargin={4}
              width={40}
              tickFormatter={(value: number) => (value === 0 ? "0" : `${value / 1000}k`)}
            />
            <ReferenceLine
              y={target}
              stroke="var(--primary)"
              strokeOpacity={0.6}
              strokeDasharray="6 4"
              label={{ value: "Target", position: "insideTopRight", fontSize: 11, fill: "var(--muted-foreground)" }}
            />
            <ChartTooltip
              cursor={{ fill: "var(--muted)", opacity: 0.6 }}
              content={({ active, payload }) => {
                const day = payload?.[0]?.payload as ChartDatum | undefined
                if (!active || !day) return null
                return (
                  <div className="rounded-xl border bg-popover px-3 py-2 text-xs shadow-md">
                    <p className="font-medium">
                      {day.weekday}, {day.date}
                    </p>
                    <p className="text-muted-foreground">{describeDay(day)}</p>
                  </div>
                )
              }}
            />
            <Bar
              dataKey="barValue"
              background={{ fill: "transparent" }}
              isAnimationActive={false}
              shape={(props: unknown) => <DayBar {...(props as BarShapeProps)} />}
            />
          </BarChart>
        </ChartContainer>

        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground" aria-label="Chart legend">
          <LegendItem swatch="bg-chart-1" label="Logged" />
          <LegendItem swatch="bg-chart-1/45 outline-dashed outline-1 outline-chart-1" label="Today, in progress" />
          <LegendItem swatch="h-[3px] bg-foreground" label="Logged as 0 kcal" />
          <LegendItem swatch="border border-dashed border-muted-foreground/60 bg-transparent" label="No record" />
        </ul>
      </CardContent>
    </Card>
  )
}

function LegendItem({ swatch, label }: { swatch: string; label: string }) {
  return (
    <li className="flex items-center gap-1.5">
      <span className={cn("inline-block h-2.5 w-3.5 rounded-[3px]", swatch)} aria-hidden="true" />
      {label}
    </li>
  )
}
