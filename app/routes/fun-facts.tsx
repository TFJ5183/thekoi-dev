import Footer from "~/components/layout/footer"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageContainer from "~/components/typography/page-container"
import PageTitle from "~/components/typography/page-title"

// Page meta
export function meta() {
  return [{ title: "Fun facts | The koi [dot] dev" }]
}

// Page itself | TODO
export default function Page() {
  return (
    <PageLayout>
      {/* Hero */}
      <PageHero
        title="Funfacts"
        label="In case you want to know more about me ;)"
      />
      {/* Page container */}
      <PageContainer top>
        {/* Title */}
        <PageTitle>I am empty</PageTitle>
      </PageContainer>
      {/* Footer */}
      <Footer />
    </PageLayout>
  )
}
