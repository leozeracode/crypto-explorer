"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Coins } from "lucide-react"
import { ThemeToggle } from "../theme-toggle"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Coins className="h-6 w-6 text-primary" />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">CryptoVault</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Home
          </Link>
          <Link
            href="/favorites"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/favorites" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Favorites
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
