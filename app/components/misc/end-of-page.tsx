import { SiWikipedia } from "@icons-pack/react-simple-icons"
import { DotIcon, HomeIcon } from "lucide-react"
import type React from "react"
import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Button } from "~/components/ui/button"
import { getMetaValue } from "~/lib/utils"

export default function EndOfPage(): React.JSX.Element {
  const [wikipediaLink, setWikipediaLink] = useState<
    string | undefined | null
  >()

  // On load
  useEffect(() => {
    setWikipediaLink(getMetaValue("wikipedia"))
  }, [])

  // Display
  return (
    <div className="mt-auto flex items-center justify-center gap-2">
      <Link to="/">
        <Button variant="link">
          <HomeIcon />
          Back home
        </Button>
      </Link>
      <DotIcon hidden={!wikipediaLink} />
      <a
        hidden={!wikipediaLink}
        target="_blank"
        href={wikipediaLink ?? undefined}
      >
        <Button variant="ghost">
          <SiWikipedia />
          Wikipedia article
        </Button>
      </a>
    </div>
  )
}
