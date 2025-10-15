import { Wifi, Dumbbell, Waves, Utensils, Car, Sparkles, Coffee, Shield } from "lucide-react"

const amenities = [
  {
    icon: Wifi,
    title: "WiFi Tốc Độ Cao",
    description: "Kết nối internet miễn phí trong toàn bộ khách sạn",
  },
  {
    icon: Dumbbell,
    title: "Phòng Gym",
    description: "Trung tâm thể dục hiện đại với thiết bị cao cấp",
  },
  {
    icon: Waves,
    title: "Hồ Bơi Vô Cực",
    description: "Hồ bơi ngoài trời với view toàn cảnh thành phố",
  },
  {
    icon: Utensils,
    title: "Nhà Hàng 5 Sao",
    description: "Ẩm thực đa quốc gia do đầu bếp nổi tiếng phụ trách",
  },
  {
    icon: Sparkles,
    title: "Spa & Massage",
    description: "Dịch vụ chăm sóc sức khỏe và làm đẹp chuyên nghiệp",
  },
  {
    icon: Car,
    title: "Đưa Đón Sân Bay",
    description: "Dịch vụ xe sang đưa đón miễn phí",
  },
  {
    icon: Coffee,
    title: "Quầy Bar Sang Trọng",
    description: "Thưởng thức cocktail và đồ uống cao cấp",
  },
  {
    icon: Shield,
    title: "An Ninh 24/7",
    description: "Hệ thống bảo mật hiện đại đảm bảo an toàn",
  },
]

export function Amenities() {
  return (
    <section id="amenities" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Tiện Nghi</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Dịch Vụ Đẳng Cấp Quốc Tế</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Trải nghiệm những tiện nghi hiện đại và dịch vụ hoàn hảo được thiết kế để đáp ứng mọi nhu cầu của bạn
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="text-center space-y-4 p-6 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10">
                <amenity.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">{amenity.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
