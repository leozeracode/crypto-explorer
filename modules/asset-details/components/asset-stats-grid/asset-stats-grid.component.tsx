import { StatCard } from "../stat-card"
import type { CryptoDetailData } from "@/modules/shared/types"

interface AssetStatsGridProps {
  crypto: CryptoDetailData
}

export function AssetStatsGrid({ crypto }: AssetStatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StatCard label="Market Cap" value={`$${(crypto.market_cap / 1e9).toFixed(2)}B`} />
      <StatCard label="24h Volume" value={`$${(crypto.total_volume / 1e9).toFixed(2)}B`} />
      {crypto.high_24h && <StatCard label="24h High" value={`$${crypto.high_24h.toLocaleString()}`} />}
      {crypto.low_24h && <StatCard label="24h Low" value={`$${crypto.low_24h.toLocaleString()}`} />}
      {crypto.circulating_supply && (
        <StatCard
          label="Circulating Supply"
          value={`${(crypto.circulating_supply / 1e6).toFixed(2)}M ${crypto.symbol.toUpperCase()}`}
        />
      )}
      {crypto.max_supply && (
        <StatCard
          label="Max Supply"
          value={`${(crypto.max_supply / 1e6).toFixed(2)}M ${crypto.symbol.toUpperCase()}`}
        />
      )}
      {crypto.ath && <StatCard label="All-Time High" value={`$${crypto.ath.toLocaleString()}`} />}
      {crypto.atl && <StatCard label="All-Time Low" value={`$${crypto.atl.toLocaleString()}`} />}
    </div>
  )
}
