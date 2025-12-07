"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const slides = [
  {
    id: 1,
    image: "/images/窗花_5.jpg",
    title: "Dreamers 窗花传播平台",
    subtitle: "传承 非遗文化 点亮 生活之美",
    desc: "探索中国传统剪纸艺术的无限魅力，体验在线创作的乐趣，与万千爱好者共同分享您的创意与激情。",
  },
  {
    id: 2,
    image: "/images/窗花_32.jpeg",
    title: "Dreamers 窗花传播平台",
    subtitle: "传承 非遗文化 点亮 生活之美",
    desc: "探索中国传统剪纸艺术的无限魅力，体验在线创作的乐趣，与万千爱好者共同分享您的创意与激情。",
  },
  {
    id: 3,
    image: "/images/窗花_18.jpg",
    title: "Dreamers 窗花传播平台",
    subtitle: "传承 非遗文化 点亮 生活之美",
    desc: "探索中国传统剪纸艺术的无限魅力，体验在线创作的乐趣，与万千爱好者共同分享您的创意与激情。",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          )}
        >
          {/* Background Image - Filling the screen and showing full image (stretching if necessary) */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-fill"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#052945]/40 via-transparent to-[#0F4C75]/80" />
          </div>
          
          <div className="relative z-20 container mx-auto px-4 h-full flex flex-col items-center justify-center text-center text-white pt-20">
            <h2 className={cn(
              "text-4xl md:text-6xl font-bold mb-4 transition-all duration-700 delay-300 transform text-shadow-hero",
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              {slide.title}
            </h2>
            <h3 className={cn(
              "text-2xl md:text-4xl font-bold mb-6 transition-all duration-700 delay-500 transform text-shadow-hero",
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              {slide.subtitle}
            </h3>
            <p className={cn(
              "max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 transition-all duration-700 delay-700 transform text-shadow-hero",
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              {slide.desc}
            </p>
            <div className={cn(
              "flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-900 transform",
              index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            )}>
              <Link href="/gallery" className="px-8 py-3 rounded-full bg-transparent border-2 border-white text-white font-medium text-lg hover:bg-white hover:text-titlecolor transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
                浏览作品
              </Link>
              <Link href="/editor" className="px-8 py-3 rounded-full bg-brcolor text-white font-medium text-lg hover:bg-white hover:text-brcolor transition-all duration-300 transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2">
                开始创作 <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 text-white hover:bg-white/30 transition-colors hidden md:block"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/10 text-white hover:bg-white/30 transition-colors hidden md:block"
      >
        <ChevronRight size={32} />
      </button>
    </section>
  );
}