import type { ActivityItem, AlertItem, ChartPoint, Metric, SelectOption } from '@/types'

export const farms = [
  'North Valley Farm',
  'Riverbend Greenhouse',
  'Sunrise Agro Estate',
  'Delta Plains Plot 4',
]

export const cropOptions: SelectOption[] = [
  { label: 'Rice', value: 'rice' },
  { label: 'Maize', value: 'maize' },
  { label: 'Cotton', value: 'cotton' },
  { label: 'Tomato', value: 'tomato' },
  { label: 'Groundnut', value: 'groundnut' },
]

export const soilOptions: SelectOption[] = [
  { label: 'Loamy Soil', value: 'loamy' },
  { label: 'Clay Soil', value: 'clay' },
  { label: 'Sandy Soil', value: 'sandy' },
  { label: 'Black Soil', value: 'black' },
]

export const dashboardMetrics: Metric[] = [
  { label: 'Crop Health', value: '85%', change: '+4.8%', trend: 'up', icon: 'Leaf', tone: 'success' },
  { label: 'Soil Moisture', value: '62%', change: '-2.1%', trend: 'down', icon: 'Droplets', tone: 'warning' },
  { label: 'Field Temperature', value: '28C', change: '+1.6C', trend: 'up', icon: 'Thermometer', tone: 'info' },
  { label: 'Risk Alerts', value: '2', change: '1 critical', trend: 'neutral', icon: 'TriangleAlert', tone: 'danger' },
]

export const dashboardWeather = {
  summary: 'Partly cloudy with moderate evapotranspiration across the eastern blocks.',
  temperature: '28C',
  humidity: '74%',
  rainfallChance: '42%',
  wind: '14 km/h',
}

export const dashboardActivity: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Drip irrigation completed',
    description: 'North field received 10,500 liters after overnight moisture dip.',
    time: '08:10 AM',
    category: 'Irrigation',
  },
  {
    id: 'act-2',
    title: 'AI crop scan detected leaf stress',
    description: 'Tomato block B shows early blight risk on 6.4% of scanned plants.',
    time: '07:25 AM',
    category: 'Disease',
  },
  {
    id: 'act-3',
    title: 'Market pulse updated',
    description: 'Local maize price improved 3.5% compared with yesterday.',
    time: '06:45 AM',
    category: 'Market',
  },
]

export const alerts: AlertItem[] = [
  {
    id: 'al-1',
    title: 'High pest pressure expected',
    description: 'Satellite imagery and humidity patterns suggest elevated bollworm activity in cotton plots.',
    severity: 'critical',
    source: 'Crop Protection AI',
    time: '15 min ago',
  },
  {
    id: 'al-2',
    title: 'Heavy rainfall likely on Tuesday',
    description: 'Prepare drainage channels and reschedule fertilizer top-dressing.',
    severity: 'high',
    source: 'Weather Engine',
    time: '1 hr ago',
  },
  {
    id: 'al-3',
    title: 'Tomato prices trending upward',
    description: 'Wholesale arrivals are down 8%, improving near-term selling opportunities.',
    severity: 'medium',
    source: 'Market Intelligence',
    time: '3 hrs ago',
  },
  {
    id: 'al-4',
    title: 'Irrigation pump efficiency reduced',
    description: 'South borewell energy consumption increased 9% above weekly average.',
    severity: 'low',
    source: 'Equipment Monitor',
    time: 'Today',
  },
]

export const rainfallSeries: ChartPoint[] = [
  { name: 'Mon', rainfall: 8, value: 8 },
  { name: 'Tue', rainfall: 14, value: 14 },
  { name: 'Wed', rainfall: 11, value: 11 },
  { name: 'Thu', rainfall: 5, value: 5 },
  { name: 'Fri', rainfall: 16, value: 16 },
  { name: 'Sat', rainfall: 21, value: 21 },
  { name: 'Sun', rainfall: 12, value: 12 },
]

export const moistureSeries: ChartPoint[] = [
  { name: 'Mon', moisture: 67, value: 67 },
  { name: 'Tue', moisture: 63, value: 63 },
  { name: 'Wed', moisture: 58, value: 58 },
  { name: 'Thu', moisture: 55, value: 55 },
  { name: 'Fri', moisture: 61, value: 61 },
  { name: 'Sat', moisture: 64, value: 64 },
  { name: 'Sun', moisture: 65, value: 65 },
]

