"use client"

import { useState } from "react"

const images = [
  {
    url: "/luxury-hotel-exterior-at-sunset.jpg",
    title: "Tòa Nhà Chính",
  },
  {
    url: "/luxury-hotel-infinity-pool-with-city-view.jpg",
    title: "Hồ Bơi Vô Cực",
  },
  {
    url: "/luxury-hotel-spa-treatment-room.jpg",
    title: "Spa & Wellness",
  },
  {
    url: "/luxury-hotel-presidential-suite-bedroom.jpg",
    title: "Suite Tổng Thống",
  },
  {
    url: "/luxury-hotel-fine-dining-restaurant.jpg",
    title: "Nhà Hàng Cao Cấp",
  },
  {
    url: "/luxury-hotel-grand-ballroom.jpg",
    title: "Phòng Hội Nghị",
  },
]

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Thư Viện Ảnh</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Khám Phá Không Gian</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Chiêm ngưỡng vẻ đẹp sang trọng và đẳng cấp của Royal Palace Hotel
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-80 overflow-hidden rounded-lg cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-xl font-bold">{image.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={images[selectedImage].url || "/placeholder.svg"}
            alt={images[selectedImage].title}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </section>
  )
}
