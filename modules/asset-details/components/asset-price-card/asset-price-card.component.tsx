interface AssetPriceCardProps {
  currentPrice: number
  priceChange24h?: number
  priceChangePercentage24h?: number
}

export function AssetPriceCard({ currentPrice, priceChange24h, priceChangePercentage24h }: AssetPriceCardProps) {
  const isPositive = (priceChangePercentage24h || 0) >= 0

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Current Price</p>
          <div className="text-5xl font-bold text-foreground">
            ${currentPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1 rounded-lg px-4 py-2 text-lg font-semibold ${
              isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
            }`}
          >
            <span>{isPositive ? "↑" : "↓"}</span>
            <span>{Math.abs(priceChangePercentage24h || 0).toFixed(2)}%</span>
          </div>
          <span className="text-sm text-muted-foreground">24h</span>
        </div>
      </div>

      {priceChange24h && (
        <div className="mt-4 text-sm text-muted-foreground">
          {isPositive ? "+" : ""}$
          {priceChange24h.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{" "}
          (24h)
        </div>
      )}
    </div>
  )
}
