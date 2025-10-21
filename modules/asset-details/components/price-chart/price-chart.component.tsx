"use client"

import { useState, useEffect } from "react"
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

type TimeRange = "1" | "7" | "30" | "90" | "365"

interface ChartData {
  prices: [number, number][]
}

interface PriceChartProps {
  cryptoId: string
}

export function PriceChart({ cryptoId }: PriceChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("7")
  const [chartData, setChartData] = useState<{ time: string; price: number }[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRateLimit, setIsRateLimit] = useState(false)

  const timeRanges: { value: TimeRange; label: string }[] = [
    { value: "1", label: "24H" },
    { value: "7", label: "7D" },
    { value: "30", label: "30D" },
    { value: "90", label: "90D" },
    { value: "365", label: "1Y" },
  ]

  const fetchChartData = async () => {
    try {
      setLoading(true)
      setError(null)
      setIsRateLimit(false)
      const response = await fetch(`/api/crypto/${cryptoId}/chart?days=${timeRange}`)

      if (!response.ok) {
        const errorData = await response.json()
        setIsRateLimit(errorData.isRateLimit || false)
        throw new Error(errorData.error || "Failed to fetch chart data")
      }

      const data: ChartData = await response.json()

      const formattedData = data.prices.map(([timestamp, price]) => ({
        time: new Date(timestamp).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          ...(timeRange === "365" && { year: "2-digit" }),
        }),
        price: price,
      }))

      setChartData(formattedData)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchChartData()
  }, [cryptoId, timeRange])

  const isPositive = chartData.length > 1 && chartData[chartData.length - 1].price > chartData[0].price

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Price Chart</h2>

        <div className="flex gap-2">
          {timeRanges.map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                timeRange === range.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex h-[400px] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      )}

      {error && (
        <div className="flex h-[400px] flex-col items-center justify-center gap-4 text-center px-4">
          <div className="rounded-full bg-destructive/10 p-4">
            <svg className="h-8 w-8 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground mb-2">
              {isRateLimit ? "Rate Limit Reached" : "Unable to Load Chart"}
            </p>
            <p className="text-sm text-muted-foreground max-w-md">
              {isRateLimit
                ? "We've hit the API rate limit. The chart will be available again in a few moments."
                : error}
            </p>
          </div>
          {!isRateLimit && (
            <button
              onClick={fetchChartData}
              className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {!loading && !error && chartData.length > 0 && (
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
              }}
              formatter={(value: number) => [
                `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                "Price",
              ]}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isPositive ? "#10b981" : "#ef4444"}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorPrice)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
