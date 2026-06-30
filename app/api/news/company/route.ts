import { getCompanyNews } from "@/lib/api/finnhub"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const symbol = searchParams.get("symbol")

  if (!symbol) {
    return Response.json({ error: "Symbol required" }, { status: 400 })
  }

  const news = await getCompanyNews(symbol)
  return Response.json({ news })
}
