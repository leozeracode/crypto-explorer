import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import {  Navbar } from "@/modules/shared/components"
import { ThemeProvider } from "@/lib/theme-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CryptoVault - Cryptocurrency Explorer",
  description: "Track and explore cryptocurrency prices in real-time",
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} font-sans antialiased`}>
        <ThemeProvider defaultTheme="dark" storageKey="crypto-vault-theme">
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
