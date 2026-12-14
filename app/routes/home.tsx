import {
  Code2Icon,
  DotIcon,
  FolderGit2Icon,
  LinkIcon,
  PaletteIcon,
  RocketIcon,
  UserRoundIcon,
  WrenchIcon,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import { BoredomCard } from "~/components/misc/bordem-card"
import Flames from "~/components/misc/flames"
import UltimateThemeMenu from "~/components/theme/ulimate-theme-menu"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphTitle from "~/components/typography/paragraph-title"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"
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

// Specialties / What I do
const specialties = [
  {
    icon: Code2Icon,
    title: "Web & Fullstack Apps",
    category: "Development",
    description:
      "Crafting fast, reactive web applications with TypeScript, React Router, Tailwind CSS, and modern web runtimes.",
  },
  {
    icon: WrenchIcon,
    title: "Tools & Game Modding",
    category: "Minecraft & Utilities",
    description:
      "Developing custom Minecraft plugins, server utilities, texture packs, and scripts that make digital life easier.",
  },
  {
    icon: PaletteIcon,
    title: "Design & UI Aesthetics",
    category: "CADDIS & Styling",
    description:
      "Building dark-mode-first interfaces, experimenting with CADDIS design concepts, and creating subtle animations.",
  },
  {
    icon: RocketIcon,
    title: "Open Source & Experiments",
    category: "Side-Projects",
    description:
      "Exploring new tech stacks, maintaining experimental side-projects, and sharing code with developer communities.",
  },
]

// Tech Stack Categories
const techCategories = [
  {
    name: "Frontend",
    items: [
      {
        name: "TypeScript",
        role: "Primary language for type-safe applications",
      },
      {
        name: "React / React Router",
        role: "Component architecture & fullstack SSR",
      },
      {
        name: "Tailwind CSS",
        role: "Utility-first modern styling & theme engine",
      },
      { name: "HTML / CSS / JS", role: "Core web foundations" },
    ],
  },
  {
    name: "Backend & Runtimes",
    items: [
      { name: "Bun", role: "Blazing fast package manager & server runtime" },
      { name: "Node.js", role: "Backend services and script automation" },
      {
        name: "Java",
        role: "Minecraft plugins, Spigot/Paper & backend utilities",
      },
      { name: "Vite", role: "Modern frontend build tooling" },
    ],
  },
  {
    name: "Tools & Environment",
    items: [
      { name: "Linux", role: "Daily driver server & development environment" },
      {
        name: "Git & GitHub",
        role: "Version control & open-source collaboration",
      },
      { name: "CADDIS", role: "UI & graphic design experiments" },
      { name: "Minecraft", role: "Plugin development & texture pack creation" },
    ],
  },
]

// Fun facts / Bad humor items
const funFacts = [
  {
    fact: "I originally picked up programming just because I wanted to create a custom Minecraft plugin.",
    category: "Origin Story",
  },
  {
    fact: "Why do programmers prefer dark mode? Because light attracts bugs.",
    category: "Developer Humor",
  },
  {
    fact: "Cyberpunk 2077 gave me an existential life crisis. 11/10 would play again.",
    category: "Gaming & Sci-Fi",
  },
  {
    fact: "There are 10 types of people in the world: those who understand binary, and those who don't.",
    category: "Classic Joke",
  },
  {
    fact: "My Satisfactory factory is 90% conveyor spaghetti and 10% running out of concrete.",
    category: "Factory Life",
  },
  {
    fact: "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
    category: "Database Humor",
  },
  {
    fact: "In case of fire: git commit, git push, leave building.",
    category: "Priorities",
  },
  {
    fact: "I'm known for bad/dark humor and sharing completely random fun facts at unexpected moments.",
    category: "Personal Trait",
  },
  {
    fact: "Time is money — literally, if you've seen the sci-fi movie 'In Time'.",
    category: "Movie Quote",
  },
]

// Terminal commands data
const terminalCommands: Record<string, string> = {
  whoami:
    "TFJ (aka TFJ5183 / thekoi.dev) — Software developer & trainee from Germany.",
  status:
    "🟢 Online • Writing code, tinkering with side-projects, enjoying sci-fi.",
  stack:
    "TypeScript • React • React Router • Tailwind CSS • Bun • Node.js • Java • Linux",
  interests:
    "Web Dev, Game Modding (Minecraft), UI Design (CADDIS), Sci-Fi movies & Cyberpunk 2077.",
  contact: "Discord: tfj_5183 | GitHub: @TFJ5183 | More on /socials",
}

export default function Home() {
  const hero = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const word = useRef<HTMLHeadingElement>(null)
  const nav = useRef<HTMLElement>(null)

  // Live German Time (CET/CEST)
  const [localTime, setLocalTime] = useState<string>("")
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Berlin",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
        setLocalTime(timeStr)
      } catch {
        setLocalTime("CET")
      }
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Gimmick 1: Fun fact generator
  const [factIndex, setFactIndex] = useState(0)
  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % funFacts.length)
  }

  // Gimmick 3: Active tech selection
  const [selectedTech, setSelectedTech] = useState<string | null>("TypeScript")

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
      {/* Header Nav */}
      <nav
        ref={nav}
        className="invisible fixed inset-x-0 top-0 z-40 flex items-center justify-between bg-linear-to-b from-background/90 to-transparent px-4 py-5 opacity-0 sm:px-10"
      >
        <a href="#top" className="text-xl font-black tracking-[-0.06em]">
          TFJ<span className="text-flame-main">.</span>
        </a>
        <div className="flex items-center gap-2 text-xs text-foreground/80 sm:gap-6 sm:text-sm">
          <Link to="/about-me" className="hover:text-foreground">
            About
          </Link>
          <Link to="/projects" className="hover:text-foreground">
            Projects
          </Link>
          <Link to="/socials" className="hover:text-foreground">
            Socials
          </Link>
          <div className="flex items-center gap-2">
            <UltimateThemeMenu />
          </div>
        </div>
      </nav>

      {/* Hero Header */}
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

      {/* Page content */}
      <PageContainer top>
        {/* Intro Section - Vertical Stack */}
        <section id="intro" className="space-y-6">
          <PageTitle>
            My own piece of the internet
            <span className="text-flame-main">.</span>
          </PageTitle>

          <div className="flex justify-between gap-10">
            <Paragraph>
              Hi, I'm{" "}
              <strong className="font-semibold text-foreground">TFJ</strong>{" "}
              (also known as TFJ5183 or thekoi.dev). I'm a software developer
              from Germany who got into programming by creating Minecraft
              plugins and now builds modern web applications, tools, and
              creative digital ideas.
            </Paragraph>
            <div className="flex flex-col gap-3 pt-2">
              {/* Projects */}
              <Button
                asChild
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/projects">
                  <FolderGit2Icon className="size-4" />
                  <span>Explore Projects</span>
                </Link>
              </Button>
              {/* About me */}
              <Button
                asChild
                variant="outline"
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/about-me">
                  <UserRoundIcon />
                  <span>More About Me</span>
                </Link>
              </Button>
              {/* Socials */}
              <Button
                asChild
                variant="outline"
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/socials">
                  <LinkIcon />
                  <span>Find Socials</span>
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Bordem card */}
        <section id="bored">
          <ParagraphTitle>Bored? Don't be</ParagraphTitle>
          <Paragraph>
            We'll find something for you to do. Unfortunately, we also have
            opinions.
          </Paragraph>
          <BoredomCard />
        </section>

        {/* Im done with this page */}
        <section id="done">
          <ParagraphTitle>The Rest of the Links</ParagraphTitle>
          <Paragraph>
            Got a bit tired of working on the website and couldn't be bothered
            to finish the rest, so here are the remaining subpages.
          </Paragraph>

          <Paragraph className="flex max-w-none! gap-4">
            {/* About me */}
            <Link to="/about-me" className="flex-1">
              <Button variant="outline" className="w-full">
                <UserRoundIcon />
                About me
              </Button>
            </Link>
            {/* Projects */}
            <Link to="/projects" className="flex-1">
              <Button variant="outline" className="w-full">
                <FolderGit2Icon />
                Projects
              </Button>
            </Link>
            {/* Socials */}
            <Link to="/socials" className="flex-1">
              <Button variant="outline" className="w-full">
                <LinkIcon />
                Socials
              </Button>
            </Link>
          </Paragraph>
          <Paragraph>
            btw you could've found every link the header lol
          </Paragraph>
        </section>

        {/* Contact / Social Channels - Vertical Stack with Flame Glow */}
        <section id="contact" className="relative pt-10">
          <ParagraphTitle>Say hi</ParagraphTitle>
          <Paragraph className="flex items-center gap-5">
            <div className="grid h-full grid-cols-1 gap-3">
              <Link to="/socials">
                <Button variant="outline" size="icon-lg">
                  <LinkIcon />
                </Button>
              </Link>
            </div>

            <div className="items-center">
              Feel free to reach out via Discord (
              <CopyButton
                content={discord.username ?? "*ERROR*"}
                variant="ghost"
                size="sm"
                className="px-1 py-0"
              >
                {discord.username}
              </CopyButton>
              ), <br /> or connect across any other platform.
            </div>
          </Paragraph>
        </section>
      </PageContainer>

      {/* Footer */}
      <Footer>
        <Paragraph>TFJ_5183</Paragraph>
        <Paragraph className="flex gap-2">
          <span>MIT (c) {new Date().getFullYear()}</span>
          <DotIcon />
          <Link to="/" className="simple-link">
            thekoi.dev
          </Link>
        </Paragraph>
      </Footer>
    </PageLayout>
  )
}
