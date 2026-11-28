import React from 'react'
import UserProvider from './user-provider'
import { ThemeProvider } from './theme-provider'
import { CategoryProvider } from './category-provider'
import ProductProvider from './product-provider'
import QueryProvider from './query-provider'

export default function Providers({children}:{children:React.ReactNode}) {
  return (
    <QueryProvider>
    <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem>
    <UserProvider>
      <ProductProvider>
    <CategoryProvider>
        {children}
    </CategoryProvider>
    </ProductProvider>
    </UserProvider>
    </ThemeProvider>
    </QueryProvider>
  )
}
