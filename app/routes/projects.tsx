import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"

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
        <PageTitle>Things I've made.</PageTitle>
        <Paragraph>Projects and details will be added here.</Paragraph>
        <Paragraph>A bit empty here, IK</Paragraph>
      </PageContainer>
      <Footer />
    </PageLayout>
  )
}
