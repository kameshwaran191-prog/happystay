"use client"

import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getRoomById } from "@/lib/rooms-data"
import { 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Download, 
  Home,
  Users,
  Clock
} from "lucide-react"

function ConfirmationContent() {
  const searchParams = useSearchParams()
  
  const bookingId = searchParams.get("id") || "HSR000000"
  const roomId = searchParams.get("room") || "premium"
  const checkIn = searchParams.get("checkIn") || ""
  const checkOut = searchParams.get("checkOut") || ""
  const guests = searchParams.get("guests") || "2"
  const name = searchParams.get("name") || "Guest"
  const email = searchParams.get("email") || ""
  const total = searchParams.get("total") || "0"

  const room = getRoomById(roomId)

  const formatDate = (dateStr: string) => {
    if (!dateStr) return ""
    return new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Success Message */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20 mb-6">
              <CheckCircle2 className="h-10 w-10 text-accent" />
            </div>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              Thank you, {name.split(' ')[0]}! Your reservation has been successfully confirmed. 
              We look forward to welcoming you.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-5 gap-8">
              {/* Booking Details Card */}
              <Card className="lg:col-span-3">
                <CardContent className="p-6 lg:p-8">
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">Booking Reference</p>
                      <p className="font-mono text-2xl font-bold text-primary mt-1">{bookingId}</p>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>

                  {room && (
                    <div className="flex gap-4 mb-6 pb-6 border-b border-border">
                      <div className="relative w-28 h-28 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={room.image}
                          alt={room.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">
                          {room.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {room.size} | Up to {room.capacity} guests
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {room.amenities.slice(0, 4).map((amenity) => (
                            <span 
                              key={amenity}
                              className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-6 mb-6 pb-6 border-b border-border">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Check-in</p>
                        <p className="font-medium text-foreground">{formatDate(checkIn)}</p>
                        <p className="text-sm text-muted-foreground">After 2:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Check-out</p>
                        <p className="font-medium text-foreground">{formatDate(checkOut)}</p>
                        <p className="text-sm text-muted-foreground">Before 11:00 AM</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6 pb-6 border-b border-border">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Duration</p>
                        <p className="font-medium text-foreground">
                          {calculateNights()} {calculateNights() === 1 ? 'Night' : 'Nights'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-muted rounded-lg">
                        <Users className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Guests</p>
                        <p className="font-medium text-foreground">
                          {guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="font-serif text-2xl font-bold text-primary">
                      &#8377;{parseInt(total).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground text-right mt-1">
                    Pay at hotel (Taxes included)
                  </p>
                </CardContent>
              </Card>

              {/* Hotel Info Card */}
              <Card className="lg:col-span-2">
                <CardContent className="p-6 lg:p-8">
                  <div className="text-center mb-6 pb-6 border-b border-border">
                    <h3 className="font-serif text-2xl font-bold text-foreground">
                      Happy Stay
                    </h3>
                    <p className="text-sm text-muted-foreground tracking-widest uppercase">
                      Resort
                    </p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Location</p>
                        <p className="text-sm text-muted-foreground">
                          Sirumalai Hills, Dindigul, Tamil Nadu 624710
                        </p>
                        <a 
                          href="https://maps.google.com" 
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline"
                        >
                          Get Directions
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Phone</p>
                        <a 
                          href="tel:+919994212369" 
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          +91 99942 12369
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <a 
                          href="mailto:vmeditrack16@gmail.com" 
                          className="text-sm text-muted-foreground hover:text-primary"
                        >
                          vmeditrack16@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-2">Confirmation Sent</h4>
                    <p className="text-sm text-muted-foreground">
                      A confirmation email has been sent to <strong>{email}</strong> with your 
                      booking details.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Button asChild size="lg" variant="outline" className="gap-2">
                <Link href="/">
                  <Home className="h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/rooms">Browse More Rooms</Link>
              </Button>
            </div>

            {/* Important Notes */}
            <Card className="mt-10">
              <CardContent className="p-6">
                <h4 className="font-semibold text-foreground mb-4">Important Information</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    Check-in time is 2:00 PM. Early check-in may be available upon request.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    Check-out time is 11:00 AM. Late check-out is subject to availability.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    Please carry a valid government ID for verification at check-in.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    Free cancellation available up to 24 hours before check-in.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    For any changes or queries, please contact us directly.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  )
}
