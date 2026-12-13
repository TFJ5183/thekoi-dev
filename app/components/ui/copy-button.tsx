"use client"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { ButtonProps } from "@animate-ui/react/primitives/buttons/button"
import {
  CopyButtonIcon,
  CopyButton as CopyButtonPrimitive,
} from "@animate-ui/react/primitives/buttons/copy"
import { type VariantProps } from "class-variance-authority"
import { CheckIcon, CopyIcon } from "lucide-react"

type CopyButtonProps = VariantProps<typeof buttonVariants> &
  Omit<ButtonProps, "children" | "asChild"> & {
    content: string
    children?: React.ReactNode
    disabled?: boolean
    className?: string
  }

export default function CopyButton({
  variant = "default",
  size = "default",
  content,
  children,
  disabled,
  className,
  ...props
}: CopyButtonProps) {
  return (
    <CopyButtonPrimitive
      {...props}
      content={content}
      aria-label="Copy"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled}
    >
      <CopyButtonIcon icon={<CopyIcon />} copiedIcon={<CheckIcon />} />
      {children}
    </CopyButtonPrimitive>
  )
}
