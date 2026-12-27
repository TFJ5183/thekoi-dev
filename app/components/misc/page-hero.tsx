import { useEffect, useRef } from "react"
import Flames from "~/components/misc/flames"
import MainHeader from "~/components/layout/main-header"
import { Link } from "react-router"

// Sub-Main page flame hero
export default function PageHero({
  title,
  label,
}: {
  title: string
  label: string
}) {
  const hero = useRef<HTMLElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (!hero.current || !nav.current) return
      const progress = Math.min(
        1,
        Math.max(
          0,
          -hero.current.getBoundingClientRect().top / hero.current.offsetHeight
        )
      )
      const opacity = Math.min(1, Math.max(0, (progress - 0.2) / 0.65))
      nav.current.style.opacity = String(opacity)
      nav.current.style.visibility = opacity > 0.5 ? "visible" : "hidden"
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    update()
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header ref={hero} className="p-4 sm:p-6">
      <MainHeader ref={nav} scrollReveal />
      <div className="relative min-h-72 overflow-hidden rounded-[28px] bg-background text-foreground sm:min-h-80">
        <Flames />
        <div className="relative flex min-h-72 flex-col justify-between p-6 sm:min-h-80 sm:p-10">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-black tracking-[-0.06em]">
              TFJ<span className="text-flame-main">.</span>
            </Link>
          </div>
          <div className="pt-16">
            <p className="mb-3 text-xs tracking-wide text-foreground/80">
              {label}
            </p>
            <h1 className="text-5xl leading-none font-black tracking-[-0.06em] sm:text-7xl">
              {title}
            </h1>
          </div>
        </div>
      </div>
    </header>
  )
}
