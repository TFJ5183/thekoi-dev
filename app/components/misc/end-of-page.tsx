import { HomeIcon } from "lucide-react"
import type React from "react"
import { Link } from "react-router"
import { Button } from "~/components/ui/button"

export default function EndOfPage(): React.JSX.Element {
  return (
    <div className="mt-auto flex flex-col items-center justify-between gap-2">
      <Link to="/">
        <Button variant="link">
          <HomeIcon />
          Back home
        </Button>
      </Link>
    </div>
  )
}
