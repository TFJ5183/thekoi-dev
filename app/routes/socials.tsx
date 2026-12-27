import {
  SiDiscord,
  SiGithub,
  SiInstagram,
  SiPinterest,
  SiSteam,
  SiTwitch,
  SiWikipedia,
  SiYoutube,
} from "@icons-pack/react-simple-icons"
import { ArrowUpRightIcon } from "lucide-react"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import CopyButton from "~/components/ui/copy-button"

// Link entry typ
type LinkEntry = {
  slug: string
  icon: any
  name: string
  target?: string
  hidden?: boolean
  username?: string
}

// Discord
export const discord: LinkEntry = {
  slug: "discord",
  icon: SiDiscord,
  name: "Discord",
  username: "tfj_5183",
}

// Youtube
export const youtube: LinkEntry = {
  slug: "youtube",
  icon: SiYoutube,
  name: "Youtube",
  target: "https://youtube.com/@TFJ5183",
  username: "TFJ5183",
}

// Twitch
export const twitch: LinkEntry = {
  slug: "twitch",
  icon: SiTwitch,
  name: "Twitch",
  target: "https://twitch.tv/tfj5183",
  username: "TFJ5183",
}

// Github
export const github: LinkEntry = {
  slug: "github",
  icon: SiGithub,
  name: "Github",
  target: "https://github.com/TFJ5183",
  username: "TFJ5183",
}

// Instagram
export const instagram: LinkEntry = {
  slug: "instagram",
  icon: SiInstagram,
  name: "Instagram",
  target: "https://instagram.com/tfj_5183/",
  username: "tfj_5183",
  hidden: true,
}

// Steam
export const steam: LinkEntry = {
  slug: "steam",
  icon: SiSteam,
  name: "Steam",
  target: "https://steamcommunity.com/profiles/76561199250833995/",
  username: "TFJ5183",
  hidden: true,
}

// Pinterest
export const pinterest: LinkEntry = {
  slug: "pinterest",
  icon: SiPinterest,
  name: "Pinterest",
  target: "https://de.pinterest.com/tfj5183/",
  username: "tfj5183",
  hidden: true,
}

// Wikipedia
export const wikipedia: LinkEntry = {
  slug: "wikipedia",
  icon: SiWikipedia,
  name: "Wikipedia",
  target: "https://en.wikipedia.org/wiki/User:Tfj_5183",
  username: "Tfj 5183",
  hidden: true,
}

// Discord server
export const discordServer: LinkEntry = {
  slug: "discord-server",
  icon: SiDiscord,
  name: "Discord Server (German)",
  target: "https://discord.gg/PzRH4skZSF",
}

// Source code
export const sourceCode: LinkEntry = {
  slug: "source-code",
  icon: SiGithub,
  name: "Source code",
  target: "https://github.com/TFJ5183/thekoi-dev",
  hidden: true,
}

// Links
export const portfolioLinks: LinkEntry[] = [
  discord,
  youtube,
  twitch,
  github,
  instagram,
  steam,
  pinterest,
  wikipedia,
  discordServer,
  sourceCode,
]

// Page meta
export function meta() {
  return [
    { title: "My socials | The koi [dot] dev" },
    {
      wikipedia:
        "https://en.wikipedia.org/wiki/List_of_most_popular_social_platforms",
    },
  ]
}

// Page
export default function Page() {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero title="My socials" label="In case you are looking for me" />
      {/* Top */}
      <PageContainer top>
        <PageTitle>Elsewhere on the internet.</PageTitle>
        <Paragraph>
          From works-in-progress to random ideas and everyday updates - here are
          all the places you can find me, see what I’m up to, or say hello.
        </Paragraph>
        {/* Content */}
        <div className="mt-8 divide-y divide-foreground/10 border-y border-foreground/10">
          {portfolioLinks
            .filter((link) => !link.hidden)
            .map((link) => (
              <div
                key={link.name}
                className="group flex items-center gap-4 px-2 py-5 transition-colors hover:bg-foreground/2.5 sm:gap-6"
              >
                {/* Icon */}
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/2.5 transition-all duration-300 group-hover:border-foreground/20 group-hover:bg-foreground/6">
                  <link.icon className="size-5 text-foreground/70 transition-transform duration-300 group-hover:scale-110 group-hover:text-foreground" />
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-medium tracking-tight">
                    {link.name}
                  </h3>
                  {link.username && (
                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {link.username}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-1">
                  {/* Copy */}
                  <CopyButton
                    hidden={!link.username}
                    content={link.username ?? ""}
                    variant="ghost"
                    size="icon"
                    className="size-9 text-muted-foreground opacity-100 transition-all hover:text-foreground sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
                  />

                  {/* Open */}
                  <a
                    hidden={!link.target}
                    href={link.target}
                    target="_blank"
                    className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-all hover:bg-foreground/6 hover:text-foreground"
                  >
                    <span className="inline">Visit</span>
                    <ArrowUpRightIcon className="size-4 transition-transform duration-200 [*:hover>&]:translate-x-0.5 [*:hover>&]:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            ))}
        </div>
      </PageContainer>

      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
