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
import { discord } from "~/routes/socials"

// Page meta
export function meta() {
  return [
    { title: "About me | The koi [dot] dev" },
    { wikipedia: "https://en.wikipedia.org/wiki/Wikipedia:About_you" },
  ]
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
  /*
  {
    title: "Minecraft",
    tagline: "Technoblade never dies.",
    note: "The classic isn't it. Started playing 2021. Was more the PVPer in the early days than switched to command-blocks and than plugins.",
    image: "https://cdn.mos.cms.futurecdn.net/37zDxk3e354kuJtvTJx3EG.jpg",
  },
 */
  {
    title: "Satisfactory",
    tagline: "Hey there, it’s Josh. Welcome to Let’s Game It Out.",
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
    note: "Probably the best visuals you'll ever get. Enjoy them while they last! Luckily, there are three movies, so that's about nine hours.",
    image:
      "https://lecinemaparadiso.co.uk/uploads/AVATAR%20%E2%80%93%20THE%20WAY%20OF%20THE%20WATER%20image.jpeg",
  },
  {
    title: "Gran Turismo",
    tagline:
      "It might be just a simulation for you, but it's a fucking good one.",
    note: "I'm usually not the car guy, but damn this movie was fire.",
    image:
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSTK1hhJYDMF6P73VEpH9VbSva2bP_tRNHRmtbKhn1TQXxBxLPst_rramHXzPc",
  },
  {
    title: "In Time",
    tagline: "Were genetically engineered to stop aging at 25.",
    note: "I'm not sure I'd want to live in this world, but time is money, and what happens when somebody breaks this system?",
    image:
      "https://media.themoviedb.org/t/p/w533_and_h300_face/pxL08w7Eq0vKrQ3mJzYp0VHGaKG.jpg",
  },
]

// Favorite quotes
const quotes: Favorite[] = [
  {
    title: "A random cat",
    tagline: "Bleh",
    note: "I don't know why, but I love this cat",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYwJbVTgfo2Fn8cvVQvuypklZ_JBuN2RKGSG87VFEVKPqfChtzb13s6kM&s=10",
    imageClass: "object-[50%_40%]",
  },
  {
    title: "Me",
    tagline: "Fck",
    note: "Probably me multiple times a day",
    image: "https://media.tenor.com/DFfCL02_DCcAAAAe/cat-look.png",
    imageClass: "object-[50%_50%]",
  },
  {
    title: "WarGames",
    tagline: "A strange game. The only winning move is not to play",
    note: "I never thought I'd say this one day, but Tic-Tac-Toe and Atomic Warfare actually have a lot in common.",
    image:
      "https://images.squarespace-cdn.com/content/v1/51ad3961e4b0ae1d9bf5b6f1/1736214863202-Z2LKOQ9YHSL3EW6UT34D/Cover-WarGames-1983.jpg",
    imageClass: "object-[50%_20%]",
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
          Software developer from Germany with bad humor and a strong interest
          in science fiction and cats :3
        </Paragraph>

        {/* More detailed */}
        <ParagraphTitle>A little more about me</ParagraphTitle>
        <Paragraph>
          Hey, I'm TFJ (or TFJ5183, depending on the platform, sometimes
          TFJ2021. And no, I wasn't born in 2021). I got into programming
          because I wanted to make a Minecraft project with a custom plugin.
          Three years later, here I am working as a software developer (well, a
          trainee for now).
        </Paragraph>
        <Paragraph>
          I'm known among my friends for being a Wikipedia enthusiast, my
          bad/dark humor, and my random fun facts.
        </Paragraph>

        {/* What I do/Projects */}
        <ParagraphSubTitle>What I do</ParagraphSubTitle>
        <Paragraph>
          I spend most of my creative time writing software. And I do a lot side
          projects that may or may not never see the light of day. I try to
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
          Sometimes, when I'm not coding, I do a bit of designing. This website
          is a good example. The most intense thing I've worked on was Minecraft
          texture packs (pretty insane, I know). But for real, I like creating
          little designs for my own projects and experimenting with{" "}
          <a
            href="https://caddis.app"
            target="_blank"
            className="inline-flex items-center gap-1 simple-link"
          >
            CADDIS
            <ArrowUpRightIcon className="size-4" />
          </a>
          .
        </Paragraph>

        {/* Communities */}
        <Paragraph>
          Even though I'm a bit active in the furry and femboy communities, I'm
          not one (yet) 👀
        </Paragraph>

        {/* Imporant for interactions */}
        <ParagraphTitle>Interaction with Me</ParagraphTitle>
        <Paragraph>
          If you would like to interact with me, I would be happy, but please be
          aware of the following:
        </Paragraph>

        {/* No Hello and dont ask to ask */}
        <ParagraphSubTitle className="flex gap-2">
          <a
            href="https://nohello.net/en/"
            target="_blank"
            className="simple-link"
          >
            No Hello
          </a>
          &
          <a
            href="https://dontasktoask.com/"
            target="_blank"
            className="simple-link"
          >
            Don't Ask to Ask
          </a>
        </ParagraphSubTitle>
        <Paragraph>
          If you have a question, please feel free to ask it right away. No need
          to start with just a "Hi" or "Hey, can somebody help me?" It's not
          that I don't like being greeted, and I'm happy to help, but the more
          context you provide upfront, the easier it is for me to help you
          without having to ask for more information.
        </Paragraph>

        {/* Politics */}
        <ParagraphSubTitle>Politics and Opinions</ParagraphSubTitle>
        <Paragraph>
          Politics, I know it's a difficult topic. My only advice is that we
          should remember the darkest chapter of our history and never let it
          repeat itself.
        </Paragraph>
        <Paragraph>
          If you've got an opinion, which I hope you do, feel free to share it!
          That's what free speech is all about. I'm open to different opinions,
          as long as you don't try to shove yours down my throat. I love
          discussing all sorts of topics, as long as we can have a constructive
          conversation about them.
        </Paragraph>

        {/* Hit me up */}
        <ParagraphSubTitle>Hit me up</ParagraphSubTitle>
        <Paragraph>
          If you would like to interact with me, just hit me up on Discord (
          {discord.username}).
        </Paragraph>

        {/* Favorites */}
        <ParagraphTitle>Favorites...</ParagraphTitle>
        <div className="mt-6 flex flex-col gap-12">
          <FavoriteGroup title="Games" items={games} />
          <FavoriteGroup title="Movies" items={movies} />
          <FavoriteGroup title="Quotes" items={quotes} />
        </div>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
