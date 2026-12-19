import { cn } from "cn"
import {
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
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import DevicesTable from "~/components/misc/devices-table"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphTitle from "~/components/typography/paragraph-title"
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
    name: "HyperX Alloy Elite 2",
    icon: KeyboardIcon,
  },
  {
    title: "Mouse",
    name: "Redragon M980",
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
        <Paragraph className="mb-2">
          My little space where I probably spend to much time coding or playing
          games. Most of the time I use my PC (see down below) but I also have
          the option to connect a laptop with a single ( well technically there
          are 2 but there bascially just one cable ) USB-C cable and I just can
          switch the input on my monitor. Even the peripherals because the
          monitor supports kvm.
        </Paragraph>
        <Paragraph className="mb-2">Image from 15th Dezember 2026</Paragraph>

        <ImageViewer src="/images/pcSetup.jpg" alt="My current pc setup" />

        {/* Setup specs */}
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
        <ParagraphTitle>My PC</ParagraphTitle>
        <Paragraph>
          This is my current main PC. Powered by Zorin OS (Thanks Pinguin
          Community). I got lucky that I bought and build this pc before the RAM
          crises.
        </Paragraph>

        {/* Pc image */}
        <ImageViewer
          src="/images/pc1.jpg"
          alt="My pc"
          objectFit="contain"
          className="h-150 w-full"
        />

        {/* Pc specs */}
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

        {/* Other devices */}
        <ParagraphTitle>Other devices</ParagraphTitle>
        <Paragraph>I've some other devices that I additionally use</Paragraph>
        <DevicesTable />
      </PageContainer>

      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
