import type { ApiResponse, AuthUser } from '@/types'

import { mockDelay } from '@/services/http'

export interface LoginRequest {
  email: string
  password: string
  rememberMe: boolean
}

const demoUser: AuthUser = {
  id: 'usr-001',
  name: 'Ramesh Kumar',
  role: 'Farm Operations Lead',
  email: 'farmer@smartfarmer.ai',
  location: 'Hyderabad, Telangana',
}

export const authService = {
  login: async (_payload: LoginRequest): Promise<ApiResponse<AuthUser>> => {
    void _payload
    return mockDelay(demoUser, 'Authenticated successfully', 700)
  },
  logout: async (): Promise<ApiResponse<null>> => mockDelay(null, 'Logged out'),
  getProfile: async (): Promise<ApiResponse<AuthUser>> => mockDelay(demoUser, 'Profile loaded'),
}
