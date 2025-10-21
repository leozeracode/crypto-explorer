"use client"

import { AlertCircle } from "lucide-react"

interface ErrorStateProps {
  message: string
  onRetry?: () => void
  showRetry?: boolean
}

export function ErrorState({ message, onRetry, showRetry = true }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">Something went wrong</h3>
      <p className="mb-6 text-center text-muted-foreground">{message}</p>
      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Try Again
        </button>
      )}
    </div>
  )
}
