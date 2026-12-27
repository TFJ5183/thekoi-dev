import type React from "react"

// The page layout
export default function PageLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground antialiased">
      {/* Grain effect */}
      <div className="grain pointer-events-none fixed inset-0 z-50 opacity-[.15]" />
      {/* Content */}
      {children}
    </div>
  )
}
