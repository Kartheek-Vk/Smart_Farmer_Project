import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import {
  BellRing,
  Bot,
  CloudRain,
  Download,
  Droplets,
  Leaf,
  MapPinned,
  ScanSearch,
  SendHorizontal,
  ShieldAlert,
  Thermometer,
  TrendingUp,
  UploadCloud,
  WalletCards,
} from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useDropzone } from 'react-dropzone'
import { Controller, useForm, useWatch } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { z } from 'zod'

import {
  alerts,
  assistantPrompts,
  cropOptions,
  farms,
  fertilizerPlan,
  marketRows,
  reportRows,
} from '@/common/mock-data'
import { useAuth } from '@/context/app-context'
import { aiService } from '@/services/ai'
import { cropService } from '@/services/crop'
import { dashboardService } from '@/services/dashboard'
import { marketService } from '@/services/market'
import { weatherService } from '@/services/weather'
import {
  Badge,
  Button,
  Callout,
  Card,
  CardDescription,
  CardTitle,
  DataTable,
  EmptyState,
  Input,
  Label,
  LoadingCard,
  Modal,
  SectionHeader,
  SelectField,
  StatCard,
  SwitchField,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from '@/ui'

const cropSchema = z.object({
  soilType: z.string().min(1, 'Select a soil type'),
  rainfall: z.number().min(0).max(400),
  temperature: z.number().min(0).max(55),
  ph: z.number().min(3).max(9),
})

const irrigationSchema = z.object({
  farm: z.string().min(1),
  crop: z.string().min(1),
  area: z.number().min(1),
  moisture: z.number().min(1).max(100),
})

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean(),
})

function PageSection({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-5"
    >
      {children}
    </motion.div>
  )
}

function ChartCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <Card className="h-[380px]">
      <div className="mb-6">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </div>
      <div className="h-[280px]">{children}</div>
    </Card>
  )
}

function useDashboardData() {
  return useQuery({
    queryKey: ['dashboard-overview'],
    queryFn: dashboardService.getOverview,
  })
}

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoading } = useAuth()
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'farmer@smartfarmer.ai',
      password: 'password123',
      rememberMe: true,
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    await login(values)
    toast.success('Welcome back to Smart Farmer AI')
    navigate('/dashboard')
  })

  return (
    <PageSection>
      <Card className="mx-auto w-full max-w-xl border-primary/15 p-8 sm:p-10">
        <Badge className="mb-4 w-fit">Enterprise Farm Operations</Badge>
        <SectionHeader
          title="Welcome back"
          description="Sign in to monitor crop health, irrigation strategy, disease risk, and market signals from one control center."
        />
        <form className="mt-8 space-y-5" onSubmit={onSubmit}>
          <div>
            <Label htmlFor="email">Email address</Label>
            <Input id="email" type="email" placeholder="farmer@smartfarmer.ai" {...register('email')} />
            {errors.email ? <p className="mt-2 text-sm text-destructive">{errors.email.message}</p> : null}
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label htmlFor="password" className="mb-0">
                Password
              </Label>
              <button type="button" className="text-sm text-primary">
                Forgot password?
              </button>
            </div>
            <Input id="password" type="password" placeholder="Enter your password" {...register('password')} />
            {errors.password ? (
              <p className="mt-2 text-sm text-destructive">{errors.password.message}</p>
            ) : null}
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-border/70 bg-secondary/50 px-4 py-3">
            <div>
              <p className="text-sm font-medium">Remember me</p>
              <p className="text-xs text-muted-foreground">Keep this device signed in for faster access.</p>
            </div>
            <Controller
              name="rememberMe"
              control={control}
              render={({ field }) => (
                <SwitchField
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked)}
                />
              )}
            />
          </div>
          <Button type="submit" className="w-full" loading={isLoading}>
            Sign in
          </Button>
          <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
            <p>Need access for your team?</p>
            <button type="button" className="font-medium text-primary">
              Register organization
            </button>
          </div>
        </form>
      </Card>
    </PageSection>
  )
}

