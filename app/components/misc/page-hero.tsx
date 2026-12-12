import { Link } from "react-router"
import Flames from "~/components/misc/flames"
import { FlameColorToggle } from "~/components/theme/flame-color-toggle"
import { ModeToggle } from "~/components/theme/mode-toggle"

export default function PageHero({ title, label }: { title: string; label: string }) {
  return (
    <header className="p-4 sm:p-6">
      <div className="relative min-h-72 overflow-hidden rounded-[28px] bg-background text-foreground sm:min-h-80">
        <Flames />
        <div className="relative flex min-h-72 flex-col justify-between p-6 sm:min-h-80 sm:p-10">
          <nav aria-label="Page navigation" className="flex items-center justify-between">
            <Link to="/" className="text-xl font-black tracking-[-0.06em]">
              TFJ.
            </Link>
            <div className="flex items-center gap-2">
              <FlameColorToggle />
              <ModeToggle />
            </div>
          </nav>
          <div className="pt-16">
            <p className="mb-3 text-xs tracking-wide text-foreground/80">{label}</p>
            <h1 className="text-5xl leading-none font-black tracking-[-0.06em] sm:text-7xl">
              {title}
            </h1>
          </div>
        </div>
      </div>
    </header>
  )
}