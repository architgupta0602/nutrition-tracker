import { NextResponse } from "next/server"

export async function GET() {
  try {
    const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:8000"
    const response = await fetch(`${backendUrl.replace(/\/$/, "")}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error("Backend health check failed")
    const body = await response.json()
    if (body.status !== "ok" || body.service !== "nutrition-tracker-api") {
      throw new Error("Unexpected backend response")
    }
    return NextResponse.json(body, { headers: { "Cache-Control": "no-store" } })
  } catch {
    return NextResponse.json(
      { status: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    )
  }
}
