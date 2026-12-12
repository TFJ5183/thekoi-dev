import { useEffect, useRef } from "react"
import { Button } from "~/components/ui/button"

export function meta() {
  return [
    { title: "Drk. — Branding Studio" },
    {
      name: "description",
      content:
        "Drk. designs identities for brands that look their best after dark.",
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

function Flames() {
  return (
    <>
      <div className="hero-glow absolute inset-0" />
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="gBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.15" stopColor="var(--flame-deep)" stopOpacity="0" />
            <stop
              offset="0.45"
              stopColor="var(--flame-dark)"
              stopOpacity=".8"
            />
            <stop offset="0.65" stopColor="var(--flame-red)" />
            <stop offset="0.8" stopColor="var(--flame-orange)" />
            <stop offset="1" stopColor="var(--flame-warm)" />
          </linearGradient>
          <linearGradient id="gRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--flame-deep)" stopOpacity="0" />
            <stop offset="0.3" stopColor="var(--flame-dark)" stopOpacity=".8" />
            <stop offset="0.52" stopColor="var(--flame-orange)" />
            <stop offset="0.69" stopColor="var(--flame-warm)" />
            <stop offset="1" stopColor="var(--flame-yellow)" />
          </linearGradient>
          <radialGradient id="gCorner" cx="1" cy="0" r="1">
            <stop offset="0" stopColor="var(--flame-highlight)" />
            <stop
              offset="0.35"
              stopColor="var(--flame-warm)"
              stopOpacity=".9"
            />
            <stop offset="1" stopColor="var(--flame-orange)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mxBottom" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff" stopOpacity=".25" />
          </linearGradient>
          <linearGradient id="myRight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".45" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity=".3" />
          </linearGradient>
          <mask
            id="mBottom"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="url(#mxBottom)" />
          </mask>
          <mask
            id="mRight"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="url(#myRight)" />
          </mask>
        </defs>
        <g mask="url(#mBottom)">
          <rect
            x="-10%"
            y="45%"
            width="120%"
            height="75%"
            fill="url(#gBottom)"
          />
          <rect
            x="-10%"
            y="60%"
            width="120%"
            height="60%"
            fill="url(#gBottom)"
            opacity=".7"
            style={{ mixBlendMode: "screen" }}
          />
        </g>
        <g mask="url(#mRight)">
          <rect
            x="55%"
            y="-10%"
            width="65%"
            height="120%"
            fill="url(#gRight)"
          />
          <rect
            x="65%"
            y="-10%"
            width="55%"
            height="120%"
            fill="url(#gRight)"
            opacity=".7"
            style={{ mixBlendMode: "screen" }}
          />
        </g>
        <circle
          cx="100%"
          cy="0"
          r="34%"
          fill="url(#gCorner)"
          style={{ mixBlendMode: "screen" }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_30%_38%,#050505_30%,rgba(5,5,5,.85)_55%,transparent_100%)]" />
    </>
  )
}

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
    <div className="min-h-screen bg-[#030303] text-white antialiased">
      <div
        className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]"
        aria-hidden="true"
      />
      <nav
        ref={nav}
        aria-label="Main navigation"
        className="invisible fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-gradient-to-b from-[#030303]/90 to-transparent px-6 py-5 opacity-0 sm:px-10"
      >
        <a href="#top" className="text-xl font-black tracking-[-0.06em]">
          Drk.
        </a>
        <div className="flex gap-6 text-sm text-white/80">
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </nav>
      <section ref={hero} id="top" className="relative h-[240vh]">
        <div className="sticky top-0 h-screen overflow-hidden bg-[#030303]">
          <div ref={card} className="hero-card absolute inset-0 bg-[#050505]">
            <Flames />
            <div className="hero-content relative flex h-full flex-col justify-between">
              <p className="self-end text-xs tracking-wide text-white/80">
                www.drkbrand.com
              </p>
              <h1
                ref={word}
                className="origin-left text-[clamp(72px,24vw,280px)] leading-none font-black tracking-[-0.06em]"
              >
                Drk<span>.</span>
              </h1>
              <p className="text-xs tracking-wide text-white/80">
                Branding Mockup &nbsp; P 0123456 789
              </p>
            </div>
          </div>
        </div>
      </section>
      <main className="relative z-10 bg-[#030303]">
        <section className="mx-auto max-w-5xl px-6 py-32 sm:px-10 sm:py-44">
          <p className="max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
            We design identities for brands that look their best after dark.
          </p>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60">
            Drk. is a small branding studio. We work on logos, packaging and
            websites, and we keep the team small so you always talk to the
            people doing the work.
          </p>
        </section>
        <section
          id="services"
          className="mx-auto max-w-5xl px-6 pb-32 sm:px-10 sm:pb-44"
        >
          <h2 className="text-sm text-white/60">What we make</h2>
          <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {services.map(([name, description]) => (
              <li
                key={name}
                className="grid gap-2 py-8 sm:grid-cols-[1fr_2fr] sm:gap-10"
              >
                <h3 className="text-2xl font-medium tracking-tight">{name}</h3>
                <p className="text-white/60">{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="contact" className="relative overflow-hidden">
          <div className="contact-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-5xl px-6 py-32 sm:px-10 sm:py-44">
            <h2 className="text-4xl leading-none font-black tracking-[-0.05em] sm:text-7xl">
              Start a project.
            </h2>
            <Button
              asChild
              variant="link"
              className="mt-8 h-auto p-0 text-lg font-normal text-white underline decoration-white/30 underline-offset-8 hover:decoration-white"
            >
              <a href="mailto:hello@drkbrand.com">hello@drkbrand.com</a>
            </Button>
            <p className="mt-40 text-xs text-white/60">Drk. Branding Studio</p>
          </div>
        </section>
      </main>
    </div>
  )
}
