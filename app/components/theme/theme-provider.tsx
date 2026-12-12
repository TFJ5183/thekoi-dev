import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light" | "system"
type FlameColor = "fire" | "blue" | "violet" | "green" | "golden" | "blue-purple"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  flameColor: FlameColor
  setFlameColor: (color: FlameColor) => void
}

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  flameColor: "fire",
  setFlameColor: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [flameColor, setFlameColor] = useState<FlameColor>("fire")

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("flame-color")
      if (stored === "fire" || stored === "blue" || stored === "violet" || stored === "green" || stored === "golden" || stored === "blue-purple") {
        setFlameColor(stored)
      }
    } catch {
      // Storage can be unavailable in private browsing or restricted contexts.
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.flameColor = flameColor
  }, [flameColor])

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey)
      if (stored === "light" || stored === "dark" || stored === "system") {
        setTheme(stored)
      }
    } catch {
      // Storage can be unavailable in private browsing or restricted contexts.
    }
  }, [storageKey])

  useEffect(() => {
    const root = window.document.documentElement

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const applyTheme = () => {
      root.classList.remove("light", "dark")
      root.classList.add(theme === "system" ? (media.matches ? "dark" : "light") : theme)
    }

    applyTheme()
    if (theme === "system") {
      media.addEventListener("change", applyTheme)
      return () => media.removeEventListener("change", applyTheme)
    }
  }, [theme])

  const value = {
    theme,
    flameColor,
    setFlameColor: (color: FlameColor) => {
      try {
        window.localStorage.setItem("flame-color", color)
      } catch {
        // Keep the selected color active even when storage is unavailable.
      }
      setFlameColor(color)
    },
    setTheme: (theme: Theme) => {
      try {
        window.localStorage.setItem(storageKey, theme)
      } catch {
        // Keep the selected theme active even when storage is unavailable.
      }
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
