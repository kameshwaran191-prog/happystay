import Image from "next/image"
import Link from "next/link"
import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RoomCard } from "@/components/room-card"
import { rooms } from "@/lib/rooms-data"
import { Button } from "@/components/ui/button"
import { Check, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Rooms | Happy Stay Resort",
  description: "Explore our Premium Suite, Deluxe Room, and Standard Room options at Happy Stay Resort, Sirumalai.",
}

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-resort.jpg"
            alt="Happy Stay Resort Rooms"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="text-background/80 tracking-widest uppercase text-sm mb-4">
            Accommodations
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-4">
            Our Rooms & Suites
          </h1>
          <p className="text-background/80 max-w-xl mx-auto">
            Discover comfort and elegance in our carefully curated accommodations, 
            each designed to offer you a memorable stay.
          </p>
        </div>
      </section>

      {/* Room Highlights */}
      <section className="py-12 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-2 text-foreground">
              <Check className="h-5 w-5 text-accent" />
              <span className="text-sm">Free Cancellation</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Check className="h-5 w-5 text-accent" />
              <span className="text-sm">Complimentary Breakfast</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Check className="h-5 w-5 text-accent" />
              <span className="text-sm">WiFi Included</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Check className="h-5 w-5 text-accent" />
              <span className="text-sm">Best Price Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Listing */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Featured Room - Premium */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Featured Room
              </span>
            </div>
            <RoomCard room={rooms[0]} featured />
          </div>

          {/* Other Rooms */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {rooms.slice(1).map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* Room Comparison */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-primary tracking-widest uppercase text-sm mb-4">
              Compare
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Find Your Perfect Room
            </h2>
            <p className="text-muted-foreground">
              Compare our room options to find the one that suits your needs best.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] bg-card rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left p-4 font-medium">Features</th>
                  <th className="text-center p-4 font-medium">Standard</th>
                  <th className="text-center p-4 font-medium">Deluxe</th>
                  <th className="text-center p-4 font-medium">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-4 text-muted-foreground">Price per Night</td>
                  <td className="p-4 text-center font-semibold text-foreground">&#8377;2,499</td>
                  <td className="p-4 text-center font-semibold text-foreground">&#8377;4,999</td>
                  <td className="p-4 text-center font-semibold text-foreground">&#8377;7,999</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Room Size</td>
                  <td className="p-4 text-center text-foreground">250 sq ft</td>
                  <td className="p-4 text-center text-foreground">350 sq ft</td>
                  <td className="p-4 text-center text-foreground">450 sq ft</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Max Guests</td>
                  <td className="p-4 text-center text-foreground">2</td>
                  <td className="p-4 text-center text-foreground">3</td>
                  <td className="p-4 text-center text-foreground">4</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Bed Type</td>
                  <td className="p-4 text-center text-foreground">Double</td>
                  <td className="p-4 text-center text-foreground">Queen</td>
                  <td className="p-4 text-center text-foreground">King</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">View</td>
                  <td className="p-4 text-center text-foreground">Garden</td>
                  <td className="p-4 text-center text-foreground">Hillside</td>
                  <td className="p-4 text-center text-foreground">Mountain Panorama</td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Balcony</td>
                  <td className="p-4 text-center text-muted-foreground">-</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-accent mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-accent mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Mini Bar</td>
                  <td className="p-4 text-center text-muted-foreground">-</td>
                  <td className="p-4 text-center text-muted-foreground">-</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-accent mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 text-muted-foreground">Breakfast</td>
                  <td className="p-4 text-center text-muted-foreground">-</td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-accent mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-5 w-5 text-accent mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
            Ready to Book Your Stay?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
            Reserve your room today and enjoy exclusive online booking discounts.
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-background text-foreground hover:bg-background/90"
          >
            <Link href="/booking">Book Now</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
