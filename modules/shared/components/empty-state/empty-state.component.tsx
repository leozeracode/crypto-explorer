import { Coins } from "lucide-react"
import Link from "next/link"
import { Button } from "@/modules/shared/components/ui/button"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
        <Coins className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-foreground">No favorites yet</h3>
      <p className="mb-6 text-center text-muted-foreground">
        Start adding cryptocurrencies to your favorites to see them here
      </p>
      <Link href="/">
        <Button>Browse Cryptocurrencies</Button>
      </Link>
    </div>
  )
}
