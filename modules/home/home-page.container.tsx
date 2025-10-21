"use client"

import { useState, useEffect, useCallback, useRef, useMemo } from "react"
import type { Cryptocurrency } from "@/modules/shared/types"
import {
  CryptoListHeader,
  CryptoGrid,
  LoadingMoreIndicator,
  NoResultsState,
  CryptoCardSkeleton,
  SearchFilter,
} from "@/modules/home/components"
import { ErrorState } from "@/modules/shared/components"

export function HomePageContainer() {
  const [cryptoData, setCryptoData] = useState<Cryptocurrency[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"market_cap" | "current_price" | "price_change_percentage_24h">("market_cap")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  const fetchCryptoData = useCallback(async (pageNum: number, append = false) => {
    try {
      if (!append) setIsLoading(true)
      else setIsLoadingMore(true)
      setError(null)

      const response = await fetch(`/api/crypto?page=${pageNum}&per_page=20`)
      if (!response.ok) throw new Error("Failed to fetch cryptocurrency data")

      const data = await response.json()

      if (append) {
        setCryptoData((prev) => [...prev, ...data])
      } else {
        setCryptoData(data)
      }

      setHasMore(data.length === 20)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    fetchCryptoData(1, false)
  }, [fetchCryptoData])

  useEffect(() => {
    if (searchQuery) return

    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore && !isLoading) {
          setPage((prev) => prev + 1)
        }
      },
      { threshold: 0.1 },
    )

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current)
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [hasMore, isLoadingMore, isLoading, searchQuery])

  useEffect(() => {
    if (page > 1) {
      fetchCryptoData(page, true)
    }
  }, [page, fetchCryptoData])

  const filteredAndSortedData = useMemo(() => {
    let filtered = cryptoData

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = cryptoData.filter(
        (crypto) => crypto.name.toLowerCase().includes(query) || crypto.symbol.toLowerCase().includes(query),
      )
    }

    return [...filtered].sort((a, b) => {
      const aValue = a[sortBy] || 0
      const bValue = b[sortBy] || 0
      return sortOrder === "asc" ? aValue - bValue : bValue - aValue
    })
  }, [cryptoData, searchQuery, sortBy, sortOrder])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <CryptoListHeader />
        <SearchFilter
          searchQuery={searchQuery}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSearchChange={setSearchQuery}
          onSortByChange={setSortBy}
          onSortOrderChange={setSortOrder}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <CryptoCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <CryptoListHeader />
        <ErrorState message={error} onRetry={() => fetchCryptoData(1, false)} />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CryptoListHeader />
      <SearchFilter
        searchQuery={searchQuery}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSearchChange={setSearchQuery}
        onSortByChange={setSortBy}
        onSortOrderChange={setSortOrder}
      />

      {filteredAndSortedData.length === 0 ? (
        <NoResultsState searchQuery={searchQuery} />
      ) : (
        <>
          <CryptoGrid cryptoData={filteredAndSortedData} />
          {!searchQuery && (
            <div ref={loadMoreRef} className="mt-8 flex justify-center">
              <LoadingMoreIndicator isLoadingMore={isLoadingMore} hasMore={hasMore} totalItems={cryptoData.length} />
            </div>
          )}
        </>
      )}
    </div>
  )
}
