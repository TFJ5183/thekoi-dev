"use client"

import { RefreshCw } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import ParagraphSubTitle from "~/components/typography/paragraph-subtitle"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "~/components/ui/item"

const BORED_API = "https://www.boredapi.com/api/activity"
const NO_API = "https://naas.isalman.dev/no"

type ActivityResponse = {
  activity: string
  type: string
  participants: number
  price: number
}

type NoResponse = {
  reason: string
}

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

      if (!activityRes.ok || !noRes.ok) {
        throw new Error("The universe refused to cooperate.")
      }

      const activityData: ActivityResponse = await activityRes.json()

      const noData: NoResponse = await noRes.json()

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
            className="h-full min-w-0 rounded-xs border-0 border-l-3"
          >
            <ItemContent>
              {loading ? (
                <ItemTitle>Finding something productive...</ItemTitle>
              ) : (
                <>
                  <ItemTitle>
                    {activity?.activity ?? "Nothing to do. Literally."}
                  </ItemTitle>

                  {activity && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline">{activity.type}</Badge>
                      <Badge variant="outline">
                        {activity.participants} participant(s)
                      </Badge>
                    </div>
                  )}
                </>
              )}
            </ItemContent>
          </Item>
        </div>

        {/* No */}
        <div className="flex flex-1 flex-col gap-2">
          <ParagraphSubTitle>But maybe</ParagraphSubTitle>

          <Item
            variant="outline"
            className="h-full min-w-0 rounded-xs border-0 border-l-3 border-flame-main"
          >
            <ItemContent>
              <ItemTitle>
                {loading ? "Preparing your rejection..." : no || "No."}
              </ItemTitle>
            </ItemContent>
          </Item>
        </div>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Item variant="outline" className="mt-10">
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
        <ItemActions>
          <Button
            variant="secondary"
            size="icon-lg"
            onClick={getRandomActivity}
            disabled={loading}
          >
            <RefreshCw className={` ${loading ? "animate-spin" : ""}`} />
          </Button>
        </ItemActions>
      </Item>
    </>
  )
}
