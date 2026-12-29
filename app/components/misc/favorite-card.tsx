import { cn } from "cn"
import { QuoteIcon } from "lucide-react"
import { Card, CardHeader, CardTitle } from "~/components/ui/card"

// Favorite entry
export type Favorite = {
  title: string
  tagline: string
  note: string
}

// One favorite card entry
export default function FavoriteCard({
  title,
  tagline,
  note,
  switchQuote,
}: Favorite & { switchQuote?: boolean }) {
  const subtext = switchQuote ? tagline : note
  const drawer = switchQuote ? note : tagline
  return (
    <div className="group relative row-span-2 grid grid-rows-subgrid gap-0 transition-[scale,z-index] duration-300 focus-within:z-20 hover:z-20 hover:scale-101">
      <Card className="relative z-10 row-span-2 grid w-full grid-rows-subgrid gap-0 overflow-hidden rounded-2xl py-0 shadow-none">
        {/* Artwork + title */}
        <CardHeader className="bg-muted p-3">
          <CardTitle>{title}</CardTitle>
        </CardHeader>

        {/* Your personal note */}
        <div className="flex flex-col gap-4 p-3">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {subtext}
          </p>
        </div>
      </Card>

      {/* Drawer */}
      {drawer && (
        <div className="pointer-events-none absolute inset-x-0 top-full -mt-4 overflow-hidden px-3 pb-6 group-focus-within:pointer-events-auto group-hover:pointer-events-auto">
          <blockquote
            className={cn(
              "flex -translate-y-full items-center gap-2 rounded-b-xl border border-t-0 border-border bg-muted/25 p-4 pt-8 text-sm text-muted-foreground shadow-xl backdrop-blur-sm transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0",
              !switchQuote && "italic"
            )}
          >
            <QuoteIcon hidden={switchQuote} className="size-4 fill-current" />
            {drawer}
          </blockquote>
        </div>
      )}
    </div>
  )
}
