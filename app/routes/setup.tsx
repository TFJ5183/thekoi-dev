import { cn } from "cn"
import {
  ArrowUpRightIcon,
  CpuIcon,
  GpuIcon,
  HeadphonesIcon,
  KeyboardIcon,
  MonitorIcon,
  MouseIcon,
  PcCaseIcon,
  RectangleHorizontalIcon,
  type LucideIcon,
} from "lucide-react"
import { Link } from "react-router"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import ParagraphTitle from "~/components/typography/paragraph-title"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel"
import { ImageViewer } from "~/components/ui/image-viewer"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "~/components/ui/item"

// Page meta
export function meta() {
  return [{ title: "My setup | The koi [dot] dev" }]
}

// Type for one spec
type SpecEntry = {
  title: string
  name: string
  icon: LucideIcon
}

// Setup
const setupComponnents: SpecEntry[] = [
  {
    title: "Headphones",
    name: "CORSAIR HS80",
    icon: HeadphonesIcon,
  },
  {
    title: "Keyboard",
    name: "Hyperx alloy elite 2",
    icon: KeyboardIcon,
  },
  {
    title: "Mouse",
    name: "Redragon M908",
    icon: MouseIcon,
  },
  {
    title: "Mousepad",
    name: "CORSAIR mousepad Cyberpunk 2077: Arasaka Edition",
    icon: RectangleHorizontalIcon,
  },
  {
    title: "Monitor",
    name: "DELL U3419w",
    icon: MonitorIcon,
  },
]

// Specs
const specs: SpecEntry[] = [
  {
    title: "CPU",
    name: "AMD Ryzen 9 7900X",
    icon: CpuIcon,
  },
  {
    title: "GPU",
    name: "AMD Radeon 9070XT",
    icon: GpuIcon,
  },

  {
    title: "Case",
    name: "Fractal Design North XL",
    icon: PcCaseIcon,
  },
]

// Page itself
export default function Page() {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero title="My setup" label="What I use" />
      {/* Page container */}
      <PageContainer top>
        {/* Setup */}
        <PageTitle>My setup</PageTitle>
        <Paragraph>
          Here's my everyday setup! A mix of gaming and productivity, with
          everything I need for coding, gaming, and just chilling. Nothing too
          fancy, just a setup I've put together to make my desk feel like my
          own.
        </Paragraph>
        <ImageViewer src="/images/pcSetup.jpg" alt="My current pc setup" />
        <Paragraph className="grid w-full max-w-none grid-cols-6 gap-4">
          {setupComponnents.map((setup, index) => (
            <Item
              key={setup.name}
              variant="outline"
              className={cn(
                "w-full min-w-0",
                index >= setupComponnents.length - 2
                  ? "col-span-3"
                  : "col-span-2"
              )}
            >
              <setup.icon />
              <ItemContent>
                <ItemDescription>{setup.title}</ItemDescription>
                <ItemTitle>{setup.name}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
        </Paragraph>
        {/* PC */}
        <ParagraphTitle>PC</ParagraphTitle>
        <Paragraph>My main pc</Paragraph>
        <Carousel className="w-full">
          <CarouselContent>
            {["images/pc1.jpg", "images/pc2.jpg"].map((image) => (
              <CarouselItem>
                <ImageViewer
                  src={image}
                  alt="My pc"
                  objectFit="contain"
                  className="h-200 w-full"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <Paragraph className="flex w-full max-w-none gap-4">
          {specs.map((spec) => (
            <Item key={spec.title} variant="outline" className="flex-1">
              <spec.icon />
              <ItemContent>
                <ItemDescription>{spec.title}</ItemDescription>
                <ItemTitle>{spec.name}</ItemTitle>
              </ItemContent>
            </Item>
          ))}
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
      </PageContainer>

      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
