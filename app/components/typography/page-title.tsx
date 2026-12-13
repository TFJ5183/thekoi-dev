import { cn } from "cn"
import type React from "react"

export default function PageTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}): React.JSX.Element {
  return (
    <h3
      className={cn(
        className,
        "max-w-3xl text-6xl leading-tight font-medium tracking-tight"
      )}
    >
      {children}
    </h3>
  )
}
