import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'

import type { AuthUser } from '@/types'

import { authService, type LoginRequest } from '@/services/auth'

type ThemeMode = 'light' | 'dark'

interface ThemeContextValue {
  theme: ThemeMode
  toggleTheme: () => void
}

interface AuthContextValue {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (payload: LoginRequest) => Promise<void>
  logout: () => Promise<void>
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)
const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const THEME_KEY = 'smart-farmer-theme'
const AUTH_KEY = 'smart-farmer-user'

export function AppProviders({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(THEME_KEY)
    return saved === 'dark' ? 'dark' : 'light'
  })
  const [user, setUser] = useState<AuthUser | null>(() => {
    const rawUser = localStorage.getItem(AUTH_KEY)
    return rawUser ? (JSON.parse(rawUser) as AuthUser) : null
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const login = useCallback(async (payload: LoginRequest) => {
    setIsLoading(true)
    try {
      const response = await authService.login(payload)
      setUser(response.data)
      localStorage.setItem(AUTH_KEY, JSON.stringify(response.data))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setIsLoading(true)
    try {
      await authService.logout()
      setUser(null)
      localStorage.removeItem(AUTH_KEY)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const themeValue = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((value) => (value === 'dark' ? 'light' : 'dark')),
    }),
    [theme]
  )

  const authValue = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
    }),
    [isLoading, login, logout, user]
  )

  return (
    <ThemeContext.Provider value={themeValue}>
      <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within AppProviders')
  }

  return context
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within AppProviders')
  }

  return context
}
