"use client"

import { NewsGrid } from "@/components/financial-news/news-grid"

export default function FinancialNewsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Financial News</h1>
          <p className="text-slate-600">Latest news across markets, forex, crypto, and M&A</p>
        </div>

        <NewsGrid />
      </div>
    </div>
  )
}