export const marketSeries: ChartPoint[] = [
  { name: 'Jan', price: 1720, value: 1720 },
  { name: 'Feb', price: 1765, value: 1765 },
  { name: 'Mar', price: 1810, value: 1810 },
  { name: 'Apr', price: 1798, value: 1798 },
  { name: 'May', price: 1854, value: 1854 },
  { name: 'Jun', price: 1905, value: 1905 },
]

export const profitSeries: ChartPoint[] = [
  { name: 'Jan', revenue: 72000, expenses: 41000, profit: 31000, value: 31000 },
  { name: 'Feb', revenue: 68000, expenses: 39500, profit: 28500, value: 28500 },
  { name: 'Mar', revenue: 74500, expenses: 40200, profit: 34300, value: 34300 },
  { name: 'Apr', revenue: 70100, expenses: 39800, profit: 30300, value: 30300 },
  { name: 'May', revenue: 81200, expenses: 43000, profit: 38200, value: 38200 },
  { name: 'Jun', revenue: 78500, expenses: 41800, profit: 36700, value: 36700 },
]

export const fieldDistribution = [
  { name: 'Healthy', value: 9, fill: '#16a34a' },
  { name: 'Attention', value: 2, fill: '#f59e0b' },
  { name: 'Critical', value: 1, fill: '#ef4444' },
]

export const cropRecommendations = [
  { name: 'Rice', match: '86%', suitability: 'Highly Suitable', rationale: 'High humidity and water retention suit the current plot.' },
  { name: 'Maize', match: '82%', suitability: 'Suitable', rationale: 'Temperature range and expected rainfall support stable vegetative growth.' },
  { name: 'Cotton', match: '74%', suitability: 'Moderately Suitable', rationale: 'Requires tighter pest surveillance under the present humidity profile.' },
  { name: 'Groundnut', match: '72%', suitability: 'Moderately Suitable', rationale: 'Performs well if irrigation remains controlled during pod development.' },
]

export const fertilizerPlan = [
  { fertilizer: 'Urea', quantity: '100 kg', window: 'Next 7 days', method: 'Band application' },
  { fertilizer: 'DAP', quantity: '50 kg', window: 'Next 3 days', method: 'Basal dose' },
  { fertilizer: 'MOP', quantity: '40 kg', window: 'Next 7 days', method: 'Split dose' },
  { fertilizer: 'Zinc Sulphate', quantity: '25 kg', window: 'Next 15 days', method: 'Micronutrient correction' },
]

export const marketRows = [
  { crop: 'Tomato', market: 'Local Wholesale Yard', price: 'INR 1,520 / qtl', change: '+5.3%', updated: '08:00 AM' },
  { crop: 'Maize', market: 'District Mandi', price: 'INR 1,980 / qtl', change: '+2.1%', updated: '07:40 AM' },
  { crop: 'Cotton', market: 'Regional Exchange', price: 'INR 7,180 / qtl', change: '-1.2%', updated: '07:30 AM' },
  { crop: 'Groundnut', market: 'Export Cluster', price: 'INR 6,250 / qtl', change: '+3.4%', updated: '09:10 AM' },
]

export const reportRows = [
  { label: 'Yield per acre', current: '32.4 qtl', benchmark: '29.7 qtl', variance: '+9.1%' },
  { label: 'Water use efficiency', current: '1.42 kg/m3', benchmark: '1.27 kg/m3', variance: '+11.8%' },
  { label: 'Nutrient recovery rate', current: '68%', benchmark: '63%', variance: '+5.0%' },
  { label: 'Disease incident rate', current: '3.8%', benchmark: '5.4%', variance: '-1.6%' },
]

export const assistantPrompts = [
  'Which crop should I sow this season in loamy soil?',
  'How much irrigation is recommended after 18 mm rainfall?',
  'What fertilizer plan improves tomato flowering this week?',
  'Summarize current farm risks in one paragraph.',
]

export const weatherForecast = [
  { day: 'Mon', condition: 'Partly Cloudy', temp: '28C', humidity: '73%', rain: '30%' },
  { day: 'Tue', condition: 'Heavy Rain', temp: '25C', humidity: '89%', rain: '78%' },
  { day: 'Wed', condition: 'Light Rain', temp: '26C', humidity: '83%', rain: '56%' },
  { day: 'Thu', condition: 'Sunny', temp: '30C', humidity: '61%', rain: '12%' },
  { day: 'Fri', condition: 'Humid', temp: '29C', humidity: '77%', rain: '34%' },
  { day: 'Sat', condition: 'Cloudy', temp: '27C', humidity: '81%', rain: '41%' },
  { day: 'Sun', condition: 'Breezy', temp: '28C', humidity: '68%', rain: '18%' },
]
