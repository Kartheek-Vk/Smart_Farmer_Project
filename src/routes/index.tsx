import { type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

import { useAuth } from '@/context/app-context'
import { AppShell, AuthLayout } from '@/layout'
import {
  AIAssistantPage,
  AlertsPage,
  CropRecommendationPage,
  DashboardPage,
  DiseaseDetectionPage,
  FertilizerAdvisorPage,
  IrrigationAdvisorPage,
  LoginPage,
  MarketPricesPage,
  NotFoundPage,
  ProfitPredictionPage,
  ReportsPage,
  SettingsPage,
  WeatherForecastPage,
} from '@/pages'

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicOnlyRoute>
        <AuthLayout>
          <LoginPage />
        </AuthLayout>
      </PublicOnlyRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'crop-recommendation', element: <CropRecommendationPage /> },
      { path: 'irrigation-advisor', element: <IrrigationAdvisorPage /> },
      { path: 'fertilizer-advisor', element: <FertilizerAdvisorPage /> },
      { path: 'disease-detection', element: <DiseaseDetectionPage /> },
      { path: 'weather-forecast', element: <WeatherForecastPage /> },
      { path: 'market-prices', element: <MarketPricesPage /> },
      { path: 'profit-prediction', element: <ProfitPredictionPage /> },
      { path: 'ai-assistant', element: <AIAssistantPage /> },
      { path: 'alerts', element: <AlertsPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
