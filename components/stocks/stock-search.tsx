"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const POPULAR_STOCKS = [
  { symbol: "AAPL", name: "Apple" },
  { symbol: "GOOGL", name: "Google" },
  { symbol: "MSFT", name: "Microsoft" },
  { symbol: "INFY", name: "Infosys" },
  { symbol: "TCS", name: "TCS" },
  { symbol: "RELIANCE", name: "Reliance" },
]

export function StockSearch({
  onSearch,
}: {
  onSearch: (symbol: string) => void
}) {
  const [symbol, setSymbol] = useState("")

  const handleSearch = () => {
    if (symbol.trim()) {
      onSearch(symbol.toUpperCase())
      setSymbol("")
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Enter stock symbol (e.g., AAPL)"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        <Button onClick={handleSearch}>Search</Button>
      </div>
      <div>
        <p className="text-sm text-gray-600 mb-2">Popular Stocks:</p>
        <div className="flex flex-wrap gap-2">
          {POPULAR_STOCKS.map((stock) => (
            <button
              key={stock.symbol}
              onClick={() => onSearch(stock.symbol)}
              className="px-3 py-1 bg-gray-200 text-gray-800 rounded text-sm hover:bg-gray-300"
            >
              {stock.symbol}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
