import { cn } from "cn"
import type React from "react"

export default function Paragraph({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}): React.JSX.Element {
  return (
    <div
      className={cn(
        className,
        "mt-3 max-w-3xl text-base leading-relaxed text-foreground/60"
      )}
    >
      {children}
    </div>
  )
}
