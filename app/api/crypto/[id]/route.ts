import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`,
      {
        next: { revalidate: 60 },
      },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch crypto details")
    }

    const data = await response.json()

    return NextResponse.json({
      id: data.id,
      name: data.name,
      symbol: data.symbol,
      image: data.image?.large,
      current_price: data.market_data?.current_price?.usd,
      price_change_percentage_24h: data.market_data?.price_change_percentage_24h,
      market_cap: data.market_data?.market_cap?.usd,
      total_volume: data.market_data?.total_volume?.usd,
      market_cap_rank: data.market_cap_rank,
      high_24h: data.market_data?.high_24h?.usd,
      low_24h: data.market_data?.low_24h?.usd,
      price_change_24h: data.market_data?.price_change_24h,
      circulating_supply: data.market_data?.circulating_supply,
      total_supply: data.market_data?.total_supply,
      max_supply: data.market_data?.max_supply,
      ath: data.market_data?.ath?.usd,
      ath_date: data.market_data?.ath_date?.usd,
      atl: data.market_data?.atl?.usd,
      atl_date: data.market_data?.atl_date?.usd,
      description: data.description,
    })
  } catch (error) {
    console.error("Error fetching crypto details:", error)
    return NextResponse.json({ error: "Failed to fetch crypto details" }, { status: 500 })
  }
}
