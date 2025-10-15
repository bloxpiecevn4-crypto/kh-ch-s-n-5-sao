import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bed, Users, Maximize } from "lucide-react"

const rooms = [
  {
    name: "Phòng Deluxe",
    description: "Phòng sang trọng với view thành phố tuyệt đẹp",
    price: "3.500.000",
    image: "/luxury-hotel-deluxe-room-with-city-view.jpg",
    size: "35m²",
    guests: "2 người",
    beds: "1 giường King",
  },
  {
    name: "Phòng Executive",
    description: "Không gian rộng rãi với khu vực làm việc riêng",
    price: "5.200.000",
    image: "/luxury-hotel-executive-room-with-workspace.jpg",
    size: "45m²",
    guests: "2-3 người",
    beds: "1 giường King",
  },
  {
    name: "Suite Hoàng Gia",
    description: "Căn hộ cao cấp với phòng khách và phòng ngủ riêng biệt",
    price: "12.800.000",
    image: "/luxury-hotel-royal-suite-with-living-room.jpg",
    size: "85m²",
    guests: "4 người",
    beds: "2 giường King",
  },
]

export function Rooms() {
  return (
    <section id="rooms" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Phòng & Suite</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Không Gian Nghỉ Dưỡng Đẳng Cấp</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Mỗi phòng được thiết kế tinh tế với nội thất cao cấp, mang đến trải nghiệm nghỉ ngơi tuyệt vời nhất
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <Card key={room.name} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image || "/placeholder.svg"}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{room.name}</h3>
                  <p className="text-muted-foreground text-sm">{room.description}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{room.guests}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{room.beds}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground">Từ</p>
                    <p className="text-2xl font-bold text-secondary">{room.price}₫</p>
                    <p className="text-xs text-muted-foreground">/ đêm</p>
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/90">Đặt Ngay</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
