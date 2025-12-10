"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import LiquidGlass from "@/components/LiquidGlass";

const scrollingImages = [
  '/images/窗花_18.jpg',
  '/images/窗花_28.png',
  '/images/窗花_32.jpeg',
  '/images/窗花_33.jpg',
  '/images/窗花_36.jpg',
  '/images/窗花_38.jpeg',
  '/images/窗花_41.jpg',
  '/images/窗花_5.jpg',
  '/images/窗花_7.jpeg'
];

export function Hero() {
  const [offsetY, setOffsetY] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Slideshow logic
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % scrollingImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden py-24">
      {/* Full Screen Background Slideshow */}
      <div className="absolute inset-0 -z-20">
        {scrollingImages.map((src, index) => (
          <div
            key={src}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000 ease-in-out",
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={src}
              alt={`Background ${index}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Overlay for readability */}
      <div className="absolute inset-0 -z-10 bg-white/40 backdrop-blur-[2px]"></div>

      {/* Main Content Jumbotron */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center text-center">
        <div className="animate-fade-in-up max-w-6xl w-full mb-16">
          <LiquidGlass
            displacementScale={100}
            blurAmount={1}
            saturation={180}
            cornerRadius={32}
            padding=""
            className="p-8 md:p-14 shadow-2xl border border-white/60"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-smiley text-titlecolor tracking-wider mb-12 drop-shadow-sm">
              <span className="text-brcolor inline-block">Dreamers</span> 窗花集
            </h1>
            
            <p className="text-xl md:text-3xl text-paracolor font-light tracking-widest mb-12 font-barlow">
              传承 · 非遗 · 创新 · 生活
            </p>
            
            <p className="text-lg md:text-xl text-paracolor/90 max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
              探索中国传统剪纸艺术的无限魅力，体验无需纸剪的数字化创作乐趣。
              <br className="hidden md:block" />
              在这里，每一个灵感都能绽放成独特的艺术之花，与万千爱好者共同分享您的创意与激情。
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <Link 
                href="/editor" 
                className="group relative px-10 py-5 bg-brcolor hover:bg-brcolor-light text-white rounded-full text-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Palette className="w-6 h-6" />
                  立即创作
                </span>
              </Link>
              
              <Link 
                href="/gallery" 
                className="group px-10 py-5 bg-white/60 hover:bg-white/80 backdrop-blur-md border border-white/50 text-titlecolor rounded-full text-xl font-bold transition-all duration-300 flex items-center gap-2 hover:-translate-y-1 shadow-lg"
              >
                <Sparkles className="w-6 h-6 text-yellow-600" />
                浏览作品
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </LiquidGlass>
        </div>
      </div>
    </section>
  );
}
