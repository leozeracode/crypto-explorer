"use client"

import { useState, useRef } from "react"
import { cacheManager } from "@/modules/shared/utils"
import type { CryptoData } from "@/modules/shared/types"

export function useCryptoList() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isRateLimitError, setIsRateLimitError] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const observerTarget = useRef<HTMLDivElement>(null)

  const fetchCryptoData = async (pageNum: number, append = false) => {
    const cacheKey = `crypto_page_${pageNum}`

    const cachedData = cacheManager.get<CryptoData[]>(cacheKey)
    if (cachedData) {
      setCryptoData((prev) => (append ? [...prev, ...cachedData] : cachedData))
      setIsLoading(false)
      setIsLoadingMore(false)
      return
    }

    try {
      if (append) {
        setIsLoadingMore(true)
      } else {
        setIsLoading(true)
      }
      setError(null)
      setIsRateLimitError(false)

      const response = await fetch(`/api/crypto?page=${pageNum}&per_page=20`)

      if (response.status === 429) {
        const staleData = cacheManager.getStale<CryptoData[]>(cacheKey)
        if (staleData) {
          setCryptoData((prev) => (append ? [...prev, ...staleData] : staleData))
          setError("Using cached data due to API rate limit")
          setIsRateLimitError(true)
          return
        }

        const errorData = await response.json()
        setIsRateLimitError(true)
        throw new Error(errorData.message || "API rate limit exceeded")
      }

      if (!response.ok) {
        throw new Error("Failed to fetch crypto data")
      }

      const data = await response.json()

      cacheManager.set(cacheKey, data, 30 * 60 * 1000)

      if (data.length === 0) {
        setHasMore(false)
      } else {
        setCryptoData((prev) => (append ? [...prev, ...data] : data))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      console.error("Error fetching crypto data:", err)
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }

  const retry = () => fetchCryptoData(1, false)

  return {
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
  }
}
