import type React from "react"
import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"

// Page meta
export function meta() {
  return [
    { title: "404 Page not found | The koi [dot] dev" },
    { wikipedia: "https://en.wikipedia.org/wiki/Link_rot" },
  ]
}

// Page
export default function Page(): React.JSX.Element {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero title="Page not found" label="Oops, we’ve hit a dead end" />
      {/* Page container */}
      <PageContainer top>
        {/* Title */}
        <PageTitle>Nothing to see here</PageTitle>
        <Paragraph>
          Sorry, I couldn’t find a page at this address. Please check the URL
          for typos, or head back to the homepage to find what you’re looking
          for.
        </Paragraph>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
