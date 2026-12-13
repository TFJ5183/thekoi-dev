import { cn } from "cn"
import { ChevronLeftIcon, HomeIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import PageLayout from "~/components/layout/page-layout"
import FavoriteCard, { type Favorite } from "~/components/misc/favorite-card"
import PageHero from "~/components/misc/page-hero"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import ParagraphTitle from "~/components/typography/paragraph-title"
import { Button } from "~/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/components/ui/collapsible"

// Favorite games
const games: Favorite[] = [
  {
    title: "Cyberpunk 2077",
    tagline:
      "So many died to save one life. Sure as hell hope it was worth it.",
    note: "Had a life crisis while playing it. 11/10, would play again and recommend it to everyone. Even with this launch, it's a masterpiece.",
    image:
      "https://images-2.gog-statics.com/018db615054107f86eb5e980f418e63f3c3c7e11c55c2e561424e29c070f2d90.jpg",
  },
  {
    title: "Satisfactory",
    tagline:
      "As long as my factory doesn't end up like Let's Game It Out's, I'm happy.",
    note: "An amazing factory-building game with beautiful visuals... WHY IS MY CONCRETE ALREADY RUNNING OUT AGAIN?!",
    image:
      "https://cdn2.steamgriddb.com/hero_thumb/35675fd71a153bf3baab29b904e525c8.jpg",
  },
]

// Favorite movies
const movies: Favorite[] = [
  {
    title: "Avatar",
    tagline: "You can kill us. But we'll just regroup in hell.",
    note: "Probably the best visuals you'll ever get. Enjoy them while they last! I mean, there are three movies totalling around nine hours.",
    image:
      "https://lecinemaparadiso.co.uk/uploads/AVATAR%20%E2%80%93%20THE%20WAY%20OF%20THE%20WATER%20image.jpeg",
  },
  {
    title: "Gran Turismo",
    tagline: "It might be a simulation for you, but its a fucking good one.",
    note: "Im usally not the car guy, but damn this movie was fire.",
    image:
      "https://media.themoviedb.org/t/p/w533_and_h300_face/7qlvs1lasmOVBZ0o7h5qkg4J6bd.jpg",
  },
  {
    title: "In Time",
    tagline: "Time is money",
    note: "A sci-fi thriller set in a world where the time you have left is the price of everything.",
    image:
      "https://media.themoviedb.org/t/p/w533_and_h300_face/pxL08w7Eq0vKrQ3mJzYp0VHGaKG.jpg",
  },
]

// One favorite group
function FavoriteGroup({ title, items }: { title: string; items: Favorite[] }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="flex w-full cursor-pointer flex-row items-center justify-between">
          <ParagraphSubTitle className="mt-0">{title}</ParagraphSubTitle>
          <ChevronLeftIcon
            className={cn("transition", isOpen && "-rotate-90")}
          />
        </CollapsibleTrigger>

        <CollapsibleContent>
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.title} className="flex">
                <div className="flex w-full">
                  <FavoriteCard {...item} />
                </div>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </section>
  )
}

// Page itself
export default function Page() {
  return (
    <PageLayout>
      <PageHero
        title="About me"
        label="In case you want to know more about me ;)"
      />
      <main className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        {/* Title */}
        <PageTitle>Someone on the internet.</PageTitle>
        <Paragraph>
          A glimpse into my interests, and experiences. Get to know the person
          behind the projects, what inspires me, and the things that shape the
          way I think and create.
        </Paragraph>

        {/* TLDR */}
        <ParagraphTitle>TL;DR</ParagraphTitle>
        <Paragraph>
          Just a random internet user with a strong interest in
          coding, Minecraft and Cyberpunk.
        </Paragraph>

        {/* More detailed */}
        <ParagraphTitle>More detailed</ParagraphTitle>
        <Paragraph>
          Hi, I am TFJ, a passionate developer and student from Germany.
        </Paragraph>

        {/* Favorites */}
        <ParagraphTitle>Favorites...</ParagraphTitle>
        <div className="mt-6 flex flex-col gap-12">
          <FavoriteGroup title="Games" items={games} />
          <FavoriteGroup title="Movies" items={movies} />
        </div>

        {/* Back home */}
        <Link to="/">
          <Button variant="link">
            <HomeIcon />
            Back to home
          </Button>
        </Link>
      </main>
    </PageLayout>
  )
}
