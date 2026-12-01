import React from 'react'
import { ThemeProvider } from './theme-provider'
import QueryProvider from './query-provider'
import { RouteGuard } from '@/components/web/auth/route-guard'

export default function Providers({children}:{children:React.ReactNode}) {
  return (
    <QueryProvider>
    <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem>
      <RouteGuard>
        {children}
      </RouteGuard>
    </ThemeProvider>
    </QueryProvider>
  )
}
