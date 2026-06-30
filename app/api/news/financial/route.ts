import { getFinancialNews } from "@/lib/api/finnhub"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = (searchParams.get("category") as any) || "general"

  const news = await getFinancialNews(category)
  return Response.json({ news })
}
