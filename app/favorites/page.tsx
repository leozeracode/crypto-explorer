"use client"

import { useState, useEffect } from "react"
import { EmptyState, ErrorState } from "@/modules/shared/components"
import { CryptoCardSkeleton } from "@/modules/home/components"
import { FavoritesHeader } from "@/modules/favorites/components"
import { CryptoGrid } from "@/modules/home/components"
import { useFavoritesStore } from "@/modules/shared/stores"
import { cacheManager } from "@/modules/shared/utils"
import type { CryptoData } from "@/modules/shared/types"

export default function FavoritesPage() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { favorites, toggleFavorite, isFavorite } = useFavoritesStore()

  const fetchCryptoData = async () => {
    const cachedData = cacheManager.get<CryptoData[]>("crypto_page_1")
    if (cachedData) {
      setCryptoData(cachedData)
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      const response = await fetch("/api/crypto")

      if (!response.ok) {
        throw new Error("Failed to fetch crypto data")
      }

      const data = await response.json()
      cacheManager.set("crypto_page_1", data, 30 * 60 * 1000)
      setCryptoData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      console.error("Error fetching crypto data:", err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCryptoData()
  }, [])

  const favoriteCryptos = cryptoData.filter((crypto) => favorites.includes(crypto.id))

  return (
    <main className="container mx-auto px-4 py-8">
      <FavoritesHeader favoritesCount={favorites.length} />

      {error ? (
        <ErrorState message={error} onRetry={fetchCryptoData} />
      ) : isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: favorites.length || 4 }).map((_, i) => (
            <CryptoCardSkeleton key={i} />
          ))}
        </div>
      ) : favoriteCryptos.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          description="Start exploring cryptocurrencies and add your favorites to track them here."
        />
      ) : (
        <CryptoGrid cryptos={favoriteCryptos} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
      )}
    </main>
  )
}
