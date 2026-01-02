"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps, useTheme as useNextTheme } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

export function useTheme() {
  const { theme, setTheme, systemTheme } = useNextTheme()

  const applyTheme = (newTheme: string) => {
    // Remove all theme classes
    document.documentElement.classList.remove("light", "dark", "gaming", "glassy")

    if (newTheme === "system") {
      const resolvedTheme = systemTheme || "light"
      document.documentElement.classList.add(resolvedTheme)
    } else {
      document.documentElement.classList.add(newTheme)
    }

    setTheme(newTheme)
  }

  React.useEffect(() => {
    if (theme) {
      applyTheme(theme)
    }
  }, [theme, systemTheme])

  return {
    theme,
    setTheme: applyTheme,
    systemTheme,
  }
}
