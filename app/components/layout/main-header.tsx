import UltimateThemeMenu from "@/components/theme/ulimate-theme-menu"
import { cn } from "cn"
import { forwardRef } from "react"
import { Link, useLocation } from "react-router"

// Main header for all pages
const MainHeader = forwardRef<HTMLElement, { scrollReveal?: boolean }>(
  function MainHeader({ scrollReveal = false }, ref) {
    const { pathname } = useLocation()

    // One entry type
    type EntryTyp = {
      target: string
      display: string
    }

    // Entries
    const entries: EntryTyp[] = [
      {
        target: "/about-me",
        display: "About",
      },
      {
        target: "/setup",
        display: "Setup",
      },
      {
        target: "/projects",
        display: "Projects",
      },
      {
        target: "/socials",
        display: "Socials",
      },
      {
        target: "/webring",
        display: "Webring",
      },
    ]

    // Additional classes if on this page
    function isSelected(pathName: string, currentPath: string): string {
      return pathName === currentPath ? "underline underline-offset-2" : ""
    }

    // Display
    return (
      <nav
        ref={ref}
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-linear-to-b from-background/90 to-transparent px-4 py-5 sm:px-10 ${scrollReveal ? "invisible opacity-0" : ""}`}
      >
        <Link to="/" className="text-xl font-black tracking-[-0.06em]">
          TFJ<span className="text-flame-main">.</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-foreground/80 sm:gap-6 sm:text-sm">
          {entries.map((entry) => (
            <Link
              key={entry.target}
              to={entry.target}
              className={cn(
                "hover:text-foreground",
                isSelected(entry.target, pathname)
              )}
            >
              {entry.display}
            </Link>
          ))}
          <UltimateThemeMenu />
        </div>
      </nav>
    )
  }
)

// Export
export default MainHeader
