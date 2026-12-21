import { cn } from "cn"
import { Card } from "~/components/ui/card"

// Favorite entry
export type Favorite = {
  title: string
  tagline: string
  note: string
  image: string
  imageClass?: string
}

// One favorite card entry
export default function FavoriteCard({
  title,
  tagline,
  note,
  image,
  imageClass,
}: Favorite) {
  return (
    <Card className="w-full gap-0 overflow-hidden rounded-2xl py-0 shadow-none transition hover:scale-102">
      {/* Artwork + title */}
      <div className="relative isolate flex aspect-video flex-col justify-end overflow-hidden bg-zinc-950 text-white">
        <img
          className={cn(
            "absolute inset-0 -z-10 h-full w-full object-cover object-top",
            imageClass
          )}
          src={image}
          alt=""
          loading="lazy"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/60 to-transparent" />
        <div className="p-5 sm:p-6">
          <h3 className="text-2xl leading-none font-black tracking-[-0.06em] sm:text-3xl">
            {title}
          </h3>
          <p className="mt-2 text-sm text-zinc-300 italic">{tagline}</p>
        </div>
      </div>

      {/* Your personal note */}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>
      </div>
    </Card>
  )
}
