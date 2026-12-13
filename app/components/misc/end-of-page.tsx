import { HomeIcon } from "lucide-react"
import type React from "react"
import { Link } from "react-router"
import { Button } from "~/components/ui/button"

export default function EndOfPage(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-2 items-center justify-between">


      <Link to="/">
        <Button variant="link">
          <HomeIcon />
          Back to home
        </Button>
      </Link>
    </div>
  )
}
