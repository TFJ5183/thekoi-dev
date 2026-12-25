import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { ArrowUpRightIcon, StarIcon } from "lucide-react"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import { Badge } from "~/components/ui/badge"
import { Button } from "~/components/ui/button"

// Page meta
export function meta() {
  return [{ title: "Projects | The koi [dot] dev" }]
}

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
          {[
            {
              name: "Jsoner",
              language: "Java",
              description:
                "A small project that simplifies working with JSON in Java.",
              href: "https://github.com/TFJ5183/Jsoner",
            },
            {
              name: "scoreboardAPI",
              language: "Kotlin",
              description:
                "A scoreboard API for easier scoreboard handling using Minecraft paper plugins.",
              href: "https://github.com/TFJ5183/scoreboardAPI",
            },
            {
              name: "register-api",
              language: "Kotlin",
              description:
                "An API for discovering classes through annotations and interfaces.",
              href: "https://github.com/TFJ5183/register-api",
            },
            {
              name: "aurora-play",
              language: "TypeScript",
              description: "A beautifully styled Spotify Now Playing display.",
              href: "https://github.com/TFJ5183/aurora-play",
            },
            {
              name: "DiscordMediaDownloader",
              language: "Java",
              description:
                "A tool for downloading files attached to a Discord message.",
              href: "https://github.com/TFJ5183/DiscordMediaDownloader",
            },
          ].map((project) => (
            <Card key={project.name} className="w-full">
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
                <CardAction className="flex gap-2">
                  <Badge variant="secondary">{project.language}</Badge>
                  <Badge variant="outline">
                    <StarIcon className="fill-current" />{" "}
                    <CountingNumber number={0} />
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardFooter className="border-t-0">
                <Button variant="outline" className="w-full" asChild>
                  <a href={project.href} target="_blank">
                    View on Github <ArrowUpRightIcon />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <section className="mt-16 border-t pt-10">
          <PageTitle>Open source contributions.</PageTitle>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            I also contribute to projects maintained by other people. Browse my
            public GitHub activity to see the repositories, pull requests, and
            fixes I’ve worked on.
          </p>
          <a
            href="https://github.com/TFJ5183?tab=overview"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block font-medium text-primary underline-offset-4 hover:underline"
          >
            Explore my GitHub contributions ↗
          </a>
        </section>
      </PageContainer>
      <Footer />
    </PageLayout>
  )
}
