"use client"

import { useState, useEffect } from "react"
import type { StockQuote, TimeSeries } from "@/lib/api/alpha-vantage"

export function useStockQuote(symbol: string) {
  const [quote, setQuote] = useState<StockQuote | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!symbol) return

    const fetchQuote = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/stocks/quote?symbol=${symbol}`)
        const data = await response.json()
        setQuote(data.quote || null)
      } catch (err) {
        setError("Failed to fetch stock quote")
      } finally {
        setLoading(false)
      }
    }

    fetchQuote()
  }, [symbol])

  return { quote, loading, error }
}

export function useStockTimeSeries(symbol: string, interval: "daily" | "weekly" | "monthly" = "daily") {
  const [timeSeries, setTimeSeries] = useState<TimeSeries[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!symbol) return

    const fetchTimeSeries = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`/api/stocks/timeseries?symbol=${symbol}&interval=${interval}`)
        const data = await response.json()
        setTimeSeries(data.timeSeries || null)
      } catch (err) {
        setError("Failed to fetch stock data")
      } finally {
        setLoading(false)
      }
    }

    fetchTimeSeries()
  }, [symbol, interval])

  return { timeSeries, loading, error }
}