export function DashboardPage() {
  const { data, isLoading } = useDashboardData()
  const overview = data?.data

  if (isLoading || !overview) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <LoadingCard key={index} />
        ))}
      </div>
    )
  }

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Farm Command"
        title="Good morning, Farmer"
        description="Track weather, field performance, and AI-generated crop risks in a single premium operational dashboard."
        action={<Button>Generate Daily Brief</Button>}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {overview.metrics.map((metric) => {
          const iconMap = {
            Leaf,
            Droplets,
            Thermometer,
            TriangleAlert: ShieldAlert,
          }
          const Icon = iconMap[metric.icon as keyof typeof iconMap] ?? Leaf
          return (
            <StatCard
              key={metric.label}
              title={metric.label}
              value={metric.value}
              change={metric.change}
              icon={Icon}
              tone={metric.tone}
            />
          )
        })}
      </div>

      <div className="page-grid">
        <Card className="xl:col-span-4">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <CardTitle>Weather Snapshot</CardTitle>
              <CardDescription>{overview.weather.summary}</CardDescription>
            </div>
            <Badge tone="info">Live</Badge>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-border/70 bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Temperature</p>
              <p className="mt-2 text-3xl font-semibold">{overview.weather.temperature}</p>
            </div>
            <div className="rounded-[1.5rem] border border-border/70 bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Humidity</p>
              <p className="mt-2 text-3xl font-semibold">{overview.weather.humidity}</p>
            </div>
            <div className="rounded-[1.5rem] border border-border/70 bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Rain Probability</p>
              <p className="mt-2 text-3xl font-semibold">{overview.weather.rainfallChance}</p>
            </div>
            <div className="rounded-[1.5rem] border border-border/70 bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Wind</p>
              <p className="mt-2 text-3xl font-semibold">{overview.weather.wind}</p>
            </div>
          </div>
        </Card>

        <ChartCard
          title="Rainfall Prediction"
          description="Expected rainfall for the next seven days across the monitored region."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overview.rainfall}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rainfall" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Field Overview"
          description="Distribution of field health states across all monitored zones."
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={overview.fieldDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={100}
              >
                {overview.fieldDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card className="xl:col-span-4">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest operational updates across your farm network.</CardDescription>
            </div>
            <Button variant="outline">View full log</Button>
          </div>
          <div className="space-y-3">
            {overview.activity.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 rounded-[1.5rem] border border-border/60 bg-background/70 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge>{item.category}</Badge>
                  <span className="text-sm text-muted-foreground">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="xl:col-span-4">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Risk Alerts</CardTitle>
              <CardDescription>Priority items generated by weather, disease, and market engines.</CardDescription>
            </div>
            <Button variant="outline">Review alerts</Button>
          </div>
          <div className="space-y-3">
            {overview.alerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="rounded-3xl border border-border/60 p-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="font-medium">{alert.title}</p>
                  <Badge tone={alert.severity === 'critical' ? 'danger' : 'warning'}>{alert.severity}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{alert.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageSection>
  )
}

export function CropRecommendationPage() {
  const { data } = useQuery({
    queryKey: ['crop-recommendations'],
    queryFn: cropService.getRecommendations,
  })
  const form = useForm<z.infer<typeof cropSchema>>({
    resolver: zodResolver(cropSchema),
    defaultValues: { soilType: 'loamy', rainfall: 90, temperature: 28, ph: 6.5 },
  })

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Crop Planning"
        title="Crop Recommendation"
        description="Model-ready soil and climate inputs designed for later Spring Boot and AI service integration."
      />
      <div className="grid gap-5 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="mb-5">
            <CardTitle>Input Parameters</CardTitle>
            <CardDescription>Capture plot conditions to generate high-confidence crop suggestions.</CardDescription>
          </div>
          <form className="space-y-4">
            <div>
              <Label>Soil type</Label>
              <Controller
                name="soilType"
                control={form.control}
                render={({ field }) => (
                  <SelectField value={field.value} onValueChange={field.onChange} placeholder="Select soil" options={[
                    { label: 'Loamy Soil', value: 'loamy' },
                    { label: 'Clay Soil', value: 'clay' },
                    { label: 'Sandy Soil', value: 'sandy' },
                    { label: 'Black Soil', value: 'black' },
                  ]} />
                )}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Rainfall (mm)</Label>
                <Input type="number" {...form.register('rainfall', { valueAsNumber: true })} />
              </div>
              <div>
                <Label>Temperature (C)</Label>
                <Input type="number" {...form.register('temperature', { valueAsNumber: true })} />
              </div>
            </div>
            <div>
              <Label>Soil pH</Label>
              <Input type="number" step="0.1" {...form.register('ph', { valueAsNumber: true })} />
            </div>
            <Callout
              title="Backend ready"
              description="These fields are already typed and validated for future API integration."
            />
            <Button type="button" className="w-full" onClick={() => toast.success('Recommendation refreshed')}>
              Get recommendation
            </Button>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {data?.data.map((item) => (
            <Card key={item.name} className="glass-card">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <CardTitle>{item.name}</CardTitle>
                    <Badge tone={item.suitability === 'Highly Suitable' ? 'success' : 'warning'}>
                      {item.suitability}
                    </Badge>
                  </div>
                  <CardDescription>{item.rationale}</CardDescription>
                </div>
                <div className="flex-shrink-0 rounded-[1.5rem] border border-border/70 bg-secondary/80 px-5 py-4 text-center">
                  <p className="text-sm text-muted-foreground">Confidence</p>
                  <p className="text-3xl font-semibold text-primary">{item.match}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </PageSection>
  )
}

export function IrrigationAdvisorPage() {
  const { data } = useQuery({
    queryKey: ['irrigation-insight'],
    queryFn: cropService.getIrrigationInsight,
  })
  const form = useForm<z.infer<typeof irrigationSchema>>({
    resolver: zodResolver(irrigationSchema),
    defaultValues: { farm: farms[0], crop: 'tomato', area: 25, moisture: 42 },
  })

  const currentMoisture = useWatch({ control: form.control, name: 'moisture' })
  const recommendation =
    currentMoisture < 45
      ? 'Irrigate within 6 hours using drip cycles of 10,500 liters.'
      : 'Delay irrigation and re-evaluate after the next rainfall update.'

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Water Management"
        title="Irrigation Advisor"
        description="Optimize water application timing, quantity, and field-level strategy with moisture-aware recommendations."
      />
      <div className="grid-3col">
        <Card>
          <div className="mb-5">
            <CardTitle>Field Information</CardTitle>
            <CardDescription>Enter field conditions for a water recommendation.</CardDescription>
          </div>
          <form className="space-y-4">
            <div>
              <Label>Farm</Label>
              <Controller
                name="farm"
                control={form.control}
                render={({ field }) => (
                  <SelectField
                    value={field.value}
                    onValueChange={field.onChange}
                    placeholder="Select farm"
                    options={farms.map((farm) => ({ label: farm, value: farm }))}
                  />
                )}
              />
            </div>
            <div>
              <Label>Crop</Label>
              <Controller
                name="crop"
                control={form.control}
                render={({ field }) => (
                  <SelectField value={field.value} onValueChange={field.onChange} placeholder="Select crop" options={cropOptions} />
                )}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Area (acres)</Label>
                <Input type="number" {...form.register('area', { valueAsNumber: true })} />
              </div>
              <div>
                <Label>Current moisture (%)</Label>
                <Input type="number" {...form.register('moisture', { valueAsNumber: true })} />
              </div>
            </div>
            <Callout title="Water recommendation" description={recommendation} icon={Droplets} />
          </form>
        </Card>
        <ChartCard
          title="Soil Moisture Trend"
          description="Seven-day moisture trend to support irrigation cadence."
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data?.data ?? []}>
              <defs>
                <linearGradient id="moistureFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="moisture" stroke="#16a34a" fill="url(#moistureFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <div className="mb-5">
            <CardTitle>Advisor Notes</CardTitle>
            <CardDescription>Actionable guidance generated from field conditions and trend signals.</CardDescription>
          </div>
          <div className="space-y-3">
            {[
              'Prioritize Block B drip lines first due to the steepest moisture decline.',
              'Pause overhead watering if Tuesday rainfall exceeds 15 mm.',
              'Inspect emitters in south field before next cycle due to reduced efficiency alert.',
            ].map((note) => (
              <div key={note} className="rounded-[1.25rem] border border-border/60 bg-background/70 p-4 text-sm text-muted-foreground">
                {note}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageSection>
  )
}

export function FertilizerAdvisorPage() {
  return (
    <PageSection>
      <SectionHeader
        eyebrow="Nutrient Planning"
        title="Fertilizer Advisor"
        description="Coordinate nutrient applications with crop stage, soil health, and weather windows."
        action={
          <Button variant="outline" onClick={() => toast.success('Fertilizer plan download queued')}>
            <Download className="h-4 w-4" />
            Download plan
          </Button>
        }
      />
      <div className="grid gap-5 grid-cols-1 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <div className="mb-5">
            <CardTitle>Application Schedule</CardTitle>
            <CardDescription>Smart nutrient timing for the next two weeks.</CardDescription>
          </div>
          <div className="space-y-4">
            <Callout
              title="Recommended strategy"
              description="Apply urea in split doses after the next light irrigation cycle to reduce nitrogen loss."
            />
            <div className="rounded-3xl bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Target crop</p>
              <p className="mt-2 text-2xl font-semibold">Tomato · Flowering Stage</p>
            </div>
            <div className="rounded-3xl bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Soil status</p>
              <p className="mt-2 text-2xl font-semibold">Moderate nitrogen deficit</p>
            </div>
          </div>
        </Card>
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-5">
              <CardTitle>Recommendation Table</CardTitle>
              <CardDescription>Prepared for export and future API-driven nutrient plans.</CardDescription>
            </div>
            <DataTable
              columns={['Fertilizer', 'Quantity', 'Time to Apply', 'Method']}
              rows={fertilizerPlan.map((row) => [row.fertilizer, row.quantity, row.window, row.method])}
            />
          </Card>
        </div>
      </div>
    </PageSection>
  )
}

export function DiseaseDetectionPage() {
  const [preview, setPreview] = useState<string | null>(null)
  const [diagnosisReady, setDiagnosisReady] = useState(false)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0]
      if (!file) return
      setPreview(URL.createObjectURL(file))
      setDiagnosisReady(true)
      toast.success('Leaf image uploaded for analysis')
    },
  })

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Plant Health"
        title="Disease Detection"
        description="Upload plant images to preview future AI-assisted disease classification, confidence scoring, and treatment guidance."
      />
      <div className="grid-3col">
        <Card>
          <div className="mb-5">
            <CardTitle>Image Upload</CardTitle>
            <CardDescription>Drop a crop or leaf image for disease assessment.</CardDescription>
          </div>
          <div
            {...getRootProps()}
            className="flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-primary/35 bg-primary/5 p-6 text-center"
          >
            <input {...getInputProps()} />
            <div className="rounded-full bg-primary/10 p-4 text-primary">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="mt-4 text-base font-medium">
              {isDragActive ? 'Drop the image here' : 'Drag and drop a crop image here'}
            </p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              JPG, PNG, or WEBP images with clear leaf visibility provide the highest diagnostic confidence.
            </p>
          </div>
        </Card>
        <Card>
          <div className="mb-5">
            <CardTitle>Image Preview</CardTitle>
            <CardDescription>Preview the selected image before AI analysis.</CardDescription>
          </div>
          <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-[1.75rem] border border-border/70 bg-secondary/60">
            {preview ? (
              <img src={preview} alt="Uploaded crop preview" className="h-full w-full object-cover" />
            ) : (
              <EmptyState
                title="No image selected"
                description="Upload a leaf image to preview the diagnostic pipeline."
              />
            )}
          </div>
        </Card>
        <Card>
          <div className="mb-5">
            <CardTitle>Prediction Card</CardTitle>
            <CardDescription>Mock result designed for future FastAPI integration.</CardDescription>
          </div>
          <div className="space-y-4">
            <div className="rounded-[1.5rem] border border-border/70 bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Detected disease</p>
              <p className="mt-2 text-2xl font-semibold">{diagnosisReady ? 'Early Blight' : 'Waiting for upload'}</p>
            </div>
            <div className="rounded-3xl bg-secondary/60 p-4">
              <p className="text-sm text-muted-foreground">Confidence score</p>
              <p className="mt-2 text-2xl font-semibold text-primary">{diagnosisReady ? '92%' : '--'}</p>
            </div>
            <Callout
              title="Treatment suggestion"
              description={
                diagnosisReady
                  ? 'Isolate affected plants, improve airflow, and apply a registered fungicide after label review.'
                  : 'Treatment guidance will appear after an image is uploaded.'
              }
              icon={ScanSearch}
            />
          </div>
        </Card>
      </div>
    </PageSection>
  )
}

export function WeatherForecastPage() {
  const { data: forecast } = useQuery({ queryKey: ['forecast'], queryFn: weatherService.getForecast })
  const { data: rainfall } = useQuery({ queryKey: ['rainfall-trend'], queryFn: weatherService.getRainfallTrend })

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Climate Intelligence"
        title="Weather Forecast"
        description="Use seven-day weather projections to coordinate irrigation, spraying, and field labor planning."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Current Weather" value="Partly Cloudy" change="Updated 10 min ago" icon={CloudRain} tone="info" />
        <StatCard title="Humidity" value="74%" change="Stable conditions" icon={Droplets} tone="warning" />
        <StatCard title="Wind Speed" value="14 km/h" change="Favorable for spraying" icon={TrendingUp} tone="success" />
        <StatCard title="Rainfall" value="42%" change="Tuesday risk elevated" icon={BellRing} tone="danger" />
      </div>
      <div className="grid gap-5 grid-cols-1 lg:grid-cols-2">
        <ChartCard title="Rainfall Chart" description="Projected rainfall pattern for the upcoming week.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rainfall?.data ?? []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rainfall" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <div className="mb-5">
            <CardTitle>7-Day Forecast</CardTitle>
            <CardDescription>Daily temperature, humidity, and rainfall outlook.</CardDescription>
          </div>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            {forecast?.data.map((day) => (
              <div key={day.day} className="rounded-[1.5rem] border border-border/60 bg-background/70 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-semibold text-sm">{day.day}</p>
                  <Badge tone={day.rain === '78%' ? 'danger' : 'info'}>{day.condition}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Temp: {day.temp}</p>
                <p className="text-xs text-muted-foreground">Humidity: {day.humidity}</p>
                <p className="text-xs text-muted-foreground">Rain: {day.rain}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageSection>
  )
}

export function MarketPricesPage() {
  const { data: prices } = useQuery({ queryKey: ['market-prices'], queryFn: marketService.getPrices })
  const { data: trend } = useQuery({ queryKey: ['market-trend'], queryFn: marketService.getTrend })

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Market Intelligence"
        title="Market Prices"
        description="Track live commodity movement, compare historical trends, and identify favorable selling windows."
      />
      <div className="space-y-5">
        <Card>
          <div className="mb-5">
            <CardTitle>Live Prices</CardTitle>
            <CardDescription>Snapshot of current crop prices from monitored markets.</CardDescription>
          </div>
          <div className="space-y-3">
            {prices?.data.map((row) => (
              <div key={row.crop} className="rounded-[1.5rem] border border-border/60 bg-background/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{row.crop}</p>
                    <p className="text-sm text-muted-foreground">{row.market}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{row.price}</p>
                    <Badge tone={row.change.startsWith('-') ? 'danger' : 'success'}>{row.change}</Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <div className="grid-2col">
          <ChartCard title="Historical Trend" description="Average market trajectory for the selected crop.">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend?.data ?? []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
          <Card>
            <div className="mb-5">
              <CardTitle>Trending Crops</CardTitle>
              <CardDescription>Top movers based on price momentum and reduced arrivals.</CardDescription>
            </div>
            <div className="space-y-3">
              {marketRows.slice(0, 3).map((row) => (
                <div key={row.crop} className="rounded-[1.25rem] border border-border/60 bg-secondary/60 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-semibold">{row.crop}</p>
                    <Badge tone="success">{row.change}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{row.updated}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageSection>
  )
}

export function ProfitPredictionPage() {
  const { data } = useQuery({ queryKey: ['profit-forecast'], queryFn: marketService.getProfitForecast })

  const totals = useMemo(() => {
    const points = data?.data ?? []
    const revenue = points.reduce((sum, item) => sum + (item.revenue ?? 0), 0)
    const expenses = points.reduce((sum, item) => sum + (item.expenses ?? 0), 0)
    const profit = points.reduce((sum, item) => sum + (item.profit ?? 0), 0)
    return { revenue, expenses, profit }
  }, [data])

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Financial Planning"
        title="Profit Prediction"
        description="Estimate farm revenue, expenses, and seasonal margin using production and market assumptions."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Revenue" value={`INR ${totals.revenue.toLocaleString()}`} change="Projected seasonal revenue" icon={WalletCards} tone="success" />
        <StatCard title="Expenses" value={`INR ${totals.expenses.toLocaleString()}`} change="Operational input costs" icon={MapPinned} tone="warning" />
        <StatCard title="Estimated Profit" value={`INR ${totals.profit.toLocaleString()}`} change="Projected farm margin" icon={TrendingUp} tone="info" />
      </div>
      <ChartCard title="Profit Trend" description="Monthly revenue, expenses, and net margin trend.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data?.data ?? []}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#16a34a" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expenses" fill="#0f766e" radius={[8, 8, 0, 0]} />
            <Bar dataKey="profit" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </PageSection>
  )
}

export function AIAssistantPage() {
  const { data: thread } = useQuery({ queryKey: ['assistant-thread'], queryFn: aiService.getThread })
  const { data: prompts } = useQuery({ queryKey: ['assistant-prompts'], queryFn: aiService.getPrompts })
  const { data: insights } = useQuery({ queryKey: ['assistant-insights'], queryFn: aiService.getInsights })
  const [messages, setMessages] = useState<Awaited<ReturnType<typeof aiService.getThread>>['data']>([])
  const [draft, setDraft] = useState('')
  const activeMessages = messages.length > 0 ? messages : (thread?.data ?? [])

  const sendMessage = (message: string) => {
    if (!message.trim()) return
    const next = [...activeMessages, { id: crypto.randomUUID(), role: 'user' as const, content: message }]
    setMessages(next)
    setDraft('')
    window.setTimeout(() => {
      setMessages([
        ...next,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content:
            'Based on current soil moisture and rainfall outlook, reduce irrigation frequency by one cycle and prioritize tomato disease scouting in Block B.',
        },
      ])
    }, 450)
  }

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Conversational AI"
        title="AI Assistant"
        description="Professional chat workspace for agronomy insight, operational planning, and fast question-driven guidance."
      />
      <div className="grid-2col">
        <Card>
          <div className="mb-5">
            <CardTitle>Chat Workspace</CardTitle>
            <CardDescription>Ask about irrigation, crop risks, fertilizer timing, or market strategy.</CardDescription>
          </div>
          <div className="space-y-3">
            {activeMessages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] rounded-[1.5rem] px-4 py-3 text-sm ${
                  message.role === 'assistant'
                    ? 'bg-secondary text-foreground'
                    : 'ml-auto bg-primary text-primary-foreground'
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Textarea
              className="min-h-[88px]"
              placeholder="Ask the AI assistant about today's field risks or the best crop strategy."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <Button className="sm:self-end" onClick={() => sendMessage(draft)}>
              <SendHorizontal className="h-4 w-4" />
              Send
            </Button>
          </div>
        </Card>
        <div className="space-y-5">
          <Card>
            <div className="mb-5">
              <CardTitle>Suggested Questions</CardTitle>
              <CardDescription>Quick prompts for actionable farm guidance.</CardDescription>
            </div>
            <div className="space-y-3">
              {(prompts?.data ?? assistantPrompts).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="w-full rounded-[1.25rem] border border-border/60 bg-background/70 px-4 py-3 text-left text-sm transition hover:bg-secondary"
                  onClick={() => sendMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </Card>
          <Card>
            <div className="mb-5">
              <CardTitle>Insight Cards</CardTitle>
            </div>
            <div className="space-y-3">
              {(insights?.data ?? []).map((item) => (
                <div key={item.id} className="rounded-[1.25rem] border border-border/60 bg-secondary/60 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    <p className="font-medium text-sm">{item.title}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageSection>
  )
}

export function AlertsPage() {
  const weatherAlerts = alerts.filter((item) => item.source.includes('Weather'))
  const cropAlerts = alerts.filter((item) => item.source.includes('Crop') || item.source.includes('Equipment'))
  const marketAlerts = alerts.filter((item) => item.source.includes('Market'))

  const renderAlerts = (items: typeof alerts) => (
    <div className="space-y-3">
      {items.map((alert) => (
        <Card key={alert.id}>
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <CardTitle>{alert.title}</CardTitle>
                <Badge tone={alert.severity === 'critical' ? 'danger' : alert.severity === 'high' ? 'warning' : 'info'}>
                  {alert.severity}
                </Badge>
              </div>
              <CardDescription>{alert.description}</CardDescription>
            </div>
            <div className="text-sm text-muted-foreground">{alert.time}</div>
          </div>
        </Card>
      ))}
    </div>
  )

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Monitoring"
        title="Alerts"
        description="Consolidated weather, crop, disease, and market alerts for proactive farm operations."
      />
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Alerts</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
          <TabsTrigger value="crop">Crop</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>
        <TabsContent value="all">{renderAlerts(alerts)}</TabsContent>
        <TabsContent value="weather">{renderAlerts(weatherAlerts)}</TabsContent>
        <TabsContent value="crop">{renderAlerts(cropAlerts)}</TabsContent>
        <TabsContent value="market">{renderAlerts(marketAlerts)}</TabsContent>
      </Tabs>
    </PageSection>
  )
}

export function ReportsPage() {
  const { data: reportData } = useQuery({ queryKey: ['report-data'], queryFn: marketService.getReports })
  const { data: profitData } = useQuery({ queryKey: ['report-profit'], queryFn: marketService.getProfitForecast })
  const [open, setOpen] = useState(false)

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Analytics"
        title="Reports"
        description="Operational charts, KPI comparisons, and export-ready tables for agronomy and finance stakeholders."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" onClick={() => setOpen(true)}>
              Export PDF
            </Button>
            <Button onClick={() => toast.success('Excel export prepared')}>Export Excel</Button>
          </div>
        }
      />
      <div className="space-y-5">
        <ChartCard title="Seasonal Profit Performance" description="Revenue and profit distribution across recent months.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={profitData?.data ?? []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={3} />
              <Line type="monotone" dataKey="profit" stroke="#f59e0b" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card>
          <CardTitle>KPI Benchmark Table</CardTitle>
          <CardDescription>Compare key agronomic performance indicators against benchmarks.</CardDescription>
          <div className="mt-5">
            <DataTable
              columns={['Metric', 'Current', 'Benchmark', 'Variance']}
              rows={(reportData?.data ?? reportRows).map((row) => [
                row.label,
                row.current,
                row.benchmark,
                row.variance,
              ])}
            />
          </div>
        </Card>
      </div>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Export Report"
        description="Choose a report package for download."
      >
        <div className="space-y-3">
          {['Executive summary', 'Agronomy performance', 'Financial outlook'].map((item) => (
            <button
              key={item}
              type="button"
              className="w-full rounded-2xl border border-border px-4 py-3 text-left hover:bg-secondary"
              onClick={() => {
                toast.success(`${item} export started`)
                setOpen(false)
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </Modal>
    </PageSection>
  )
}

export function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [aiBriefEnabled, setAiBriefEnabled] = useState(true)

  return (
    <PageSection>
      <SectionHeader
        eyebrow="Configuration"
        title="Settings"
        description="Manage profile details, farm information, preferences, and operational notifications."
      />
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="farm">Farm Info</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Primary account owner and operator details.</CardDescription>
              <div className="mt-5 grid gap-4">
                <div>
                  <Label>Full name</Label>
                  <Input defaultValue="Ramesh Kumar" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue="farmer@smartfarmer.ai" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input defaultValue="+91 98765 43210" />
                </div>
              </div>
            </Card>
            <Card>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Control critical farm alerts and AI brief delivery.</CardDescription>
              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-border/60 p-4">
                  <div>
                    <p className="font-medium">Operational alerts</p>
                    <p className="text-sm text-muted-foreground">Weather, disease, and equipment alerts</p>
                  </div>
                  <SwitchField checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-border/60 p-4">
                  <div>
                    <p className="font-medium">Daily AI brief</p>
                    <p className="text-sm text-muted-foreground">Morning farm summary and priority actions</p>
                  </div>
                  <SwitchField checked={aiBriefEnabled} onCheckedChange={setAiBriefEnabled} />
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="farm">
          <div className="grid gap-5 lg:grid-cols-3">
            <Card>
              <CardTitle>Farm Information</CardTitle>
              <CardDescription>Primary farm and geography metadata.</CardDescription>
              <div className="mt-5 space-y-4">
                <Input defaultValue="Green Valley Farm" />
                <Input defaultValue="25 acres" />
                <Input defaultValue="Hyderabad, Telangana" />
              </div>
            </Card>
            <Card>
              <CardTitle>Soil Profile</CardTitle>
              <CardDescription>Baseline soil characteristics used across recommendations.</CardDescription>
              <div className="mt-5 space-y-3">
                <Badge>Loamy soil</Badge>
                <Badge tone="info">pH 6.5</Badge>
                <Badge tone="success">Organic matter 2.1%</Badge>
              </div>
            </Card>
            <Card>
              <CardTitle>Connected Services</CardTitle>
              <CardDescription>Prepared for future integration with backend and AI services.</CardDescription>
              <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                <p>Spring Boot REST API: pending</p>
                <p>FastAPI AI Services: pending</p>
                <p>PostgreSQL cluster: pending</p>
                <p>JWT and RBAC policies: pending</p>
              </div>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="preferences">
          <Card>
            <CardTitle>Platform Preferences</CardTitle>
            <CardDescription>Personalize language, units, and regional defaults.</CardDescription>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Input defaultValue="English" />
              <Input defaultValue="Celsius" />
              <Input defaultValue="Millimeters" />
              <Input defaultValue="INR" />
            </div>
            <Button className="mt-5" onClick={() => toast.success('Preferences saved successfully')}>
              Save preferences
            </Button>
          </Card>
        </TabsContent>
      </Tabs>
    </PageSection>
  )
}

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Card className="max-w-lg text-center">
        <Badge className="mb-4">404</Badge>
        <h1 className="text-4xl font-semibold">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          The page you are looking for does not exist or may have moved.
        </p>
        <Button className="mt-6" onClick={() => navigate('/dashboard')}>
          Return to dashboard
        </Button>
      </Card>
    </div>
  )
}
