export function DetailSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 h-6 w-32 animate-pulse rounded bg-secondary" />

        <div className="mt-6 space-y-8">
          {/* Header Section */}
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 animate-pulse rounded-full bg-secondary" />
              <div className="space-y-3">
                <div className="h-10 w-48 animate-pulse rounded bg-secondary" />
                <div className="h-5 w-24 animate-pulse rounded bg-secondary" />
              </div>
            </div>
            <div className="h-12 w-12 animate-pulse rounded-lg bg-secondary" />
          </div>

          {/* Price Section */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
            <div className="space-y-4">
              <div className="h-4 w-24 animate-pulse rounded bg-secondary" />
              <div className="h-14 w-64 animate-pulse rounded bg-secondary" />
              <div className="h-8 w-32 animate-pulse rounded-lg bg-secondary" />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-4 shadow">
                <div className="mb-2 h-4 w-24 animate-pulse rounded bg-secondary" />
                <div className="h-6 w-32 animate-pulse rounded bg-secondary" />
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
            <div className="mb-4 h-8 w-48 animate-pulse rounded bg-secondary" />
            <div className="space-y-3">
              <div className="h-4 w-full animate-pulse rounded bg-secondary" />
              <div className="h-4 w-full animate-pulse rounded bg-secondary" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-secondary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
