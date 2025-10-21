"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { FavoriteButton } from "@/modules/home/components"

interface AssetHeaderProps {
  name: string
  symbol: string
  image: string
  marketCapRank?: number
  isFavorite: boolean
  onToggleFavorite: () => void
}

export function AssetHeader({ name, symbol, image, marketCapRank, isFavorite, onToggleFavorite }: AssetHeaderProps) {
  return (
    <>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to home</span>
      </Link>

      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 overflow-hidden rounded-full bg-secondary ring-4 ring-border">
            <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-foreground">{name}</h1>
              <span className="rounded-lg bg-secondary px-3 py-1 text-sm font-semibold uppercase text-muted-foreground">
                {symbol}
              </span>
            </div>
            {marketCapRank && <p className="mt-2 text-sm text-muted-foreground">Rank #{marketCapRank}</p>}
          </div>
        </div>

        <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} size="lg" />
      </div>
    </>
  )
}
