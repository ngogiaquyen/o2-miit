"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/banner/banner1.png",
    title: "Bộ Sưu Tập Mùa Hè",
    description: "Thoải mái và phong cách cho bé vui chơi mỗi ngày",
    ctaText: "Khám Phá Ngay",
    ctaLink: "/products",
  },
  {
    id: 2,
    image: "/images/banner/banner2.png",
    title: "Chất Liệu An Toàn",
    description: "100% cotton hữu cơ, nâng niu làn da nhạy cảm của bé",
    ctaText: "Tìm Hiểu Thêm",
    ctaLink: "/about",
  },
  {
    id: 3,
    image: "/images/banner/banner3.png",
    title: "Phong Cách Đáng Yêu",
    description: "Những thiết kế độc quyền chỉ có tại cửa hàng",
    ctaText: "Mua Sắm Ngay",
    ctaLink: "/products",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000); // 5 seconds interval
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full overflow-hidden group">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="min-w-full relative">
            <Image
              src={slide.image}
              alt="Slide image"
              width={6667}
              height={2500}
              className="w-full h-auto object-cover object-center aspect-[3751/2084] lg:aspect-[6667/2500]"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

    </div>
  );
}
