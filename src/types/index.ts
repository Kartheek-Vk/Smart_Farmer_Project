export interface NavItem {
  label: string
  path: string
  icon: string
  group: 'core' | 'insights' | 'system'
}

export interface Metric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: string
  tone?: 'success' | 'warning' | 'danger' | 'info'
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  time: string
  category: string
}

export interface AlertItem {
  id: string
  title: string
  description: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  source: string
  time: string
}

export interface ChartPoint {
  name: string
  value: number
  rainfall?: number
  moisture?: number
  revenue?: number
  expenses?: number
  profit?: number
  price?: number
}

export interface SelectOption {
  label: string
  value: string
}

export interface AuthUser {
  id: string
  name: string
  role: string
  email: string
  location: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}
