import type React from "react"

export default function PageLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground antialiased">
        <div className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]" />
        {children}
        {/* Footer */}
        <div className="contact-glow pointer-events-none" />
      </div>
    </>
  )
}
