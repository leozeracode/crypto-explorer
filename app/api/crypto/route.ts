import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const page = searchParams.get("page") || "1"
  const perPage = searchParams.get("per_page") || "20"

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}`,
      {
        next: { revalidate: 3600 }, // 1 hour cache
      },
    )

    if (response.status === 429) {
      const errorData = await response.json()
      return NextResponse.json(
        {
          error: "rate_limit",
          message: "API rate limit exceeded. Using cached data when available.",
          details: errorData,
        },
        { status: 429 },
      )
    }

    if (!response.ok) {
      throw new Error("Failed to fetch crypto data")
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching crypto data:", error)
    return NextResponse.json({ error: "Failed to fetch crypto data" }, { status: 500 })
  }
}
