const API_KEY = "d574kkhr01qkvkatp1qgd574kkhr01qkvkatp1r0"
const BASE_URL = "https://finnhub.io/api/v1"

export interface FinancialNews {
  id: number
  headline: string
  summary: string
  source: string
  url: string
  image: string
  datetime: number
  category: string
}

export async function getFinancialNews(
  category: "general" | "forex" | "crypto" | "merger" = "general",
): Promise<FinancialNews[]> {
  try {
    const response = await fetch(`${BASE_URL}/news?category=${category}&token=${API_KEY}`)
    const data = await response.json()
    return (data || []).slice(0, 12)
  } catch (error) {
    console.error("[v0] Finnhub news error:", error)
    return []
  }
}

export async function getCompanyNews(symbol: string): Promise<FinancialNews[]> {
  try {
    const response = await fetch(`${BASE_URL}/company-news?symbol=${symbol}&token=${API_KEY}`)
    const data = await response.json()
    return (data || []).slice(0, 6)
  } catch (error) {
    console.error("[v0] Finnhub company news error:", error)
    return []
  }
}
