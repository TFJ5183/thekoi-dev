import { ArrowUpRightIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { Link } from "react-router"
import Flames from "~/components/misc/flames"
import { FlameColorToggle } from "~/components/theme/flame-color-toggle"
import { ModeToggle } from "~/components/theme/mode-toggle"
import { Button } from "~/components/ui/button"
import CopyButton from "~/components/ui/copy-button"
import { discord } from "~/routes/socials"

export function meta() {
  return [
    { title: "The koi [dot] dev" },
    {
      name: "description",
      content: "TheKoiDotDevs aka TFJs own corner of the internet (Portfolio)",
    },
  ]
}

const services = [
  [
    "Identity",
    "Logos, typefaces and color systems, delivered with a guide your team can actually use.",
  ],
  [
    "Packaging",
    "Boxes, labels and print pieces, with finishes chosen and tested on real stock.",
  ],
  [
    "Websites",
    "Fast, responsive sites built from your identity, ready for you to edit and extend.",
  ],
]

export default function Home() {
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
    const onResize = () => {
      lastProgress = -1
      schedule()
    }
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", onResize)
    update()
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <div
        className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]"
        aria-hidden="true"
      />
      <nav
        ref={nav}
        aria-label="Main navigation"
        className="invisible fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-linear-to-b from-background/90 to-transparent px-4 py-5 opacity-0 sm:px-10"
      >
        <a href="#top" className="text-xl font-black tracking-[-0.06em]">
          TFJ.
        </a>
        <div className="flex items-center gap-2 text-xs text-foreground/80 sm:gap-6 sm:text-sm">
          <a href="#services" className="hover:text-foreground">
            Services
          </a>
          <a href="#contact" className="hover:text-foreground">
            Contact
          </a>
          <Link to="/example" className="hover:text-foreground">
            Example
          </Link>
          <div className="flex items-center gap-2">
            <FlameColorToggle />
            <ModeToggle />
          </div>
        </div>
      </nav>
      <section ref={hero} id="top" className="relative h-[240vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-background">
          <div
            ref={card}
            className="hero-card absolute inset-0 bg-background text-foreground"
          >
            <Flames />
            <div className="hero-content relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between gap-4">
                <FlameColorToggle />
                <p className="text-xs tracking-wide text-foreground/80">thekoi.dev</p>
              </div>
              <h1
                ref={word}
                className="origin-left text-[clamp(72px,24vw,280px)] leading-none font-black tracking-[-0.06em]"
              >
                TFJ<span>.</span>
              </h1>
              <p className="text-xs tracking-wide text-foreground/80">
                A personal Portfolio
              </p>
            </div>
          </div>
        </div>
      </section>
      <main className="relative z-10 bg-background">
        <section className="mx-auto max-w-5xl px-6 py-32 sm:px-10 sm:py-44">
          <p className="max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
            We design identities for brands that look their best after dark.
          </p>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-foreground/60">
            Drk. is a small branding studio. We work on logos, packaging and
            websites, and we keep the team small so you always talk to the
            people doing the work.
          </p>
        </section>
        <section
          id="services"
          className="mx-auto max-w-5xl px-6 pb-32 sm:px-10 sm:pb-44"
        >
          <h2 className="text-sm text-foreground/60">What we make</h2>
          <ul className="mt-6 divide-y divide-foreground/10 border-y border-foreground/10">
            {services.map(([name, description]) => (
              <li
                key={name}
                className="grid gap-2 py-8 sm:grid-cols-[1fr_2fr] sm:gap-10"
              >
                <h3 className="text-2xl font-medium tracking-tight">{name}</h3>
                <p className="text-foreground/60">{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="contact" className="relative overflow-hidden">
          <div className="contact-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-5xl px-6 py-32 sm:px-10 sm:py-44">
            <h2 className="text-4xl leading-none font-black tracking-tighter sm:text-7xl">
              Say hi
            </h2>
            <p className="mt-8 flex max-w-xl items-center text-base leading-relaxed text-foreground/60">
              preferably via Discord (
              <CopyButton
                content={discord.username ?? "*ERROR*"}
                variant="ghost"
                size="sm"
              >
                {discord.username}
              </CopyButton>
              ) or my other{" "}
              <Link to="/socials">
                <Button variant="link">other platforms</Button>
              </Link>
            </p>

            <p className="mt-40 text-xs text-foreground/60">TFJ_5183.</p>
            <a
              href="https://github.com/TFJ5183/thekoi-dev"
              target="_blank"
              className="mt-2 flex items-center gap-1 text-xs text-foreground/60"
            >
              MIT (c) {new Date().getFullYear()}
              <ArrowUpRightIcon className="size-4" />
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}
