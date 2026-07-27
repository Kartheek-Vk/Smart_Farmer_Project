import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { type PropsWithChildren, useState } from 'react'

import { AppProviders } from '@/context/app-context'

export function Providers({ children }: PropsWithChildren) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      <AppProviders>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            className: '!rounded-2xl !border !border-border/60 !bg-background !text-foreground',
          }}
        />
      </AppProviders>
    </QueryClientProvider>
  )
}
