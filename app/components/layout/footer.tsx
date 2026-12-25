import { cn } from "cn"
import type React from "react"
import EndOfPage from "~/components/misc/end-of-page"
import PageContainer from "~/components/typography/page-container"

// Page footer
export default function Footer({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}): React.JSX.Element {
  return (
    <footer
      className={cn(
        "relative mt-auto overflow-hidden py-16 sm:py-24",
        className
      )}
    >
      <div className="contact-glow pointer-events-none absolute inset-0" />
      <PageContainer className="relative">
        {children ?? <EndOfPage />}
      </PageContainer>
    </footer>
  )
}
