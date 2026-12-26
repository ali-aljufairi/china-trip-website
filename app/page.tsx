import { HeroSection } from "@/components/hero-section"
import { DailyItinerary } from "@/components/daily-itinerary"
import { tripData } from "@/lib/trip-data"

export default function Home() {
  return (
    <main className="grid h-dvh grid-rows-[auto_1fr] overflow-hidden bg-background">
      <HeroSection />
      <DailyItinerary itinerary={tripData.itinerary} />
    </main>
  )
}
