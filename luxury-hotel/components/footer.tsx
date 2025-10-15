import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-secondary rounded-sm flex items-center justify-center">
                <span className="text-2xl font-bold text-secondary-foreground">R</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight">ROYAL PALACE</span>
                <span className="text-xs tracking-widest opacity-80">LUXURY HOTEL</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Khách sạn 5 sao hàng đầu mang đến trải nghiệm nghỉ dưỡng đẳng cấp quốc tế với dịch vụ hoàn hảo và tiện
              nghi hiện đại.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Khám Phá</h3>
            <ul className="space-y-3 text-sm opacity-80">
              <li>
                <a href="#rooms" className="hover:opacity-100 transition-opacity">
                  Phòng & Suite
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:opacity-100 transition-opacity">
                  Tiện Nghi
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:opacity-100 transition-opacity">
                  Ẩm Thực
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Sự Kiện & Hội Nghị
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Ưu Đãi Đặc Biệt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Dịch Vụ</h3>
            <ul className="space-y-3 text-sm opacity-80">
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Spa & Wellness
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Phòng Gym
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Hồ Bơi
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Dịch Vụ Phòng 24/7
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition-opacity">
                  Đưa Đón Sân Bay
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Liên Hệ</h3>
            <ul className="space-y-3 text-sm opacity-80">
              <li>123 Đường Lê Lợi, Quận 1</li>
              <li>Thành phố Hồ Chí Minh, Việt Nam</li>
              <li className="pt-2">
                <a href="tel:+84123456789" className="hover:opacity-100 transition-opacity">
                  +84 123 456 789
                </a>
              </li>
              <li>
                <a href="mailto:info@royalpalace.vn" className="hover:opacity-100 transition-opacity">
                  info@royalpalace.vn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-60">
          <p>&copy; 2025 Royal Palace Hotel. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  )
}
