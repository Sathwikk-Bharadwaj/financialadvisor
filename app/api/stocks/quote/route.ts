import { getStockQuote } from "@/lib/api/alpha-vantage"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const symbol = searchParams.get("symbol")

  if (!symbol) {
    return Response.json({ error: "Symbol required" }, { status: 400 })
  }

  const quote = await getStockQuote(symbol)
  return Response.json({ quote })
}
