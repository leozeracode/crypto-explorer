export interface CryptoData {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  total_volume: number
}

export interface CryptoDetailData extends CryptoData {
  description?: {
    en: string
  }
  market_cap_change_percentage_24h?: number
  circulating_supply?: number
  total_supply?: number
  max_supply?: number
  ath?: number
  ath_change_percentage?: number
  atl?: number
  atl_change_percentage?: number
}

export interface ChartDataPoint {
  timestamp: number
  price: number
}
