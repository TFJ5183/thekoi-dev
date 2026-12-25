"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "~/components/ui/item"

// API endpoints
const BORED_API = "https://www.boredapi.com/api/activity"
const NO_API = "https://naas.isalman.dev/no"

// Activity API Response
type ActivityResponse = {
  activity: string
  type: string
  participants: number
  price: number
}

// NAAS API Response
type NoResponse = {
  reason: string
}

// Card
export function BoredomCard() {
  const [activity, setActivity] = useState<ActivityResponse | null>(null)
  const [no, setNo] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const getRandomActivity = useCallback(async () => {
    setLoading(true)
    setError("")

    try {
      const [activityRes, noRes] = await Promise.all([
        fetch(BORED_API, { cache: "no-store" }),
        fetch(NO_API, { cache: "no-store" }),
      ])

      // Failed
      if (!activityRes.ok || !noRes.ok) {
        throw new Error("The universe refused to cooperate.")
      }

      // Read data
      const activityData: ActivityResponse = await activityRes.json()
      const noData: NoResponse = await noRes.json()

      // Display data
      setActivity(activityData)
      setNo(noData.reason)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    getRandomActivity()
  }, [getRandomActivity])

  return (
    <>
      <div className="flex gap-4">
        {/* Adventure */}
        <div className="flex flex-1 flex-col gap-2">
          <ParagraphSubTitle>Your next adventure</ParagraphSubTitle>

          <Item
            variant="outline"
            className="h-full min-w-0 rounded-xs border-0 border-l-3 border-flame-main"
          >
            <ItemContent>
              {loading ? (
                <ItemDescription>
                  Finding something productive...
                </ItemDescription>
              ) : (
                <ItemDescription>
                  {activity?.activity ?? "Nothing to do. Literally."}
                </ItemDescription>
              )}
            </ItemContent>
          </Item>
        </div>

        {/* No */}
        <div className="flex flex-1 flex-col gap-2">
          <ParagraphSubTitle>But maybe</ParagraphSubTitle>

          <Item
            variant="outline"
            className="h-full min-w-0 rounded-xs border-0 border-l-3"
          >
            <ItemContent>
              <ItemDescription>
                {loading ? "Preparing your rejection..." : no || "No."}
              </ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </div>

      {/* Error */}
      {error && <p className="text-sm text-destructive">{error}</p>}

      {/* Bottom item */}
      <Item variant="outline" className="mt-10">
        {/* Powered by */}
        <ItemContent>
          <ItemTitle>Try another activity</ItemTitle>
          <ItemDescription>
            Powered by{" "}
            <a
              href="https://www.boredapi.com/"
              target="_blank"
              className="simple-link"
            >
              Bored API
            </a>{" "}
            &{" "}
            <a
              href="https://github.com/hotheadhacker/no-as-a-service"
              target="_blank"
              className="simple-link"
            >
              {" "}
              No-as-a-Service
            </a>
            .
            <br />
            Your productivity was never an option.
          </ItemDescription>
        </ItemContent>
        {/* Reload button */}
        <ItemActions>
          <Button
            variant="secondary"
            size="icon-lg"
            onClick={getRandomActivity}
            disabled={loading}
          >
            <RefreshCw className={loading ? "animate-spin" : ""} />
          </Button>
        </ItemActions>
      </Item>
    </>
  )
}
