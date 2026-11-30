"use client"

import { MoonStar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"

type NewDaySheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentLabel: string
  onConfirm: () => void
}

export function NewDaySheet({ open, onOpenChange, currentLabel, onConfirm }: NewDaySheetProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={isDesktop ? "right" : "bottom"}
        className={cn("gap-0", isDesktop ? "w-full sm:max-w-md" : "rounded-t-3xl")}
      >
        <SheetHeader className="px-6 pt-6">
          <span className="mb-2 flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <MoonStar className="size-5" aria-hidden="true" />
          </span>
          <SheetTitle className="text-xl font-semibold tracking-tight">Start a new waking day?</SheetTitle>
          <SheetDescription className="leading-relaxed">
            In this demo, {currentLabel} moves into the chart in this tab and the food log is cleared.
            Nothing is saved to a database; refreshing restores the example data.
          </SheetDescription>
        </SheetHeader>
        <div className="flex gap-3 px-6 pt-6 pb-8">
          <Button variant="outline" size="lg" className="h-11 flex-1 rounded-xl" onClick={() => onOpenChange(false)}>
            Not yet
          </Button>
          <Button size="lg" className="h-11 flex-1 rounded-xl" onClick={onConfirm}>
            Start new day
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
