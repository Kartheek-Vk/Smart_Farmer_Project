import { motion } from 'framer-motion'
import {
  BadgeIndianRupee,
  BellRing,
  Bot,
  CloudSun,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  ScanSearch,
  Search,
  Settings2,
  Sprout,
  SunMoon,
  Thermometer,
  TriangleAlert,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useMemo, useState, type PropsWithChildren } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { APP_NAME, navigation } from '@/constants/navigation'
import { useAuth, useTheme } from '@/context/app-context'
import { Badge, Button, Card, Input } from '@/ui'
import { cn } from '@/utils/cn'

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Sprout,
  Droplets,
  FlaskConical,
  ScanSearch,
  CloudSun,
  LineChart,
  BadgeIndianRupee,
  Bot,
  BellRing,
  FileSpreadsheet,
  Settings2,
}

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
        <img
          src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20smart%20agriculture%20landscape%2C%20cinematic%20sunrise%20over%20green%20crop%20rows%2C%20modern%20irrigation%20systems%2C%20subtle%20drone%20technology%2C%20realistic%20premium%20editorial%20photography%2C%20soft%20golden%20light%2C%20enterprise%20saas%20hero%20image&image_size=landscape_16_9"
          alt="Premium farming landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-emerald-900/55 to-black/45" />
        <div className="absolute inset-0 p-12 xl:p-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex h-full flex-col justify-between"
          >
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              <div className="rounded-full bg-emerald-400/20 p-2">
                <Sprout className="h-4 w-4 text-emerald-200" />
              </div>
              {APP_NAME}
            </div>
            <div className="max-w-xl space-y-5 text-white">
              <Badge className="w-fit bg-white/10 text-white">AI-Powered Agriculture Intelligence</Badge>
              <h1 className="text-5xl font-semibold leading-tight">
                Grow with confident, data-backed decisions across every field.
              </h1>
              <p className="text-base text-white/80">
                Monitor climate, soil, disease risk, irrigation, and profit signals through one
                operational control center designed for modern farm teams.
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ['12 Active Fields', Thermometer],
                    ['AI Risk Alerts', TriangleAlert],
                    ['Live Market Signals', LineChart],
                  ] as Array<[string, LucideIcon]>
                ).map(([label, Icon]) => (
                  <div
                    key={label}
                    className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur"
                  >
                    <Icon className="mb-3 h-5 w-5 text-emerald-200" />
                    <p className="text-sm text-white/80">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-10">{children}</div>
    </div>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const activeLabel = useMemo(
    () => navigation.find((item) => pathname.startsWith(item.path))?.label ?? 'Dashboard',
    [pathname]
  )

  return (
    <div className="min-h-screen bg-transparent lg:grid lg:grid-cols-[280px_1fr]">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-[280px] -translate-x-full border-r border-white/10 bg-emerald-950/95 px-4 py-5 text-white shadow-[16px_0_60px_rgba(1,17,10,0.35)] backdrop-blur transition-transform lg:sticky lg:translate-x-0',
          sidebarOpen && 'translate-x-0'
        )}
      >
        <div className="mb-8 flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/10 px-3 py-3">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-500/15 p-2">
              <Sprout className="h-5 w-5 text-emerald-300" />
            </div>
            <div>
              <p className="font-semibold">{APP_NAME}</p>
              <p className="text-xs text-emerald-200/70">Decision Support Platform</p>
            </div>
          </div>
          <button
            type="button"
            className="rounded-xl p-2 text-emerald-100/80 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-6">
          {(['core', 'insights', 'system'] as const).map((group) => (
            <div key={group}>
              <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-100/55">
                {group}
              </p>
              <div className="space-y-1">
                {navigation
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const Icon = iconMap[item.icon]

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-emerald-50/80 transition-all duration-200 hover:bg-white/10 hover:text-white',
                            isActive && 'bg-white text-emerald-950 shadow-[0_12px_30px_rgba(255,255,255,0.2)]'
                          )
                        }
                        onClick={() => setSidebarOpen(false)}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </NavLink>
                    )
                  })}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/35 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Dismiss sidebar overlay"
        />
      ) : null}

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 border-b border-border/70 bg-background/80 px-4 py-4 backdrop-blur sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <p className="text-sm text-muted-foreground">Operational workspace</p>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">{activeLabel}</h2>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative min-w-[220px]">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Search fields, crops, reports..." />
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" aria-label="Notifications">
                  <BellRing className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
                  <SunMoon className="h-4 w-4" />
                </Button>
                <div className="relative">
                  <button
                    type="button"
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2 text-left shadow-sm"
                    onClick={() => setMenuOpen((value) => !value)}
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                  >
                    <div className="rounded-2xl bg-primary/10 p-2 text-primary">
                      <UserRound className="h-4 w-4" />
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-sm font-semibold">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {user?.role} · {theme}
                      </p>
                    </div>
                  </button>

                  {menuOpen ? (
                    <Card className="absolute right-0 top-[calc(100%+0.75rem)] z-30 w-72 space-y-4 p-4">
                      <div>
                        <p className="font-semibold">{user?.name}</p>
                        <p className="text-sm text-muted-foreground">{user?.email}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{user?.location}</p>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-secondary px-3 py-2">
                        <span className="text-sm text-muted-foreground">Theme mode</span>
                        <Badge>{theme === 'dark' ? 'Dark' : 'Light'}</Badge>
                      </div>
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                        onClick={async () => {
                          await logout()
                          navigate('/login')
                        }}
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </Button>
                    </Card>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
