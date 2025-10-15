"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Phone, Mail } from "lucide-react"

export function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkin: "",
    checkout: "",
    guests: "2",
    room: "deluxe",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking data:", formData)
    alert("Cảm ơn bạn! Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.")
  }

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-secondary mb-4">Đặt Phòng</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Bắt Đầu Hành Trình Của Bạn</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Liên hệ với chúng tôi để đặt phòng hoặc tìm hiểu thêm thông tin
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Họ và Tên</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-md border bg-background"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Số Điện Thoại</label>
                    <input
                      type="tel"
                      required
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Ngày Nhận Phòng</label>
                    <input
                      type="date"
                      required
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.checkin}
                      onChange={(e) => setFormData({ ...formData, checkin: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Ngày Trả Phòng</label>
                    <input
                      type="date"
                      required
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.checkout}
                      onChange={(e) => setFormData({ ...formData, checkout: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Số Khách</label>
                    <select
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    >
                      <option value="1">1 người</option>
                      <option value="2">2 người</option>
                      <option value="3">3 người</option>
                      <option value="4">4 người</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Loại Phòng</label>
                    <select
                      className="w-full px-4 py-3 rounded-md border bg-background"
                      value={formData.room}
                      onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    >
                      <option value="deluxe">Phòng Deluxe</option>
                      <option value="executive">Phòng Executive</option>
                      <option value="suite">Suite Hoàng Gia</option>
                    </select>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 py-6 text-lg">
                  Gửi Yêu Cầu Đặt Phòng
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Điện Thoại</h3>
                    <p className="text-muted-foreground">+84 123 456 789</p>
                    <p className="text-muted-foreground">+84 987 654 321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Email</h3>
                    <p className="text-muted-foreground">info@royalpalace.vn</p>
                    <p className="text-muted-foreground">booking@royalpalace.vn</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Giờ Làm Việc</h3>
                    <p className="text-muted-foreground">Thứ 2 - Chủ Nhật</p>
                    <p className="text-muted-foreground">24/7 - Luôn sẵn sàng phục vụ</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary text-secondary-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Ưu Đãi Đặc Biệt</h3>
                <p className="mb-4 leading-relaxed">
                  Đặt phòng trực tiếp và nhận ngay ưu đãi giảm giá 20% cho lần đầu lưu trú
                </p>
                <ul className="space-y-2 text-sm">
                  <li>✓ Miễn phí nâng hạng phòng (tùy tình trạng)</li>
                  <li>✓ Bữa sáng buffet miễn phí</li>
                  <li>✓ Đưa đón sân bay miễn phí</li>
                  <li>✓ Giảm 30% dịch vụ Spa</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
