import Footer from "@/components/layout/footer"
import PageLayout from "@/components/layout/page-layout"
import { BoredomCard } from "@/components/misc/bordem-card"
import ScrollHero from "@/components/misc/scroll-hero"
import PageContainer from "@/components/typography/page-container"
import PageTitle from "@/components/typography/page-title"
import Paragraph from "@/components/typography/paragraph"
import ParagraphTitle from "@/components/typography/paragraph-title"
import { Button } from "@/components/ui/button"
import CopyButton from "@/components/ui/copy-button"
import { discord } from "@/routes/socials"
import {
  ComputerIcon,
  DotIcon,
  FolderGit2Icon,
  LinkIcon,
  UserRoundIcon,
} from "lucide-react"
import { Link } from "react-router"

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

export default function Home() {
  return (
    <PageLayout>
      <ScrollHero />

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
            <div className="grid grid-cols-2 gap-3 pt-2">
              {/* About me */}
              <Button
                asChild
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/about-me">
                  <UserRoundIcon />
                  <span>More About Me</span>
                </Link>
              </Button>
              {/* Projects */}
              <Button
                asChild
                variant="outline"
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/projects">
                  <FolderGit2Icon className="size-4" />
                  <span>Explore Projects</span>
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
              {/* My setup */}
              <Button
                asChild
                variant="outline"
                className="justify-start border-border/50 bg-linear-to-l from-muted/80 via-muted/40 to-transparent hover:from-muted hover:via-muted/60 hover:to-transparent"
              >
                <Link to="/setup">
                  <ComputerIcon />
                  <span>My Setup</span>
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
