import { alerts, assistantPrompts } from '@/common/mock-data'
import type { ApiResponse } from '@/types'

import { mockDelay } from '@/services/http'

export interface AssistantMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
}

const initialThread: AssistantMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: 'Good morning. Soil moisture is falling in Block B and tomato price momentum remains positive. Would you like irrigation, market, or disease guidance first?',
  },
]

export const aiService = {
  getThread: async (): Promise<ApiResponse<AssistantMessage[]>> =>
    mockDelay(initialThread, 'Conversation ready'),
  getPrompts: async (): Promise<ApiResponse<typeof assistantPrompts>> =>
    mockDelay(assistantPrompts, 'Suggested prompts ready', 280),
  getInsights: async (): Promise<ApiResponse<typeof alerts>> =>
    mockDelay(alerts.slice(0, 3), 'Insight cards ready', 300),
}
