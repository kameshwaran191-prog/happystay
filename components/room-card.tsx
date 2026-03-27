import Image from "next/image"
import Link from "next/link"
import { Users, Maximize, Wifi, Wind, Tv, Coffee } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export interface Room {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  capacity: number
  size: string
  amenities: string[]
}

interface RoomCardProps {
  room: Room
  featured?: boolean
}

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  ac: <Wind className="h-4 w-4" />,
  tv: <Tv className="h-4 w-4" />,
  breakfast: <Coffee className="h-4 w-4" />,
}

export function RoomCard({ room, featured = false }: RoomCardProps) {
  return (
    <Card className={`overflow-hidden group border-border bg-card ${featured ? 'lg:col-span-2' : ''}`}>
      <div className={`grid ${featured ? 'lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Image */}
        <div className={`relative overflow-hidden ${featured ? 'h-64 lg:h-full' : 'h-56'}`}>
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {room.originalPrice && (
            <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
              Save {Math.round(((room.originalPrice - room.price) / room.originalPrice) * 100)}%
            </div>
          )}
        </div>

        {/* Content */}
        <CardContent className={`p-6 ${featured ? 'lg:p-8' : ''} flex flex-col justify-between`}>
          <div>
            <h3 className="font-serif text-xl lg:text-2xl font-semibold text-card-foreground mb-2">
              {room.name}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              {room.description}
            </p>

            {/* Room Details */}
            <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>{room.capacity} Guests</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize className="h-4 w-4" />
                <span>{room.size}</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mb-6">
              {room.amenities.map((amenity) => (
                <span
                  key={amenity}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-full"
                >
                  {amenityIcons[amenity.toLowerCase()] || null}
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* Price & CTA */}
          <div className="flex items-end justify-between">
            <div>
              {room.originalPrice && (
                <span className="text-sm text-muted-foreground line-through mr-2">
                  &#8377;{room.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-2xl font-bold text-primary">
                  &#8377;{room.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-muted-foreground">/ night</span>
              </div>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href={`/booking?room=${room.id}`}>Book Now</Link>
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}
