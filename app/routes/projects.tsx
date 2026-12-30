import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowUpRightIcon, Code2Icon, EarthIcon } from "lucide-react"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphTitle from "~/components/typography/paragraph-title"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"

// Page meta
export function meta() {
  return [{ title: "Projects | The koi [dot] dev" }]
}

// Project type
type Project = {
  name: string
  description: string
  language?: string
  link?: string
  website?: string
}

// My projects
const myProjects: Project[] = [
  {
    name: "Jsoner",
    language: "Java",
    description: "A small project that simplifies working with JSON in Java.",
    link: "https://github.com/TFJ5183/Jsoner",
  },
  {
    name: "scoreboardAPI",
    language: "Kotlin",
    description:
      "A scoreboard API for easier scoreboard handling using Minecraft paper plugins.",
    link: "https://github.com/TFJ5183/scoreboardAPI",
  },
  {
    name: "register-api",
    language: "Kotlin",
    description:
      "An API for discovering classes through annotations and interfaces.",
    link: "https://github.com/TFJ5183/register-api",
  },
  {
    name: "aurora-play",
    language: "TypeScript",
    description: "A beautifully styled Spotify Now Playing display.",
    link: "https://github.com/TFJ5183/aurora-play",
  },
  {
    name: "DiscordMediaDownloader",
    language: "Java",
    description: "A tool for downloading files attached to a Discord message.",
    link: "https://github.com/TFJ5183/DiscordMediaDownloader",
  },
  {
    name: "Minewar and Event Attack",
    language: "Minecraft",
    description:
      "A varo and a craft attack like project with own custom plugins",
  },
]

// Open source projects
const openProjects: Project[] = [
  {
    name: "Lucide Icons",
    description: "An icon libarary by the community",
    link: "https://github.com/lucide-icons/lucide",
    website: "https://lucide.dev",
  },
]

// Page
export default function Page() {
  return (
    <PageLayout>
      <PageHero title="Projects" label="Things I've been working on" />
      <PageContainer top>
        <PageTitle>A few things I’ve built.</PageTitle>
        <Paragraph>
          A mix of small tools, Minecraft projects, and experiments. Here are
          some highlights from my GitHub.
        </Paragraph>
        <Paragraph>
          I've just noticed that I've worked on so many projects over the years
          but only finished/published a few.
        </Paragraph>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {myProjects.map((project) => (
            <Card
              key={project.name}
              className="w-full flex-row items-center gap-3 p-3"
            >
              <a href={project.link} target="_blank">
                <Button variant="ghost" disabled={!project.link} size="icon-sm">
                  <ArrowUpRightIcon />
                </Button>
              </a>
              <CardHeader className="flex-1 p-0">
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
                <CardAction className="flex items-center gap-2">
                  <Badge variant="secondary">{project.language}</Badge>
                </CardAction>
              </CardHeader>
            </Card>
          ))}
        </div>
        {/* Open source */}
        <section>
          <ParagraphTitle>Open source contributions.</ParagraphTitle>
          <Paragraph>
            I also contribute to projects maintained by other people.
          </Paragraph>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {openProjects.map((project) => (
              <Card
                key={project.name}
                className="w-full flex-row items-center gap-3 p-3"
              >
                <CardHeader className="flex-1 p-0">
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                  <CardAction className="flex items-center gap-2">
                    {/* Code */}
                    <a href={project.link} target="_blank">
                      <Badge variant="secondary">
                        <Code2Icon />
                      </Badge>
                    </a>
                    {/* Website */}
                    <a
                      href={project.website}
                      hidden={!project.website}
                      target="_blank"
                    >
                      <Badge variant="outline">
                        <EarthIcon />
                      </Badge>
                    </a>
                  </CardAction>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </PageContainer>
      <Footer />
    </PageLayout>
  )
}
