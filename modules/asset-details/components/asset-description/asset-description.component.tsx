interface AssetDescriptionProps {
  name: string
  description: string
}

export function AssetDescription({ name, description }: AssetDescriptionProps) {
  if (!description) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-foreground mb-4">About {name}</h2>
      <div
        className="prose prose-invert max-w-none text-muted-foreground [&>a]:text-primary [&>a]:underline [&>a:hover]:text-primary/80"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </div>
  )
}
