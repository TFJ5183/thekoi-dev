import { cn } from "cn"
import { ArrowUpRightIcon, ChevronLeftIcon } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import FavoriteCard, { type Favorite } from "~/components/misc/favorite-card"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import ParagraphTitle from "~/components/typography/paragraph-title"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/components/ui/collapsible"

// Page meta
export function meta() {
  return [{ title: "About me | The koi [dot] dev" }]
}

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
      "Hey there, it’s Josh. Welcome to Let’s Game It Out.",
    note: "An amazing factory-building game with beautiful visual... WHY IS MY CONCRETE ALREADY RUNNING OUT AGAIN?!",
    image:
      "https://cdn2.steamgriddb.com/hero_thumb/35675fd71a153bf3baab29b904e525c8.jpg",
  },
]

// Favorite movies
const movies: Favorite[] = [
  {
    title: "Avatar",
    tagline: "You can kill us. But we'll just regroup in hell.",
    note: "Probably the best visuals you'll ever get. Enjoy them while they last! Luckily, there are three movies, so that's about nine hours.",
    image:
      "https://lecinemaparadiso.co.uk/uploads/AVATAR%20%E2%80%93%20THE%20WAY%20OF%20THE%20WATER%20image.jpeg",
  },
  {
    title: "Gran Turismo",
    tagline: "It might be just a simulation for you, but it's a fucking good one.",
    note: "I'm usually not the car guy, but damn this movie was fire.",
    image:
      "https://media.themoviedb.org/t/p/w533_and_h300_face/7qlvs1lasmOVBZ0o7h5qkg4J6bd.jpg",
  },
  {
    title: "In Time",
    tagline:
      "Were genetically engineered to stop aging at 25.",
    note: "I'm not sure I'd want to live in this world, but time is money, and what happens when somebody breaks this system?",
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
      {/* Hero */}
      <PageHero
        title="About me"
        label="In case you want to know more about me ;)"
      />
      {/* Page container */}
      <PageContainer top>
        {/* Title */}
        <PageTitle>Someone on the internet.</PageTitle>
        <Paragraph>
          A glimpse into my interests, and experiences. Get to know the person
          behind the projects, what inspires me, and the things that shape the
          way I think and create.
        </Paragraph>

        {/* TL;DR */}
        <ParagraphTitle>TL;DR</ParagraphTitle>
        <Paragraph>
          Software developer from Germany with bad humor and a strong interst in
          science fiction.
        </Paragraph>

        {/* More detailed */}
        <ParagraphTitle>A little more about me</ParagraphTitle>
        <Paragraph>
          Hi, I am TFJ (or TFJ5183 depending on the platform, sometimes TFJ2021
          and no I am not born 2021), Ive picked up programming because i wanted
          to create a minecraft project with a custom plugin. 3 Years later and
          I work as Software developer (as a trainee for now).
        </Paragraph>
        <Paragraph>
          I'm known for bad/dark humor and fun facts in my private environment.
        </Paragraph>

        {/* What I do/Projects */}
        <ParagraphSubTitle>What I do</ParagraphSubTitle>
        <Paragraph>
          I spend most of my creative time writing software. And I do a lot
          side-projects that may or may not never see the light of day. I try to
          contribute to open-source projects from time to time.
        </Paragraph>
        <Paragraph>
          Want to see what I've been working on? Take a look at my{" "}
          <Link to="/projects" className="simple-link">
            projects
          </Link>
          .
        </Paragraph>

        {/* Designing */}
        <ParagraphSubTitle>Beyond the code</ParagraphSubTitle>
        <Paragraph>
          Sometimes when I'm not coding a do a bit of desiging. This website
          could be example. The most intense i've did was Minecraft texture
          packs (very insane IK). But for real, create small designs for own
          projects and try something in{" "}
          <a
            href="https://caddis.app"
            target="_blank"
            className="inline-flex items-center gap-1 simple-link"
          >
            CADDIS
            <ArrowUpRightIcon className="size-4" />
          </a>
        </Paragraph>

        {/* Favorites */}
        <ParagraphTitle>Favorites...</ParagraphTitle>
        <div className="mt-6 flex flex-col gap-12">
          <FavoriteGroup title="Games" items={games} />
          <FavoriteGroup title="Movies" items={movies} />
        </div>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
