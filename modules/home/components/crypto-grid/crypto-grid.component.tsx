import { CryptoCard } from "../crypto-card"
import type { CryptoData } from "@/modules/shared/types"

interface CryptoGridProps {
  cryptos: CryptoData[]
  isFavorite: (id: string) => boolean
  onToggleFavorite: (id: string) => void
}

export function CryptoGrid({ cryptos, isFavorite, onToggleFavorite }: CryptoGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id}
          id={crypto.id}
          name={crypto.name}
          symbol={crypto.symbol}
          image={crypto.image}
          currentPrice={crypto.current_price}
          priceChange24h={crypto.price_change_percentage_24h}
          isFavorite={isFavorite(crypto.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
