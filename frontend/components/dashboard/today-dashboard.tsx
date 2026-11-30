"use client"

import { useMemo, useState } from "react"
import { AppShell } from "@/components/dashboard/app-shell"
import { BackendStatus } from "@/components/dashboard/backend-status"
import { CalorieRingCard } from "@/components/dashboard/calorie-ring-card"
import { DayHeader } from "@/components/dashboard/day-header"
import { EditEntrySheet } from "@/components/dashboard/edit-entry-sheet"
import { FoodLog } from "@/components/dashboard/food-log"
import { LogFoodSheet, type LogMode } from "@/components/dashboard/log-food-sheet"
import { MacrosCard } from "@/components/dashboard/macros-card"
import { MicrosCard } from "@/components/dashboard/micros-card"
import { NewDaySheet } from "@/components/dashboard/new-day-sheet"
import { QuickLogCard } from "@/components/dashboard/quick-log-card"
import { WeeklyChartCard } from "@/components/dashboard/weekly-chart-card"
import { DEMO_ENTRIES, DEMO_PREVIOUS_DAYS, DEMO_TARGETS, DEMO_WAKING_DAY } from "@/lib/demo-data"
import { computeTotals, type DayRecord, type FoodEntry, type MealType, type WakingDay } from "@/lib/nutrition"

export function TodayDashboard() {
  const [entries, setEntries] = useState<FoodEntry[]>(DEMO_ENTRIES)
  const [wakingDay, setWakingDay] = useState<WakingDay>(DEMO_WAKING_DAY)
  const [previousDays, setPreviousDays] = useState<DayRecord[]>(DEMO_PREVIOUS_DAYS)
  const [recentlyDeleted, setRecentlyDeleted] = useState<{ entry: FoodEntry; index: number } | null>(null)

  const [logOpen, setLogOpen] = useState(false)
  const [logMode, setLogMode] = useState<LogMode>("photo")
  const [logMeal, setLogMeal] = useState<MealType>("dinner")
  const [editing, setEditing] = useState<FoodEntry | null>(null)
  const [newDayOpen, setNewDayOpen] = useState(false)

  const totals = useMemo(() => computeTotals(entries), [entries])

  const weekDays: DayRecord[] = [
    ...previousDays,
    {
      key: wakingDay.startedAtDate,
      weekday: "Today",
      date: wakingDay.label,
      calories: totals.calories,
      status: "in-progress",
    },
  ]

  function openLog(mode: LogMode = "photo", meal?: MealType) {
    setLogMode(mode)
    if (meal) setLogMeal(meal)
    setLogOpen(true)
  }

  function handleDelete(entry: FoodEntry) {
    setEntries((current) => {
      const index = current.findIndex((item) => item.id === entry.id)
      setRecentlyDeleted({ entry, index })
      return current.filter((item) => item.id !== entry.id)
    })
  }

  function handleUndoDelete() {
    if (!recentlyDeleted) return
    setEntries((current) => {
      const next = [...current]
      next.splice(recentlyDeleted.index, 0, recentlyDeleted.entry)
      return next
    })
    setRecentlyDeleted(null)
  }

  function handleSave(updated: FoodEntry) {
    setEntries((current) => current.map((item) => (item.id === updated.id ? updated : item)))
    setEditing(null)
  }

  function handleStartNewDay() {
    const closedDay: DayRecord = {
      key: wakingDay.startedAtDate,
      weekday: wakingDay.label.split(",")[0] ?? "Prev",
      date: wakingDay.label.split(", ")[1] ?? wakingDay.label,
      calories: entries.length > 0 ? totals.calories : null,
      status: entries.length > 0 ? "in-progress" : "missing",
    }
    const now = new Date()
    setPreviousDays((current) => [...current.slice(1), closedDay])
    setWakingDay({
      label: "New waking day",
      startedAt: now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" }),
      startedAtDate: now.toISOString(),
    })
    setEntries([])
    setRecentlyDeleted(null)
    setNewDayOpen(false)
  }

  return (
    <AppShell onLogFood={() => openLog("photo")}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-6 md:gap-8 md:px-10 md:pt-10">
        <DayHeader wakingDay={wakingDay} onStartNewDay={() => setNewDayOpen(true)} onLogFood={openLog} />
        <BackendStatus />

        <QuickLogCard onLogFood={openLog} />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <CalorieRingCard totals={totals} target={DEMO_TARGETS.calories} />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <MacrosCard totals={totals} targets={DEMO_TARGETS} />
            <MicrosCard totals={totals} targets={DEMO_TARGETS} />
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FoodLog
              entries={entries}
              recentlyDeleted={recentlyDeleted?.entry ?? null}
              onUndoDelete={handleUndoDelete}
              onAdd={(meal) => openLog("text", meal)}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
          </div>
          <div className="lg:sticky lg:top-10 lg:col-span-5">
            <WeeklyChartCard days={weekDays} target={DEMO_TARGETS.calories} />
          </div>
        </div>

        <p className="pb-4 text-center text-xs text-muted-foreground">
          All values on this page are demonstration data and do not reflect real intake.
        </p>
      </div>

      <LogFoodSheet
        open={logOpen}
        onOpenChange={setLogOpen}
        mode={logMode}
        onModeChange={setLogMode}
        meal={logMeal}
        onMealChange={setLogMeal}
      />
      <EditEntrySheet entry={editing} onOpenChange={(open) => !open && setEditing(null)} onSave={handleSave} />
      <NewDaySheet
        open={newDayOpen}
        onOpenChange={setNewDayOpen}
        currentLabel={wakingDay.label}
        onConfirm={handleStartNewDay}
      />
    </AppShell>
  )
}
