import { rainfallSeries, weatherForecast } from '@/common/mock-data'
import type { ApiResponse } from '@/types'

import { mockDelay } from '@/services/http'

export const weatherService = {
  getForecast: async (): Promise<ApiResponse<typeof weatherForecast>> =>
    mockDelay(weatherForecast, 'Forecast loaded'),
  getRainfallTrend: async (): Promise<ApiResponse<typeof rainfallSeries>> =>
    mockDelay(rainfallSeries, 'Rainfall trend loaded'),
}
