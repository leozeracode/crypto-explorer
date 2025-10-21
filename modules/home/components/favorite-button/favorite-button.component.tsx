"use client"

import type React from "react"

import { Heart } from "lucide-react"

interface FavoriteButtonProps {
  isFavorite: boolean
  onToggle: (e: React.MouseEvent) => void
  size?: "sm" | "lg"
}

export function FavoriteButton({ isFavorite, onToggle, size = "sm" }: FavoriteButtonProps) {
  const sizeClasses = size === "lg" ? "h-12 w-12" : "h-8 w-8"
  const iconSize = size === "lg" ? "h-6 w-6" : "h-4 w-4"

  return (
    <button
      onClick={onToggle}
      className={`${sizeClasses} flex items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-sm transition-all hover:scale-110 hover:border-primary`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart className={`${iconSize} ${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}`} />
    </button>
  )
}
