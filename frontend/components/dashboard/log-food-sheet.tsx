"use client"

import { Camera, ImagePlus, Info, PenLine, X } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { useMediaQuery } from "@/hooks/use-media-query"
import { MEAL_LABELS, MEAL_ORDER, type MealType } from "@/lib/nutrition"
import { cn } from "@/lib/utils"

export type LogMode = "photo" | "text"

type LogFoodSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: LogMode
  onModeChange: (mode: LogMode) => void
  meal: MealType
  onMealChange: (meal: MealType) => void
}

export function LogFoodSheet({ open, onOpenChange, mode, onModeChange, meal, onMealChange }: LogFoodSheetProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [description, setDescription] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const fileId = useId()
  const textId = useId()

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl)
    }
  }, [photoUrl])

  const canSubmit = mode === "photo" ? photoUrl !== null : description.trim().length > 0

  function handleOpenChange(next: boolean) {
    if (!next) {
      setSubmitted(false)
      setPhotoUrl(null)
      setDescription("")
    }
    onOpenChange(next)
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side={isDesktop ? "right" : "bottom"}
        className={cn(
          "gap-0 overflow-y-auto",
          isDesktop ? "w-full sm:max-w-md" : "max-h-[92dvh] rounded-t-3xl",
        )}
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-xl font-semibold tracking-tight">Log food</SheetTitle>
          <SheetDescription>Preview a photo or describe a meal. AI estimation is planned and nothing is uploaded or saved in this demo.</SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 px-6 pt-4 pb-8">
          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 text-sm font-medium">Meal</legend>
            <div className="flex flex-wrap gap-2">
              {MEAL_ORDER.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={meal === option}
                  onClick={() => onMealChange(option)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    meal === option
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  {MEAL_LABELS[option]}
                </button>
              ))}
            </div>
          </fieldset>

          <Tabs value={mode} onValueChange={(value) => onModeChange(value as LogMode)} className="gap-4">
            <TabsList className="h-11 w-full rounded-xl">
              <TabsTrigger value="photo" className="rounded-lg">
                <Camera aria-hidden="true" />
                Photo
              </TabsTrigger>
              <TabsTrigger value="text" className="rounded-lg">
                <PenLine aria-hidden="true" />
                Text
              </TabsTrigger>
            </TabsList>

            <TabsContent value="photo">
              {photoUrl ? (
                <div className="relative overflow-hidden rounded-2xl border">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                  <img src={photoUrl} alt="Selected meal photo preview" className="aspect-[4/3] w-full object-cover" />
                  <Button
                    variant="secondary"
                    size="icon-sm"
                    className="absolute top-3 right-3 rounded-full"
                    onClick={() => setPhotoUrl(null)}
                    aria-label="Remove photo"
                  >
                    <X aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <label
                  htmlFor={fileId}
                  className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed bg-muted/40 text-center transition-colors hover:border-primary/50 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <ImagePlus className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium">Take or choose a photo</span>
                  <span className="text-xs text-muted-foreground">Include the whole plate for a better estimate</span>
                  <input
                    id={fileId}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      if (file) setPhotoUrl(URL.createObjectURL(file))
                      setSubmitted(false)
                    }}
                  />
                </label>
              )}
            </TabsContent>

            <TabsContent value="text" className="flex flex-col gap-2">
              <Label htmlFor={textId}>What did you eat?</Label>
              <Textarea
                id={textId}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value)
                  setSubmitted(false)
                }}
                placeholder="e.g. Two slices of sourdough toast with avocado and a poached egg"
                className="min-h-32 rounded-xl"
              />
              <p className="text-xs text-muted-foreground">Portion sizes and brands help improve confidence.</p>
            </TabsContent>
          </Tabs>

          {submitted && (
            <p role="status" className="flex gap-2 rounded-2xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm">
              <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
              Demo mode: nutrition estimation isn&apos;t connected yet, so nothing was added to your log.
            </p>
          )}

          <Button size="lg" className="h-12 rounded-xl text-sm font-semibold" disabled={!canSubmit} onClick={() => setSubmitted(true)}>
            Estimate nutrition
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
