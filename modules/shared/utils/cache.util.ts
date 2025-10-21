interface CacheEntry<T> {
  data: T
  timestamp: number
  ttl: number
}

class CacheManager {
  private memoryCache: Map<string, CacheEntry<any>> = new Map()

  set<T>(key: string, data: T, ttl: number): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl,
    }

    this.memoryCache.set(key, entry)

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(key, JSON.stringify(entry))
      } catch (error) {
        console.error("Failed to save to localStorage:", error)
      }
    }
  }

  get<T>(key: string): T | null {
    let entry = this.memoryCache.get(key)

    if (!entry && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(key)
        if (stored) {
          entry = JSON.parse(stored)
          if (entry) {
            this.memoryCache.set(key, entry)
          }
        }
      } catch (error) {
        console.error("Failed to read from localStorage:", error)
      }
    }

    if (!entry) return null

    const now = Date.now()
    const age = now - entry.timestamp

    if (age < entry.ttl) {
      return entry.data
    }

    this.memoryCache.delete(key)
    if (typeof window !== "undefined") {
      localStorage.removeItem(key)
    }

    return null
  }

  getStale<T>(key: string): T | null {
    let entry = this.memoryCache.get(key)

    if (!entry && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(key)
        if (stored) {
          entry = JSON.parse(stored)
        }
      } catch (error) {
        console.error("Failed to read from localStorage:", error)
      }
    }

    return entry ? entry.data : null
  }

  clear(key: string): void {
    this.memoryCache.delete(key)
    if (typeof window !== "undefined") {
      localStorage.removeItem(key)
    }
  }
}

export const cacheManager = new CacheManager()
