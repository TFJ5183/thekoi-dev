import { cn } from "cn"
import type React from "react"

export default function ParagraphSubTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}): React.JSX.Element {
  return (
    <h4
      className={cn(
        "mt-6 max-w-3xl text-2xl leading-tight font-medium tracking-tight",
        className
      )}
    >
      {children}
    </h4>
  )
}
