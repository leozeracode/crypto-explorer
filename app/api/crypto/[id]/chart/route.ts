import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const searchParams = request.nextUrl.searchParams
  const days = searchParams.get("days") || "7"

  try {
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=${days}`,
      {
        next: { revalidate: 600 }, // Increased cache to 10 minutes to reduce API calls
      },
    )

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))

      if (response.status === 429) {
        return NextResponse.json(
          {
            error: "Rate limit exceeded. Please try again in a few moments.",
            isRateLimit: true,
          },
          { status: 429 },
        )
      }

      return NextResponse.json(
        {
          error: errorData.status?.error_message || "Failed to fetch chart data",
          isRateLimit: false,
        },
        { status: response.status },
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching chart data:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch chart data. Please try again later.",
        isRateLimit: false,
      },
      { status: 500 },
    )
  }
}
