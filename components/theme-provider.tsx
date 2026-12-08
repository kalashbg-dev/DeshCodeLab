"use client"

import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes"

// Always render the provider: its inline script applies the stored theme before first paint.
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
