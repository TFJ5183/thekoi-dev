import { Link } from "react-router"
import PageLayout from "~/components/layout/page-layout"
import PageHero from "~/components/misc/page-hero"
import PageTitle from "~/components/typography/page-title"
import Paragraph from "~/components/typography/paragraph"

export default function Projects() {
  return (
    <PageLayout>
      <PageHero title="Projects" label="Things I've been working on" />
      <main className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        <PageTitle>Things I've made.</PageTitle>
        <Paragraph>Projects and details will be added here.</Paragraph>
        <Link to="/about-me" className="mt-8 inline-block underline underline-offset-4">
          More about me
        </Link>
      </main>
    </PageLayout>
  )
}