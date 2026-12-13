import type React from "react"
import EndOfPage from "~/components/misc/end-of-page"

export default function PageLayout({
  children,
  endOfPage = true,
}: {
  children: React.ReactNode
  endOfPage?: boolean
}): React.JSX.Element {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground antialiased">
        <div className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]" />
        {children}
        {/* Footer */}
        <footer className="relative overflow-hidden py-16 sm:py-24">
          <div className="contact-glow pointer-events-none absolute inset-0" />
          <div className="relative" hidden={!endOfPage}>
            <EndOfPage />
          </div>
        </footer>
      </div>
    </>
  )
}
