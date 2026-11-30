"use client"

import { CalendarDays, Leaf, Plus, Sun, TrendingUp, User } from "lucide-react"
import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { DemoBadge } from "@/components/dashboard/demo-badge"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { label: "Today", icon: Sun, href: "#", active: true },
  { label: "History", icon: CalendarDays, href: "#", active: false },
  { label: "Trends", icon: TrendingUp, href: "#", active: false },
  { label: "Profile", icon: User, href: "#", active: false },
]

function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Leaf className="size-[18px]" aria-hidden="true" />
      </span>
      <span className="text-lg font-semibold tracking-tight">Fuel</span>
    </div>
  )
}

export function AppShell({ children, onLogFood }: { children: ReactNode; onLogFood: () => void }) {
  return (
    <div className="min-h-dvh bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r bg-sidebar px-4 py-6 md:flex">
        <div className="px-2">
          <Brand />
        </div>

        <Button size="lg" className="mt-8 h-11 w-full rounded-xl text-sm font-semibold" onClick={onLogFood}>
          <Plus className="size-4" aria-hidden="true" />
          Log food
        </Button>

        <nav aria-label="Primary" className="mt-6">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-disabled={!item.active}
                  title={item.active ? "Today" : `${item.label} is planned`}
                  onClick={(event) => { if (!item.active) event.preventDefault() }}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    item.active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                  )}
                >
                  <item.icon className="size-[18px]" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex items-center justify-between gap-2 rounded-xl border bg-card px-3 py-2.5">
          <DemoBadge />
          <ThemeToggle />
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-background/85 px-5 py-3 backdrop-blur-md md:hidden">
        <Brand />
        <div className="flex items-center gap-1">
          <DemoBadge />
          <ThemeToggle />
        </div>
      </header>

      <main className="pb-32 md:pb-12 md:pl-64">{children}</main>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 items-end px-2 pt-2 pb-2">
          {NAV_ITEMS.slice(0, 2).map((item) => (
            <MobileNavItem key={item.label} {...item} />
          ))}
          <li className="flex justify-center">
            <button
              type="button"
              onClick={onLogFood}
              className="-mt-7 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 ring-4 ring-background transition-transform active:scale-95 focus-visible:ring-ring focus-visible:outline-none"
              aria-label="Log food"
            >
              <Plus className="size-6" aria-hidden="true" />
            </button>
          </li>
          {NAV_ITEMS.slice(2).map((item) => (
            <MobileNavItem key={item.label} {...item} />
          ))}
        </ul>
      </nav>
    </div>
  )
}

function MobileNavItem({
  label,
  icon: Icon,
  href,
  active,
}: (typeof NAV_ITEMS)[number]) {
  return (
    <li>
      <a
        href={href}
        aria-disabled={!active}
        title={active ? "Today" : `${label} is planned`}
        onClick={(event) => { if (!active) event.preventDefault() }}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex flex-col items-center gap-1 rounded-lg py-1 text-[11px] font-medium",
          active ? "text-primary" : "text-muted-foreground",
        )}
      >
        <Icon className="size-5" aria-hidden="true" />
        {label}
      </a>
    </li>
  )
}
