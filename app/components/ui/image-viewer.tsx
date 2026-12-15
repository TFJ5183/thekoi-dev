"use client"

import { Maximize2 } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

interface ImageViewerProps {
  src: string
  alt: string
  fullSrc?: string
  className?: string
  objectFit?: "contain" | "cover"
}

export function ImageViewer({
  src,
  alt,
  fullSrc,
  className,
  objectFit = "cover",
}: ImageViewerProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View ${alt} full screen`}
          className={cn(
            "group relative block cursor-zoom-in overflow-hidden rounded-md bg-transparent",
            className
          )}
        >
          <img
            src={src}
            alt={alt}
            className={cn(
              "h-full w-full transition-transform duration-300 group-hover:scale-101",
              objectFit === "contain" ? "object-contain" : "object-cover"
            )}
          />
          <span className="absolute top-2 right-2 rounded bg-background/80 p-1 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 className="h-4 w-4" />
          </span>
        </button>
      </DialogTrigger>

      <DialogContent
        className={cn(
          "h-screen w-screen max-w-none sm:max-w-none",
          "top-0 left-0 translate-x-0 translate-y-0 rounded-none border-0",
          "flex items-center justify-center bg-black/90 p-4 sm:p-24",
          "[&>button]:text-white [&>button]:opacity-80 [&>button:hover]:opacity-100"
        )}
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogDescription className="sr-only">
          Full screen image. Press Escape to close.
        </DialogDescription>

        <img
          src={fullSrc ?? src}
          alt={alt}
          className="max-h-full max-w-full object-contain"
        />
      </DialogContent>
    </Dialog>
  )
}
