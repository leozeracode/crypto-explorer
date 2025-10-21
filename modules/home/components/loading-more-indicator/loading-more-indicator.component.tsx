interface LoadingMoreIndicatorProps {
  isLoadingMore: boolean
  hasMore: boolean
  totalItems: number
}

export function LoadingMoreIndicator({ isLoadingMore, hasMore, totalItems }: LoadingMoreIndicatorProps) {
  if (isLoadingMore) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span>Loading more...</span>
      </div>
    )
  }

  if (!hasMore && totalItems > 0) {
    return <p className="text-muted-foreground">You've reached the end</p>
  }

  return null
}
