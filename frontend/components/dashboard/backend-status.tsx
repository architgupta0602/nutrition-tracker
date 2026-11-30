"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export function BackendStatus() {
  const [status, setStatus] = useState<"checking" | "connected" | "unavailable">("checking")
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setStatus("checking")
    fetch("/api/health", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Backend unavailable")
        const body = await response.json()
        if (body.status !== "ok") throw new Error("Unexpected response")
        setStatus("connected")
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("unavailable")
      })
    return () => controller.abort()
  }, [attempt])

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3 text-sm">
      <div role="status" aria-live="polite">
        <p className="font-medium">
          {status === "checking" ? "Checking FastAPI connection…" :
            status === "connected" ? "FastAPI connected" : "FastAPI unavailable"}
        </p>
        <p className="text-muted-foreground">
          Demo meals stay in this tab. Refreshing resets all changes.
        </p>
      </div>
      <Button variant="outline" size="sm" disabled={status === "checking"}
        onClick={() => setAttempt((value) => value + 1)}>
        Check connection
      </Button>
    </div>
  )
}
