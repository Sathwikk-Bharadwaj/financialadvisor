"use client"

import type { FinancialNews } from "@/lib/api/finnhub"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function NewsCard({ article }: { article: FinancialNews }) {
  const date = new Date(article.datetime * 1000).toLocaleDateString()

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="line-clamp-2 text-base">{article.headline}</CardTitle>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-gray-500">{article.source}</span>
          <span className="text-xs text-gray-500">{date}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {article.image && (
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.headline}
            className="w-full h-40 object-cover rounded"
          />
        )}
        <p className="text-sm text-gray-700 line-clamp-3">{article.summary}</p>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 text-sm font-semibold hover:underline"
        >
          Read More →
        </a>
      </CardContent>
    </Card>
  )
}
