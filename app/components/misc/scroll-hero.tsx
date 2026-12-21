import { useEffect, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import Flames from "@/components/misc/flames"
import UltimateThemeMenu from "@/components/theme/ulimate-theme-menu"
import MainHeader from "@/components/layout/main-header"

// Main page flame hero
export default function ScrollHero() {
  const hero = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLHeadingElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0
    let lastProgress = -1
    const clamp = (value: number) => Math.min(1, Math.max(0, value))
    const update = () => {
      frame = 0
      if (!hero.current || !card.current || !word.current || !nav.current)
        return
      const height = window.innerHeight
      const progress = clamp(
        -hero.current.getBoundingClientRect().top /
          (hero.current.offsetHeight - height)
      )
      if (progress === lastProgress) return
      lastProgress = progress
      const expand = clamp(progress / 0.55)
      const eased = expand * expand * (3 - 2 * expand)
      const x = Math.max(16, window.innerWidth * 0.04) * (1 - eased)
      const y = Math.max(16, height * 0.06) * (1 - eased)
      card.current.style.clipPath = `inset(${y}px ${x}px ${y}px ${x}px round ${28 * (1 - eased)}px)`
      const fade = clamp((progress - 0.5) / 0.45)
      word.current.style.opacity = String(1 - fade)
      word.current.style.transform = `translateY(${-fade * 40}px) scale(${1 + fade * 0.08})`
      const navOpacity = clamp((progress - 0.7) / 0.25)
      nav.current.style.opacity = String(navOpacity)
      nav.current.style.visibility = navOpacity > 0.5 ? "visible" : "hidden"
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    // Resize listener
    const onResize = () => {
      lastProgress = -1
      schedule()
    }
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", onResize)
    update()

    // Clean up
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <MainHeader ref={nav} scrollReveal />
      <section ref={hero} id="top" className="relative h-[240vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-background">
          <div
            ref={card}
            className="hero-card absolute inset-0 bg-background text-foreground"
          >
            <Flames />
            <div className="hero-content relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <UltimateThemeMenu />
                <Badge variant="secondary">thekoi.dev</Badge>
              </div>
              <h1
                ref={word}
                className="origin-left text-[clamp(72px,24vw,280px)] leading-none font-black tracking-[-0.06em]"
              >
                TFJ<span className="text-flame-main">.</span>
              </h1>
              <p className="text-xs tracking-wide text-foreground/80">
                A personal Portfolio
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
