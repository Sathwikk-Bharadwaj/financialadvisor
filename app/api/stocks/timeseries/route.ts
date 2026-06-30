import { getStockTimeSeries } from "@/lib/api/alpha-vantage"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const symbol = searchParams.get("symbol")
  const interval = (searchParams.get("interval") as any) || "daily"

  if (!symbol) {
    return Response.json({ error: "Symbol required" }, { status: 400 })
  }

  const timeSeries = await getStockTimeSeries(symbol, interval)
  return Response.json({ timeSeries })
}
