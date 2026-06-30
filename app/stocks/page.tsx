"use client"

import { useState } from "react"
import { StockSearch } from "@/components/stocks/stock-search"
import { StockQuoteCard } from "@/components/stocks/stock-quote-card"
import { StockChart } from "@/components/stocks/stock-chart"
import { useCompanyNews } from "@/hooks/use-financial-news"
import { NewsCard } from "@/components/financial-news/news-card"

export default function StocksPage() {
  const [selectedStock, setSelectedStock] = useState("AAPL")
  const { news } = useCompanyNews(selectedStock)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Stock Market</h1>
          <p className="text-slate-600">Track stocks, prices, and market news</p>
        </div>

        <StockSearch onSearch={setSelectedStock} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <StockChart symbol={selectedStock} />
          </div>
          <div>
            <StockQuoteCard symbol={selectedStock} />
          </div>
        </div>

        {news.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{selectedStock} News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {news.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
