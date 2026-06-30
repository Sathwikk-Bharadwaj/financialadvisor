"use client"

import { useState } from "react"
import { useStockTimeSeries } from "@/hooks/use-stock-data"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function StockChart({ symbol }: { symbol: string }) {
  const [interval, setInterval] = useState<"daily" | "weekly" | "monthly">("daily")
  const { timeSeries, loading, error } = useStockTimeSeries(symbol, interval)

  if (loading) return <div className="text-center py-8">Loading chart...</div>
  if (error) return <div className="text-center text-red-500 py-8">{error}</div>
  if (!timeSeries || timeSeries.length === 0) return <div className="text-center py-8">No data</div>

  const chartData = timeSeries.reverse().map((d) => ({
    timestamp: d.timestamp,
    close: Number.parseFloat(d.close),
  }))

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Price Chart</CardTitle>
        <div className="flex gap-2">
          {(["daily", "weekly", "monthly"] as const).map((int) => (
            <button
              key={int}
              onClick={() => setInterval(int)}
              className={`px-3 py-1 rounded text-sm ${
                interval === int ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {int.charAt(0).toUpperCase() + int.slice(1)}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="timestamp" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="close" stroke="#3b82f6" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
