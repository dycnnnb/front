"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const brands = [
  "/images/窗花_18.jpg",
  "/images/窗花_32.jpeg",
  "/images/窗花_36.jpg",
  "/images/窗花_38.jpeg",
  "/images/窗花_5.jpg",
  "/images/窗花_7.jpeg",
];

export function Brand() {
  return (
    <section className="py-20 bg-sectionbg/80 backdrop-blur-sm relative overflow-hidden animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-16">
          {brands.map((src, index) => (
            <Link 
              href="/community" 
              key={index} 
              className="w-24 h-24 relative hover:scale-110 transition-all duration-300 block animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Image
                src={src}
                alt={`Partner ${index + 1}`}
                fill
                className="object-cover rounded-full border-2 border-brcolor shadow-md"
              />
            </Link>
          ))}
        </div>
        
        <div className="relative h-64 md:h-80 w-full max-w-3xl mx-auto animate-fade-in animation-delay-200">
           <Image
             src="/images/窗花_28.png"
             alt="Decoration"
             fill
             className="object-contain"
           />
        </div>
      </div>
    </section>
  );
}