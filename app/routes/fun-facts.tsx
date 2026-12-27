import { PartyPopperIcon } from "lucide-react"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"

// Page meta
export function meta() {
  return [{ title: "Fun facts | The koi [dot] dev" }]
}

// Page itself
export default function Page() {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero title="Funfacts" label="Some small fun-facts about this page" />
      {/* Page container */}
      <PageContainer top>
        {/* Title */}
        <PageTitle>Page Funfacts</PageTitle>
        <Paragraph className="flex items-center gap-2">
          First of all, gratulations you've found a hidden page which isnt
          listed anywhere <PartyPopperIcon className="size-5" />
        </Paragraph>
        <Paragraph>
          This is a small page that lists hidden features, easter eggs and fun
          facts (of this page)
        </Paragraph>

        {/* Fire theme picker */}
        <ParagraphSubTitle>Fire Theme-picker</ParagraphSubTitle>
        <Paragraph>
          You can select a color schema for the fire using the dropdown in the
          theme picker. The favicon actually changes accordingly
        </Paragraph>

        {/* v4.0 */}
        <ParagraphSubTitle>Version 4.0</ParagraphSubTitle>
        <Paragraph>
          This is the 4th version of my portolio. Ive switched from npm and
          astro to vite with react router and bun.
        </Paragraph>

        {/* Wikipedia link */}
        <ParagraphSubTitle>Wikipedia links</ParagraphSubTitle>
        <Paragraph>
          On some pages, there's a more or less relevant link to a Wikipedia
          article related to the page's content.
        </Paragraph>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
