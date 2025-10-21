"use client"

import Image from "next/image"
import Link from "next/link"
import { FavoriteButton } from "../favorite-button"

interface CryptoCardProps {
  id: string
  name: string
  symbol: string
  image: string
  currentPrice: number
  priceChange24h: number
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
}

export function CryptoCard({
  id,
  name,
  symbol,
  image,
  currentPrice,
  priceChange24h,
  isFavorite,
  onToggleFavorite,
}: CryptoCardProps) {
  const isPositive = priceChange24h >= 0

  return (
    <Link href={`/assets/${id}`}>
      <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <div className="absolute right-4 top-4 z-10">
          <FavoriteButton
            isFavorite={isFavorite}
            onToggle={(e) => {
              e.preventDefault()
              onToggleFavorite(id)
            }}
          />
        </div>

        <div className="mb-4 flex items-center gap-3">
          <Image src={image || "/placeholder.svg"} alt={name} width={48} height={48} className="rounded-full" />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{name}</h3>
            <p className="text-sm text-muted-foreground uppercase">{symbol}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-2xl font-bold text-foreground">
            ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-sm font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
            {isPositive ? "+" : ""}
            {priceChange24h.toFixed(2)}%
          </div>
        </div>
      </div>
    </Link>
  )
}
