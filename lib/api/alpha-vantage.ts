const API_KEY = "Z7ZFPMOY24VDI8C3"
const BASE_URL = "https://www.alphavantage.co/query"

export interface StockQuote {
  symbol: string
  price: string
  change: string
  changePercent: string
  high: string
  low: string
  volume: string
}

export interface TimeSeries {
  timestamp: string
  open: string
  high: string
  low: string
  close: string
  volume: string
}

export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
  try {
    const response = await fetch(`${BASE_URL}?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`)
    const data = await response.json()

    if (data["Global Quote"]) {
      const quote = data["Global Quote"]
      return {
        symbol: quote["01. symbol"],
        price: quote["05. price"],
        change: quote["09. change"],
        changePercent: quote["10. change percent"],
        high: quote["03. high"],
        low: quote["04. low"],
        volume: quote["06. volume"],
      }
    }
    return null
  } catch (error) {
    console.error("[v0] Alpha Vantage quote error:", error)
    return null
  }
}

export async function getStockTimeSeries(
  symbol: string,
  interval: "daily" | "weekly" | "monthly" = "daily",
): Promise<TimeSeries[] | null> {
  try {
    let func = "TIME_SERIES_DAILY"
    if (interval === "weekly") func = "TIME_SERIES_WEEKLY"
    if (interval === "monthly") func = "TIME_SERIES_MONTHLY"

    const response = await fetch(`${BASE_URL}?function=${func}&symbol=${symbol}&apikey=${API_KEY}`)
    const data = await response.json()

    const tsKey =
      interval === "daily"
        ? "Time Series (Daily)"
        : interval === "weekly"
          ? "Weekly Time Series"
          : "Monthly Time Series"

    if (data[tsKey]) {
      return Object.entries(data[tsKey])
        .slice(0, 60)
        .map(([timestamp, values]: [string, any]) => ({
          timestamp,
          open: values["1. open"],
          high: values["2. high"],
          low: values["3. low"],
          close: values["4. close"],
          volume: values["5. volume"],
        }))
    }
    return null
  } catch (error) {
    console.error("[v0] Alpha Vantage timeseries error:", error)
    return null
  }
}
