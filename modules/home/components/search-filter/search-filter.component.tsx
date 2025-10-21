"use client"

import type React from "react"

import { useState } from "react"

interface SearchFilterProps {
  onSearchChange: (query: string) => void
  onSortChange: (sortBy: string) => void
}

export function SearchFilter({ onSearchChange, onSortChange }: SearchFilterProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("market_cap")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    onSearchChange(value)
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    setSortBy(value)
    onSortChange(value)
  }

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row">
      <input
        type="text"
        placeholder="Search cryptocurrencies..."
        value={searchQuery}
        onChange={handleSearchChange}
        className="flex-1 rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />

      <select
        value={sortBy}
        onChange={handleSortChange}
        className="rounded-lg border border-border bg-background px-4 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      >
        <option value="market_cap">Market Cap</option>
        <option value="price_high">Price: High to Low</option>
        <option value="price_low">Price: Low to High</option>
        <option value="change_high">24h Change: High to Low</option>
        <option value="change_low">24h Change: Low to High</option>
      </select>
    </div>
  )
}
