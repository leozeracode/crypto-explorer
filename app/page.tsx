"use client"

import { useEffect, useMemo, useState } from "react"
import {
  CryptoListHeader,
  CryptoGrid,
  CryptoCardSkeleton,
  SearchFilter,
  LoadingMoreIndicator,
  NoResultsState,
} from "@/modules/home/components"
import { ErrorState } from "@/modules/shared/components"
import { useFavoritesStore } from "@/modules/shared/stores"
import { useCryptoList } from "@/modules/home/hooks"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("market_cap")
  const { toggleFavorite, isFavorite } = useFavoritesStore()

  const {
    cryptoData,
    isLoading,
    isLoadingMore,
    error,
    isRateLimitError,
    page,
    setPage,
    hasMore,
    observerTarget,
    fetchCryptoData,
    retry,
  } = useCryptoList()

  useEffect(() => {
    fetchCryptoData(1, false)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore && hasMore && !searchQuery) {
          setPage((prev) => prev + 1)
        }
      },
      { threshold: 0.1 },
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [isLoadingMore, hasMore, searchQuery])

  useEffect(() => {
    if (page > 1) {
      fetchCryptoData(page, true)
    }
  }, [page])

  const filteredAndSortedData = useMemo(() => {
    let filtered = cryptoData

    if (searchQuery) {
      filtered = filtered.filter(
        (crypto) =>
          crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price_high":
          return b.current_price - a.current_price
        case "price_low":
          return a.current_price - b.current_price
        case "change_high":
          return (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
        case "change_low":
          return (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0)
        case "market_cap":
        default:
          return (b.market_cap || 0) - (a.market_cap || 0)
      }
    })

    return sorted
  }, [cryptoData, searchQuery, sortBy])

  return (
    <main className="container mx-auto px-4 py-8">
      <CryptoListHeader />

      {!error && !isLoading && <SearchFilter onSearchChange={setSearchQuery} onSortChange={setSortBy} />}

      {error ? (
        <ErrorState message={error} onRetry={isRateLimitError ? undefined : retry} showRetry={!isRateLimitError} />
      ) : isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <CryptoCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredAndSortedData.length === 0 ? (
        <NoResultsState />
      ) : (
        <>
          <CryptoGrid cryptos={filteredAndSortedData} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />

          {!searchQuery && (
            <div ref={observerTarget} className="mt-8 flex justify-center">
              <LoadingMoreIndicator isLoadingMore={isLoadingMore} hasMore={hasMore} totalItems={cryptoData.length} />
            </div>
          )}
        </>
      )}
    </main>
  )
}
