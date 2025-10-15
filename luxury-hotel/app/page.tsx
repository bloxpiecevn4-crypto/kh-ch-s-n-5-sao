import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Rooms } from "@/components/rooms"
import { Amenities } from "@/components/amenities"
import { Dining } from "@/components/dining"
import { Gallery } from "@/components/gallery"
import { Booking } from "@/components/booking"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Rooms />
      <Amenities />
      <Dining />
      <Gallery />
      <Booking />
      <Footer />
    </main>
  )
}
