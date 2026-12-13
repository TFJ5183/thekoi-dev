import { cn } from "cn"
import type React from "react"

export default function PageContainer({
  children,
  className,
  top,
}: {
  children: React.ReactNode
  className?: string
  top?: boolean
}): React.JSX.Element {
  return (
    <main
      className={cn(
        "relative mx-auto w-7xl px-6",
        top && "pt-32",
        className
      )}
    >
      {children}
    </main>
  )
}
