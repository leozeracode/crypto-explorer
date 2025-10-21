export function NoResultsState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="mb-4 text-6xl">🔍</div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">No cryptocurrencies found</h3>
      <p className="text-muted-foreground">Try adjusting your search query</p>
    </div>
  )
}
