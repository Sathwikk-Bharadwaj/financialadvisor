"use client"

import { useState, useEffect } from "react"
import type { FinancialNews } from "@/lib/api/finnhub"

export function useFinancialNews(category: "general" | "forex" | "crypto" | "merger" = "general") {
  const [news, setNews] = useState<FinancialNews[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/news/financial?category=${category}`)
        const data = await response.json()
        setNews(data.news || [])
      } catch (err) {
        setError("Failed to fetch news")
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [category])

  return { news, loading, error }
}

export function useCompanyNews(symbol: string) {
  const [news, setNews] = useState<FinancialNews[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!symbol) return

    const fetchNews = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/news/company?symbol=${symbol}`)
        const data = await response.json()
        setNews(data.news || [])
      } catch (err) {
        setError("Failed to fetch company news")
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [symbol])

  return { news, loading, error }
}
