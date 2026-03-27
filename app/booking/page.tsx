"use client"

import { useState, useEffect, Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { rooms, getRoomById } from "@/lib/rooms-data"
import { Room } from "@/components/room-card"
import { CalendarDays, Users, CreditCard, Shield, ChevronLeft, Check } from "lucide-react"

function BookingForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const roomId = searchParams.get("room")
  
  const [selectedRoom, setSelectedRoom] = useState<Room | undefined>(
    roomId ? getRoomById(roomId) : rooms[0]
  )
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (roomId) {
      const room = getRoomById(roomId)
      if (room) setSelectedRoom(room)
    }
  }, [roomId])

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const nights = calculateNights()
  const subtotal = selectedRoom ? selectedRoom.price * nights : 0
  const taxes = Math.round(subtotal * 0.18)
  const total = subtotal + taxes

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Generate booking ID
    const bookingId = `HSR${Date.now().toString(36).toUpperCase()}`

    // Prepare email body with booking details
    const emailSubject = `New Booking Request - ${bookingId} - ${selectedRoom?.name}`
    const emailBody = `
NEW BOOKING REQUEST
====================

Booking ID: ${bookingId}

GUEST DETAILS:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}

RESERVATION DETAILS:
- Room: ${selectedRoom?.name}
- Check-in: ${new Date(checkIn).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
- Check-out: ${new Date(checkOut).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
- Number of Nights: ${nights}
- Number of Guests: ${guests}

PRICING:
- Room Rate: ₹${selectedRoom?.price.toLocaleString('en-IN')}/night
- Subtotal: ₹${subtotal.toLocaleString('en-IN')}
- Taxes (18%): ₹${taxes.toLocaleString('en-IN')}
- Total: ₹${total.toLocaleString('en-IN')}

SPECIAL REQUESTS:
${specialRequests || 'None'}

---
Happy Stay Resort, Sirumalai, Dindigul
    `.trim()

    // Open email client with pre-filled booking details
    const mailtoLink = `mailto:vmeditrack16@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
    window.open(mailtoLink, '_blank')

    // Small delay to allow email client to open
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Navigate to confirmation page with booking details
    const params = new URLSearchParams({
      id: bookingId,
      room: selectedRoom?.id || "",
      checkIn,
      checkOut,
      guests,
      name,
      email,
      total: total.toString(),
    })

    router.push(`/booking/confirmation?${params.toString()}`)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Header */}
      <section className="pt-28 pb-8 bg-muted/50 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <Link 
            href="/rooms" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Rooms
          </Link>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">
            Book Your Stay
          </h1>
          <p className="text-muted-foreground mt-2">
            Complete your reservation at Happy Stay Resort
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Booking Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Room Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-serif">
                      <CalendarDays className="h-5 w-5 text-primary" />
                      Select Room & Dates
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="room">Room Type</Label>
                      <Select 
                        value={selectedRoom?.id} 
                        onValueChange={(value) => setSelectedRoom(getRoomById(value))}
                      >
                        <SelectTrigger id="room">
                          <SelectValue placeholder="Select a room" />
                        </SelectTrigger>
                        <SelectContent>
                          {rooms.map((room) => (
                            <SelectItem key={room.id} value={room.id}>
                              {room.name} - &#8377;{room.price.toLocaleString('en-IN')}/night
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {selectedRoom && (
                      <div className="flex gap-4 p-4 bg-muted rounded-lg">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={selectedRoom.image}
                            alt={selectedRoom.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{selectedRoom.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {selectedRoom.size} | Up to {selectedRoom.capacity} guests
                          </p>
                          <p className="text-sm text-primary font-semibold mt-2">
                            &#8377;{selectedRoom.price.toLocaleString('en-IN')} per night
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="checkin">Check-in Date</Label>
                        <Input
                          id="checkin"
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          min={today}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="checkout">Check-out Date</Label>
                        <Input
                          id="checkout"
                          type="date"
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          min={checkIn || today}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Select value={guests} onValueChange={setGuests}>
                        <SelectTrigger id="guests">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4].map((num) => (
                            <SelectItem 
                              key={num} 
                              value={num.toString()}
                              disabled={selectedRoom ? num > selectedRoom.capacity : false}
                            >
                              {num} {num === 1 ? "Guest" : "Guests"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Guest Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-serif">
                      <Users className="h-5 w-5 text-primary" />
                      Guest Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 99942 12369"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requests">Special Requests (Optional)</Label>
                      <textarea
                        id="requests"
                        className="w-full min-h-[100px] px-3 py-2 bg-background border border-input rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                        placeholder="Any special requests or requirements..."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-serif">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Payment Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                      <Shield className="h-5 w-5 text-accent mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground">Pay at Hotel</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          No payment required now. Pay securely when you arrive at the hotel. 
                          We accept all major credit cards, UPI, and cash.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Booking Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-28">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif">Booking Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {selectedRoom && (
                        <>
                          <div className="relative h-40 rounded-lg overflow-hidden">
                            <Image
                              src={selectedRoom.image}
                              alt={selectedRoom.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{selectedRoom.name}</h4>
                            <p className="text-sm text-muted-foreground">Happy Stay Resort, Sirumalai</p>
                          </div>
                        </>
                      )}

                      {checkIn && checkOut && (
                        <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Check-in</p>
                            <p className="font-medium text-foreground">
                              {new Date(checkIn).toLocaleDateString('en-IN', { 
                                day: 'numeric', 
                                month: 'short', 
                                year: 'numeric' 
                              })}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Check-out</p>
                            <p className="font-medium text-foreground">
                              {new Date(checkOut).toLocaleDateString('en-IN', { 
                                day: 'numeric', 
                                month: 'short', 
                                year: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            &#8377;{selectedRoom?.price.toLocaleString('en-IN')} x {nights} {nights === 1 ? 'night' : 'nights'}
                          </span>
                          <span className="text-foreground">&#8377;{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Taxes & Fees (18%)</span>
                          <span className="text-foreground">&#8377;{taxes.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-border">
                          <span className="font-semibold text-foreground">Total</span>
                          <span className="font-serif text-xl font-bold text-primary">
                            &#8377;{total.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        size="lg"
                        disabled={!checkIn || !checkOut || !name || !email || !phone || isSubmitting}
                      >
                        {isSubmitting ? "Processing..." : "Confirm Booking"}
                      </Button>

                      <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <Check className="h-4 w-4 text-accent" />
                        Free cancellation up to 24 hours before check-in
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    }>
      <BookingForm />
    </Suspense>
  )
}
