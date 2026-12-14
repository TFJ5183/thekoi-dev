"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ChevronDownIcon,
  MonitorSmartphoneIcon,
  MoonIcon,
  PaletteIcon,
  SunIcon,
  type LucideIcon,
} from "lucide-react"
import { useMemo } from "react"
import { FlameColor, Theme, useTheme } from "~/components/theme/theme-provider"

// Theme meta typ
type ThemeMetaTyp = {
  [K in Theme]: {
    icon: LucideIcon
    display: string
  }
}

// Theme meta
const ThemeMeta: ThemeMetaTyp = {
  dark: {
    display: "Dark",
    icon: MoonIcon,
  },
  light: {
    display: "Light",
    icon: SunIcon,
  },
  system: {
    display: "System",
    icon: MonitorSmartphoneIcon,
  },
}

// Flame color meta typ
type FlameColorMetaTyp = {
  [K in FlameColor]: {
    display: string
  }
}

// Flame color meta
const FlameColorMeta: FlameColorMetaTyp = {
  fire: {
    display: "Red (Default)",
  },
  blue: {
    display: "Aqua",
  },
  violet: {
    display: "Violet",
  },
  green: {
    display: "Green",
  },
  golden: {
    display: "Gold",
  },
  "blue-purple": {
    display: "Blue-Purple",
  },
  "ice-blue": {
    display: "Ice Blue",
  },
}

export default function UltimateThemeMenu() {
  const { theme, setTheme, flameColor, setFlameColor } = useTheme()
  const themeMeta = useMemo(() => ThemeMeta[theme], [theme])

  return (
    <ButtonGroup>
      <ButtonGroup>
        {/* Theme */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="bg-background/50!">
              <themeMeta.icon />
              {themeMeta.display}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            {Object.values(Theme).map((thatTheme) => {
              const thatThemeMeta = ThemeMeta[thatTheme]
              return (
                <DropdownMenuItem onClick={() => setTheme(thatTheme)}>
                  <thatThemeMeta.icon />
                  {thatThemeMeta.display}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Flame color */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="bg-background/50!">
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            {Object.values(FlameColor).map((thatFlameColor) => {
              const thatFlameColorMeta = FlameColorMeta[thatFlameColor]

              return (
                <DropdownMenuItem
                  key={thatFlameColor}
                  onClick={() => setFlameColor(thatFlameColor)}
                >
                  <PaletteIcon
                    data-flame-color={thatFlameColor}
                    className="text-flame-main"
                  />
                  {thatFlameColorMeta.display}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </ButtonGroup>
  )
}
