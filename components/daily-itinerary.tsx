"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, MapPin, Info, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Activity {
  time?: string
  activity: string
  location?: string
  locationChinese?: string
  notes?: string
  example?: string
  locations?: string[]
}

interface DayItinerary {
  date: string
  city: string
  title: string
  activities: Activity[]
  image: string
}

interface DailyItineraryProps {
  itinerary: DayItinerary[]
}

export function DailyItinerary({ itinerary }: DailyItineraryProps) {
  const [selectedDay, selectDay] = useState(0)
  const content = useRef<HTMLElement>(null)

  useEffect(() => {
    const readDay = () => {
      const day = Number(new URLSearchParams(window.location.search).get("day"))
      selectDay(Number.isInteger(day) && day >= 1 && day <= itinerary.length ? day - 1 : 0)
      content.current?.scrollTo(0, 0)
    }
    readDay()
    window.addEventListener("popstate", readDay)
    return () => window.removeEventListener("popstate", readDay)
  }, [itinerary.length])

  const setSelectedDay = (index: number) => {
    const url = new URL(window.location.href)
    url.searchParams.set("day", String(index + 1))
    window.history.pushState(null, "", url)
    selectDay(index)
    content.current?.scrollTo(0, 0)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
  }

  const goToPreviousDay = () => {
    if (selectedDay > 0) {
      setSelectedDay(selectedDay - 1)
    }
  }

  const goToNextDay = () => {
    if (selectedDay < itinerary.length - 1) {
      setSelectedDay(selectedDay + 1)
    }
  }

  return (
    <section ref={content} className="min-h-0 overflow-y-auto pb-8 lg:pt-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="sr-only">Daily Itinerary</h2>

        {/* Mobile: Compact navigation */}
        <div className="lg:hidden my-3">
          <div className="flex items-center justify-between gap-3 py-1">
            <button
              onClick={goToPreviousDay}
              disabled={selectedDay === 0}
              className={cn(
                "p-3 transition-colors",
                selectedDay === 0
                  ? "text-muted-foreground/40 cursor-not-allowed"
                  : "text-foreground hover:bg-accent active:bg-accent/80",
              )}
              aria-label="Previous day"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex-1 text-center">
              <div className="text-lg font-bold">
                Day {selectedDay + 1} of {itinerary.length}
              </div>
              <div className="text-sm text-muted-foreground">{itinerary[selectedDay].city}</div>
            </div>

            <button
              onClick={goToNextDay}
              disabled={selectedDay === itinerary.length - 1}
              className={cn(
                "p-3 transition-colors",
                selectedDay === itinerary.length - 1
                  ? "text-muted-foreground/40 cursor-not-allowed"
                  : "text-foreground hover:bg-accent active:bg-accent/80",
              )}
              aria-label="Next day"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Desktop: Day selector sidebar */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-0 max-h-[calc(100dvh-12rem)] overflow-y-auto">
              {itinerary.map((day, index) => (
                <button
                  key={day.date}
                  onClick={() => setSelectedDay(index)}
                  aria-current={selectedDay === index ? "step" : undefined}
                  className="flex w-full items-baseline gap-4 py-3 text-left text-muted-foreground hover:text-primary aria-[current=step]:text-primary aria-[current=step]:underline underline-offset-4"
                >
                  <span className="w-16 shrink-0 font-semibold">Day {index + 1}</span>
                  <span className="text-sm">{day.city}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Day details */}
          <div className="lg:col-span-3">
            {/* City Image */}
            <div className="mb-5">
              <img
                src={itinerary[selectedDay].image || "/placeholder.svg"}
                alt={itinerary[selectedDay].city}
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
              />
            </div>

            <article>
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-balance">{itinerary[selectedDay].title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground">{formatDate(itinerary[selectedDay].date)}</p>
              </div>

              <div className="space-y-6">
                {itinerary[selectedDay].activities.map((activity, index) => (
                  <div
                    key={index}
                    className="border-t pt-4"
                  >
                    <div className="space-y-2">
                      {activity.time && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 flex-shrink-0" />
                          <span className="font-medium">{activity.time}</span>
                        </div>
                      )}

                      <h4 className="text-base sm:text-lg font-semibold text-balance">{activity.activity}</h4>

                      {activity.location && (
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                          <div className="flex flex-col gap-1">
                            <span className="text-sm text-muted-foreground">{activity.location}</span>
                            {activity.locationChinese && (
                              <a
                                href={`https://map.baidu.com/search/${encodeURIComponent(activity.locationChinese)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-primary hover:underline"
                              >
                                {activity.locationChinese} (Baidu Maps)
                              </a>
                            )}
                          </div>
                        </div>
                      )}

                      {activity.locations && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {activity.locations.map((loc) => (
                            <span
                              key={loc}
                              className="text-sm text-muted-foreground"
                            >
                              {loc}
                            </span>
                          ))}
                        </div>
                      )}

                      {activity.notes && (
                        <div className="flex items-start gap-2 mt-2 text-muted-foreground">
                          <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{activity.notes}</span>
                        </div>
                      )}

                      {activity.example && (
                        <div className="text-sm text-muted-foreground mt-2">
                          <span className="font-medium">Suggestion:</span> {activity.example}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
