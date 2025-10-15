import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/luxury-hotel-lobby-with-marble-floors-and-chandeli.jpg" alt="Royal Palace Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <p className="text-sm tracking-[0.3em] uppercase text-secondary">Chào Mừng Đến Với</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-balance">
              Trải Nghiệm Đẳng Cấp Hoàng Gia
            </h1>
          </div>

          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto text-pretty leading-relaxed">
            Khám phá sự sang trọng tuyệt đối tại khách sạn 5 sao với dịch vụ hoàn hảo, tiện nghi hiện đại và không gian
            nghỉ dưỡng đẳng cấp quốc tế
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-6">
              Khám Phá Ngay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-white text-white hover:bg-white/10 bg-transparent"
            >
              Xem Phòng
            </Button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/80" />
        </div>
      </div>
    </section>
  )
}
