import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import ParagraphTitle from "~/components/typography/paragraph-title"
import { Badge } from "~/components/ui/badge"
import { sourceCode } from "~/routes/socials"

// Page meta
export function meta() {
  return [
    { title: "Internet buttons | The koi [dot] dev" },
    { wikipedia: "https://en.wikipedia.org/wiki/Webring" },
  ]
}

// Button entry type
type ButtonEntry = {
  name: string
  link: string
  image: string
}

// All buttons
const buttons: ButtonEntry[] = [
  {
    name: "thisisraphael.at",
    link: "https://thisisraphael.at/",
    image: "https://thisisraphael.at/8831_button.webp",
  },
]

// Page itself
export default function Page() {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero
        title="Webring"
        label="A small connection of small indie pages"
      />
      {/* Page container */}
      <PageContainer top>
        {/* Title */}
        <PageTitle>It’s a circle</PageTitle>
        <Paragraph>
          Before search engines got good and feeds took over, people found new
          websites by following links from one personal page to the next. A
          webring made that into a loop: every site pointed to another one, and
          if you kept clicking, you eventually ended up where you started.
        </Paragraph>
        <Paragraph>
          This is my little corner of that idea. Just pages made by people who
          felt like making them :)
        </Paragraph>

        {/* Button wall */}
        <ParagraphTitle>The button wall</ParagraphTitle>
        <ul className="my-8 grid grid-cols-[repeat(auto-fill,minmax(192px,1fr))] gap-3">
          {buttons.map((button) => (
            <li key={button.image}>
              <a href={button.link} target="_blank" rel="noreferrer">
                <img
                  src={button.image}
                  alt={button.name}
                  className="h-15.5 w-44 [image-rendering:pixelated]"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* What are these buttons */}
        <ParagraphTitle>What’s with the tiny buttons?</ParagraphTitle>
        <Paragraph>
          88x31 buttons were everywhere on the early web. People used them to
          link to friends, show off their favourite browser, or just decorate
          their page. They’re small, a bit loud, and every one says something
          about whoever made it.
        </Paragraph>

        {/* Create your own */}
        <ParagraphSubTitle>Create your own</ParagraphSubTitle>
        <div className="flex items-center gap-2">
          {/* Text */}
          <div className="min-w-0 flex-1">
            <Paragraph>
              If you want to create your own button, the dimensions should be{" "}
              <Badge variant="outline">88x31</Badge> and not more than 1
              megabyte big. Pixel art, a gradient, a blinking cat, your name in
              a weird font: anything goes, as long as it feels like you.
            </Paragraph>

            <Paragraph>
              You can access my button under{" "}
              <a href="/button.gif" target="_blank" rel="noreferrer">
                <Badge variant="outline">/button.gif</Badge>
              </a>
              .
            </Paragraph>
          </div>

          {/* Preview */}
          <img
            src="/button.gif"
            alt="Button preview"
            width={88}
            height={31}
            className="shrink-0 object-contain"
          />
        </div>

        {/* Join */}
        <ParagraphSubTitle>Want on the wall?</ParagraphSubTitle>
        <Paragraph>
          If you have a personal site and a button, send me a message with both
          links or create a pull-request{" "}
          <a href={sourceCode.target} target="_blank" className="simple-link">
            here
          </a>
          . It doesn’t need to be fancy or finished. Half-built pages are very
          welcome here.
        </Paragraph>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
