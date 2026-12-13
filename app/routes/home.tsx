import { DotIcon } from "lucide-react"
import { useEffect, useRef } from "react"
import { Link } from "react-router"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import Flames from "~/components/misc/flames"
import UltimateThemeMenu from "~/components/theme/ulimate-theme-menu"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphTitle from "~/components/typography/paragraph-title"
import CopyButton from "~/components/ui/copy-button"
import { discord } from "~/routes/socials"

// Meta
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
    <PageLayout>
      {/* Header */}
      <nav
        ref={nav}
        className="invisible fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-linear-to-b from-background/90 to-transparent px-4 py-5 opacity-0 sm:px-10"
      >
        <a href="#top" className="text-xl font-black tracking-[-0.06em]">
          TFJ.
        </a>
        <div className="flex items-center gap-2 text-xs text-foreground/80 sm:gap-6 sm:text-sm">
          <Link to="/about-me" className="hover:text-foreground">
            About
          </Link>
          <Link to="/socials" className="hover:text-foreground">
            Socials
          </Link>
          <Link to="/projects" className="hover:text-foreground">
            Projects
          </Link>
          <div className="flex items-center gap-2">
            <UltimateThemeMenu />
          </div>
        </div>
      </nav>

      {/* Hero */}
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
                <p className="text-xs tracking-wide text-foreground/80">
                  thekoi.dev
                </p>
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

      {/* Page content */}
      <PageContainer top>
        {/* Hero */}
        <section id="hero">
          <PageTitle>
            We design identities for brands that look their best after dark.
          </PageTitle>
          <Paragraph>
            Drk. is a small branding studio. We work on logos, packaging and
            websites, and we keep the team small so you always talk to the
            people doing the work.
          </Paragraph>
        </section>

        {/* Services */}
        <section id="services">
          <ParagraphTitle>What we make</ParagraphTitle>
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

        {/* Contact */}
        <section id="contact">
          <ParagraphTitle>Say hi</ParagraphTitle>
          <Paragraph>
            happily via Discord (
            <CopyButton
              content={discord.username ?? "*ERROR*"}
              variant="ghost"
              size="sm"
            >
              {discord.username}
            </CopyButton>
            ) or on{" "}
            <Link to="/socials" className="simple-link">
              other platforms
            </Link>
          </Paragraph>
        </section>
      </PageContainer>

      {/* Footer */}
      <Footer>
        <Paragraph>TFJ_5183.</Paragraph>
        <Paragraph className="flex gap-2">
          <span>MIT (c) {new Date().getFullYear()}</span>
          <DotIcon />
          <Link to="/" className="simple-link">
            References
          </Link>
        </Paragraph>
      </Footer>
    </PageLayout>
  )
}
