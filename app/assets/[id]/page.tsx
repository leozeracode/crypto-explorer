"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { CryptoDetailData } from "@/modules/shared/types"
import { useFavoritesStore } from "@/modules/shared/stores"
import { ErrorState } from "@/modules/shared/components"
import {
  AssetHeader,
  AssetPriceCard,
  AssetStatsGrid,
  AssetDescription,
  DetailSkeleton,
  PriceChart,
} from "@/modules/asset-details/components"

export default function AssetDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params
  const [crypto, setCrypto] = useState<CryptoDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { isFavorite, toggleFavorite } = useFavoritesStore()

  const fetchCryptoDetails = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`/api/crypto/${id}`)

      if (!response.ok) {
        throw new Error("Failed to fetch crypto details")
      }

      const data = await response.json()
      setCrypto(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCryptoDetails()
  }, [id])

  if (loading) {
    return <DetailSkeleton />
  }

  if (error || !crypto) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
          <ErrorState
            title="Failed to load cryptocurrency"
            message={error || "Crypto not found"}
            onRetry={fetchCryptoDetails}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <AssetHeader
          name={crypto.name}
          symbol={crypto.symbol}
          image={crypto.image}
          marketCapRank={crypto.market_cap_rank}
          isFavorite={isFavorite(crypto.id)}
          onToggleFavorite={() => toggleFavorite(crypto.id)}
        />

        <div className="mt-8 space-y-8">
          <AssetPriceCard
            currentPrice={crypto.current_price}
            priceChange24h={crypto.price_change_24h}
            priceChangePercentage24h={crypto.price_change_percentage_24h}
          />

          <PriceChart cryptoId={crypto.id} />

          <AssetStatsGrid crypto={crypto} />

          {crypto.description?.en && <AssetDescription name={crypto.name} description={crypto.description.en} />}
        </div>
      </div>
    </div>
  )
}
