interface FavoritesHeaderProps {
  favoritesCount: number
}

export function FavoritesHeader({ favoritesCount }: FavoritesHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="mb-2 text-4xl font-bold tracking-tight text-balance">Your Favorites</h1>
      <p className="text-lg text-muted-foreground">
        {favoritesCount > 0
          ? `You have ${favoritesCount} favorite ${favoritesCount === 1 ? "cryptocurrency" : "cryptocurrencies"}`
          : "Start adding cryptocurrencies to your favorites"}
      </p>
    </div>
  )
}
