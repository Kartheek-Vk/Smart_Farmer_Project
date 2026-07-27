import { marketRows, marketSeries, profitSeries, reportRows } from '@/common/mock-data'
import type { ApiResponse } from '@/types'

import { mockDelay } from '@/services/http'

export const marketService = {
  getPrices: async (): Promise<ApiResponse<typeof marketRows>> => mockDelay(marketRows, 'Prices loaded'),
  getTrend: async (): Promise<ApiResponse<typeof marketSeries>> => mockDelay(marketSeries, 'Trend loaded'),
  getProfitForecast: async (): Promise<ApiResponse<typeof profitSeries>> =>
    mockDelay(profitSeries, 'Profit forecast loaded'),
  getReports: async (): Promise<ApiResponse<typeof reportRows>> => mockDelay(reportRows, 'Report data loaded'),
}
