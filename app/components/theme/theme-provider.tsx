import { createContext, useContext, useEffect, useState } from "react"

// Theme typ
export const Theme = ["dark", "light", "system"] as const
export type Theme = (typeof Theme)[number]

// Flame color typ
export const FlameColor = [
  "fire",
  "blue",
  "violet",
  "green",
  "golden",
  "blue-purple",
  "ice-blue",
] as const
export type FlameColor = (typeof FlameColor)[number]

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

// Inital state
const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
  flameColor: "fire",
  setFlameColor: () => null,
}

// Context
const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

// Provider
export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [flameColor, setFlameColor] = useState<FlameColor>("fire")

  // On load
  useEffect(() => {
    const storage = window.localStorage

    // Storage is unavailable
    if (!storage) {
      return
    }

    // Gets saved color
    const stored = storage.getItem("flame-color")

    // Is a color
    if (isFlameColor(stored)) {
      setFlameColor(stored)
    }
  }, [])

  // Applies flame color
  useEffect(() => {
    document.documentElement.dataset.flameColor = flameColor
  }, [flameColor])

  // Saves theme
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
      root.classList.add(
        theme === "system" ? (media.matches ? "dark" : "light") : theme
      )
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

const isFlameColor = (value: string | null): value is FlameColor => {
  return value !== null && (FlameColor as readonly string[]).includes(value)
}
