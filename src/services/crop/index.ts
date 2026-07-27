import {
  cropRecommendations,
  fertilizerPlan,
  moistureSeries,
  soilOptions,
} from '@/common/mock-data'
import type { ApiResponse } from '@/types'

import { mockDelay } from '@/services/http'

export const cropService = {
  getRecommendations: async (): Promise<ApiResponse<typeof cropRecommendations>> =>
    mockDelay(cropRecommendations, 'Crop recommendations ready', 500),
  getIrrigationInsight: async (): Promise<ApiResponse<typeof moistureSeries>> =>
    mockDelay(moistureSeries, 'Irrigation insight ready', 450),
  getFertilizerPlan: async (): Promise<ApiResponse<typeof fertilizerPlan>> =>
    mockDelay(fertilizerPlan, 'Fertilizer plan ready', 550),
  getSoils: async (): Promise<ApiResponse<typeof soilOptions>> =>
    mockDelay(soilOptions, 'Soils loaded', 250),
}
