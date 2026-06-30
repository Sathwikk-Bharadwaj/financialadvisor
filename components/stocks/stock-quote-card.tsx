"use client"

import { useStockQuote } from "@/hooks/use-stock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StockQuoteCard({ symbol }: { symbol: string }) {
  const { quote, loading, error } = useStockQuote(symbol)

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>
  if (!quote) return <div className="text-center py-8">No data available</div>

  const isPositive = Number.parseFloat(quote.change) >= 0

  return (
    <Card>
      <CardHeader>
        <CardTitle>{symbol}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-3xl font-bold">₹{quote.price}</div>
          <div className={`text-lg ${isPositive ? "text-green-600" : "text-red-600"}`}>
            {isPositive ? "+" : ""}
            {quote.change} ({quote.changePercent})
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-600">High</div>
            <div className="font-semibold">₹{quote.high}</div>
          </div>
          <div>
            <div className="text-gray-600">Low</div>
            <div className="font-semibold">₹{quote.low}</div>
          </div>
          <div className="col-span-2">
            <div className="text-gray-600">Volume</div>
            <div className="font-semibold">{quote.volume}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
