import Link from "next/link"
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-2xl font-bold tracking-tight">
                Happy Stay
              </h3>
              <p className="text-sm text-background/60 tracking-widest uppercase">
                Resort
              </p>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Experience tranquility amidst the misty hills of Sirumalai. 
              Your perfect escape awaits.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link 
                href="/" 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/rooms" 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                Our Rooms
              </Link>
              <Link 
                href="/#amenities" 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                Amenities
              </Link>
              <Link 
                href="/booking" 
                className="text-sm text-background/70 hover:text-background transition-colors"
              >
                Book Now
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Happy Stay Resort, Sirumalai Hills, Dindigul, Tamil Nadu 624710</span>
              </a>
              <a 
                href="tel:+919994212369" 
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                +91 99942 12369
              </a>
              <a 
                href="mailto:vmeditrack16@gmail.com" 
                className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0" />
                vmeditrack16@gmail.com
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-background/10 rounded-full hover:bg-background/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <p className="text-xs text-background/50">
              Share your stay with #HappyStayResort
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-background/50">
              &copy; {new Date().getFullYear()} Happy Stay Resort. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link 
                href="#" 
                className="text-xs text-background/50 hover:text-background/70 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                href="#" 
                className="text-xs text-background/50 hover:text-background/70 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
