import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Star, TreePine, UtensilsCrossed, Waves, Mountain, Clock, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RoomCard } from "@/components/room-card"
import { rooms } from "@/lib/rooms-data"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-resort.jpg"
            alt="Happy Stay Resort - Sirumalai Hills"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20">
          <div className="max-w-2xl">
            <p className="text-background/80 tracking-widest uppercase text-sm mb-4">
              Welcome to
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-background mb-6 leading-tight text-balance">
              Happy Stay Resort
            </h1>
            <div className="flex items-center gap-2 text-background/90 mb-6">
              <MapPin className="h-5 w-5" />
              <span className="text-lg">Sirumalai Hills, Dindigul, Tamil Nadu</span>
            </div>
            <p className="text-background/80 text-lg leading-relaxed mb-8 max-w-xl">
              Escape to the misty hills of Sirumalai and discover tranquility at our boutique resort. 
              Where nature meets comfort, and every moment becomes a cherished memory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                <Link href="/rooms">Explore Rooms</Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline" 
                className="border-background/50 text-background hover:bg-background/10 bg-transparent"
              >
                <Link href="/booking">Book Your Stay</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-background/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-background/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              <span className="text-sm font-medium">4.8 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span className="text-sm font-medium">24/7 Service</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm font-medium">Best Price Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Mountain className="h-5 w-5" />
              <span className="text-sm font-medium">Hill Station Location</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                <Image
                  src="/images/resort-pool.jpg"
                  alt="Resort Pool"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-lg shadow-lg hidden lg:block">
                <p className="font-serif text-4xl font-bold">15+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </div>

            <div>
              <p className="text-primary tracking-widest uppercase text-sm mb-4">
                About Us
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
                A Sanctuary in the Hills of Sirumalai
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nestled at an altitude of 1600 meters in the picturesque Sirumalai hills of Dindigul, 
                Happy Stay Resort offers a perfect blend of natural beauty and modern comfort. 
                Our resort is surrounded by lush greenery, exotic flora, and the melodious chirping of birds.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you seek a peaceful retreat, a romantic getaway, or a family adventure, 
                our dedicated team ensures every guest experiences the warmth of true South Indian hospitality.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <TreePine className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Nature Trails</h4>
                    <p className="text-sm text-muted-foreground">Explore scenic paths</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <UtensilsCrossed className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Local Cuisine</h4>
                    <p className="text-sm text-muted-foreground">Authentic flavors</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Waves className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Pool & Spa</h4>
                    <p className="text-sm text-muted-foreground">Relax & rejuvenate</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Mountain className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Mountain Views</h4>
                    <p className="text-sm text-muted-foreground">Breathtaking scenery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Preview Section */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-primary tracking-widest uppercase text-sm mb-4">
              Accommodations
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Rooms & Suites
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Choose from our carefully designed rooms, each offering a unique experience 
              with stunning views and modern amenities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/rooms">View All Rooms</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary tracking-widest uppercase text-sm mb-4">
                Amenities
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6 text-balance">
                Everything You Need for a Perfect Stay
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From wellness facilities to gourmet dining, we offer a range of amenities 
                designed to make your stay comfortable and memorable.
              </p>

              <div className="space-y-4">
                {[
                  "Swimming Pool with Mountain View",
                  "Multi-cuisine Restaurant",
                  "Spa & Wellness Center",
                  "Conference & Banquet Hall",
                  "Trekking & Nature Walks",
                  "Bonfire & BBQ Area",
                  "Kids Play Area",
                  "Free WiFi & Parking",
                ].map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    <span className="text-foreground">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/restaurant.jpg"
                alt="Resort Restaurant"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
            Ready for Your Mountain Escape?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Book your stay today and experience the magic of Sirumalai hills. 
            Special discounts available for early bookings!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              className="bg-background text-foreground hover:bg-background/90 px-8"
            >
              <Link href="/booking">Book Now</Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            >
              <a href="tel:+919994212369">Call Us</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-primary tracking-widest uppercase text-sm mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-muted-foreground">
              Have questions? We are here to help you plan your perfect getaway.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="inline-flex p-3 bg-background rounded-full mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Location</h4>
              <p className="text-sm text-muted-foreground">
                Happy Stay Resort, Sirumalai Hills, Dindigul, Tamil Nadu 624710
              </p>
            </div>

            <div className="text-center p-6 bg-muted rounded-lg">
              <div className="inline-flex p-3 bg-background rounded-full mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Email</h4>
              <a 
                href="mailto:vmeditrack16@gmail.com" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                vmeditrack16@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
