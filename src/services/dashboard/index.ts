import {
  alerts,
  dashboardActivity,
  dashboardMetrics,
  dashboardWeather,
  fieldDistribution,
  moistureSeries,
  rainfallSeries,
} from '@/common/mock-data'
import type { ApiResponse } from '@/types'

import { mockDelay } from '@/services/http'

export interface DashboardResponse {
  metrics: typeof dashboardMetrics
  weather: typeof dashboardWeather
  activity: typeof dashboardActivity
  alerts: typeof alerts
  rainfall: typeof rainfallSeries
  moisture: typeof moistureSeries
  fieldDistribution: typeof fieldDistribution
}

export const dashboardService = {
  getOverview: async (): Promise<ApiResponse<DashboardResponse>> =>
    mockDelay(
      {
        metrics: dashboardMetrics,
        weather: dashboardWeather,
        activity: dashboardActivity,
        alerts,
        rainfall: rainfallSeries,
        moisture: moistureSeries,
        fieldDistribution,
      },
      'Dashboard loaded'
    ),
}
