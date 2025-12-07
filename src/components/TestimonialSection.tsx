"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "张晓明",
    role: "剪纸爱好者",
    content: "在这里我找到了志同道合的朋友，不仅学会了剪纸，还把自己设计的窗花分享给了更多人，非常有成就感！",
    image: "/images/窗花_73.jpg",
  },
  {
    id: 2,
    name: "李华",
    role: "在校大学生",
    content: "平台的在线创作工具非常好用，即使没有美术基础也能设计出漂亮的图案，而且教程非常详细。",
    image: "/images/窗花_74.jpg",
  },
  {
    id: 3,
    name: "王老师",
    role: "非遗传承人",
    content: "作为一名非遗传承人，很高兴看到这么多年轻人通过这个平台关注和喜爱剪纸艺术，这是文化的传承。",
    image: "/images/窗花_75.jpg",
  },
];

export function TestimonialSection() {
  return (
    <section className="py-20 bg-sectionbg/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Heart className="text-brcolor w-10 h-10 animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-4xl font-foxi font-bold text-titlecolor mb-4 animate-fade-in">
            用户 <span className="text-brcolor">心声</span>
          </h2>
          <h3 className="text-xl md:text-2xl font-foxi text-paracolor animate-fade-in animation-delay-200">
            大家对 <span className="text-brcolor">Dreamers</span> 的评价
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in animation-delay-400">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg text-center relative hover:-translate-y-2 transition-transform duration-300 border border-white/20">
              <Link href="/community" className="block w-20 h-20 mx-auto rounded-full overflow-hidden mb-6 border-4 border-sectionbg hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="absolute top-8 right-8 opacity-10">
                <Quote size={40} className="text-brcolor" />
              </div>
              <p className="text-paracolor leading-relaxed mb-6 italic">
                "{item.content}"
              </p>
              <div>
                <h3 className="text-lg font-bold text-titlecolor">{item.name}</h3>
                <p className="text-sm text-brcolor">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}