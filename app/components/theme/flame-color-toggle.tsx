import { Palette } from "lucide-react"

import { useTheme } from "~/components/theme/theme-provider"
import { Button } from "~/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"

export function FlameColorToggle() {
  const { flameColor, setFlameColor } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Choose flame color</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={flameColor} onValueChange={(value) => {
          if (value === "fire" || value === "blue" || value === "violet" || value === "green" || value === "golden" || value === "blue-purple") {
            setFlameColor(value)
          }
        }}>
          <DropdownMenuRadioItem value="fire">Fire</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="blue">Blue</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="violet">Violet</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="green">Green</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="golden">Golden</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="blue-purple">Blue-purple</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}