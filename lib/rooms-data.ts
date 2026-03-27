import { Room } from "@/components/room-card"

export const rooms: Room[] = [
  {
    id: "premium",
    name: "Premium Suite",
    description: "Indulge in luxury with our spacious Premium Suite featuring a private balcony with panoramic mountain views, king-size bed, and premium amenities for an unforgettable stay.",
    price: 7999,
    originalPrice: 9999,
    image: "/images/premium-room.jpg",
    capacity: 4,
    size: "450 sq ft",
    amenities: ["WiFi", "AC", "TV", "Breakfast", "Mini Bar", "Mountain View"],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    description: "Experience comfort and elegance in our Deluxe Room with a queen-size bed, cozy reading corner, and a private balcony overlooking the serene hillside.",
    price: 4999,
    originalPrice: 5999,
    image: "/images/deluxe-room.jpg",
    capacity: 3,
    size: "350 sq ft",
    amenities: ["WiFi", "AC", "TV", "Breakfast", "Balcony"],
  },
  {
    id: "normal",
    name: "Standard Room",
    description: "Our comfortable Standard Room offers all essential amenities for a pleasant stay, featuring a double bed and garden views at an affordable price.",
    price: 2499,
    image: "/images/normal-room.jpg",
    capacity: 2,
    size: "250 sq ft",
    amenities: ["WiFi", "AC", "TV", "Garden View"],
  },
]

export function getRoomById(id: string): Room | undefined {
  return rooms.find(room => room.id === id)
}
