"use client"

import { useState } from "react"
import { useFinancialNews } from "@/hooks/use-financial-news"
import { NewsCard } from "./news-card"
import { Button } from "@/components/ui/button"

const CATEGORIES = [
  { id: "general", label: "General" },
  { id: "forex", label: "Forex" },
  { id: "crypto", label: "Crypto" },
  { id: "merger", label: "M&A" },
]

export function NewsGrid() {
  const [category, setCategory] = useState<"general" | "forex" | "crypto" | "merger">("general")
  const { news, loading } = useFinancialNews(category)

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            onClick={() => setCategory(cat.id as any)}
            variant={category === cat.id ? "default" : "outline"}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-8">Loading news...</div>
      ) : news.length === 0 ? (
        <div className="text-center py-8 text-gray-600">No news available</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {news.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  )
}
