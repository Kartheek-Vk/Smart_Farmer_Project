import type { NavItem } from '@/types'

export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'Smart Farmer AI'

export const navigation: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard', group: 'core' },
  {
    label: 'Crop Recommendation',
    path: '/crop-recommendation',
    icon: 'Sprout',
    group: 'core',
  },
  {
    label: 'Irrigation Advisor',
    path: '/irrigation-advisor',
    icon: 'Droplets',
    group: 'core',
  },
  {
    label: 'Fertilizer Advisor',
    path: '/fertilizer-advisor',
    icon: 'FlaskConical',
    group: 'core',
  },
  {
    label: 'Disease Detection',
    path: '/disease-detection',
    icon: 'ScanSearch',
    group: 'core',
  },
  {
    label: 'Weather Forecast',
    path: '/weather-forecast',
    icon: 'CloudSun',
    group: 'insights',
  },
  { label: 'Market Prices', path: '/market-prices', icon: 'LineChart', group: 'insights' },
  {
    label: 'Profit Prediction',
    path: '/profit-prediction',
    icon: 'BadgeIndianRupee',
    group: 'insights',
  },
  { label: 'AI Assistant', path: '/ai-assistant', icon: 'Bot', group: 'insights' },
  { label: 'Alerts', path: '/alerts', icon: 'BellRing', group: 'system' },
  { label: 'Reports', path: '/reports', icon: 'FileSpreadsheet', group: 'system' },
  { label: 'Settings', path: '/settings', icon: 'Settings2', group: 'system' },
]
