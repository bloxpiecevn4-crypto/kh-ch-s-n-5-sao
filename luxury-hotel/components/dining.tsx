import { Card, CardContent } from "@/components/ui/card"

const restaurants = [
  {
    name: "La Maison",
    cuisine: "Ẩm Thực Pháp",
    description: "Nhà hàng cao cấp phục vụ các món ăn Pháp tinh tế trong không gian sang trọng",
    image: "/elegant-french-restaurant.png",
    hours: "18:00 - 23:00",
  },
  {
    name: "Sakura Garden",
    cuisine: "Ẩm Thực Nhật Bản",
    description: "Trải nghiệm sushi và sashimi tươi ngon cùng các món Nhật truyền thống",
    image: "/modern-japanese-restaurant-with-sushi-bar.jpg",
    hours: "12:00 - 22:00",
  },
  {
    name: "The Rooftop",
    cuisine: "Bar & Lounge",
    description: "Quầy bar trên tầng thượng với view 360° và cocktail độc đáo",
    image: "/luxury-rooftop-bar-with-city-view-at-night.jpg",
    hours: "17:00 - 02:00",
  },
]

export function Dining() {
  return (
    <section id="dining" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Ẩm Thực</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Hành Trình Khám Phá Hương Vị</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Thưởng thức những món ăn tinh tế từ khắp nơi trên thế giới, được chế biến bởi các đầu bếp hàng đầu
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.name} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={restaurant.image || "/placeholder.svg"}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {restaurant.cuisine}
                </div>
              </div>
              <CardContent className="p-6 space-y-3">
                <h3 className="text-2xl font-bold">{restaurant.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{restaurant.description}</p>
                <div className="pt-3 border-t">
                  <p className="text-sm text-muted-foreground">
                    Giờ mở cửa: <span className="font-semibold text-foreground">{restaurant.hours}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
