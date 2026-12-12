import { Link } from "react-router"
import PageHero from "~/components/misc/page-hero"

export function meta() {
  return [
    { title: "Example project — TFJ." },
    { name: "description", content: "A placeholder project page." },
  ]
}

export default function Example() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <div className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]" aria-hidden="true" />
      <PageHero title="Example project." label="A placeholder project" />
      <main className="mx-auto max-w-5xl px-6 py-24 sm:px-10 sm:py-32">
        <p className="max-w-3xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
          A space for the next great idea.
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-foreground/60">
          This is placeholder content. Add a project description, the story behind it,
          and any details you would like to share here.
        </p>
        <Link to="/" className="mt-12 inline-block text-sm underline underline-offset-8">
          Back to home
        </Link>
      </main>
    </div>
  )
}