"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { User, Heart, Download, ArrowRight } from "lucide-react";

const works = [
  {
    id: 1,
    title: "喜鹊登梅",
    desc: "喜鹊登梅是中国传统吉祥图案之一，寓意喜上眉梢，喜事临门。",
    image: "/images/窗花_18.jpg",
    author: "张大师",
    likes: "1.2k",
    downloads: "500+",
    tag: "热门推荐",
  },
  {
    id: 2,
    title: "连年有余",
    desc: "莲花和鲤鱼的组合，寓意生活富足，每年都有多余的财富。",
    image: "/images/窗花_36.jpg",
    author: "李老师",
    likes: "2.5k",
    downloads: "800+",
    tag: "大师之作",
  },
  {
    id: 3,
    title: "龙凤呈祥",
    desc: "龙和凤的图案，象征着祥瑞和吉庆，常用于婚庆装饰。",
    image: "/images/窗花_32.jpeg",
    author: "王小明",
    likes: "800",
    downloads: "100+",
    tag: "最新上传",
  },
];

export function FeaturedWorks() {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="md:w-1/2">
            <h3 className="text-3xl md:text-4xl font-smiley font-bold text-titlecolor border-l-4 border-brcolor pl-4 animate-fade-in">
              精选窗花作品展示
            </h3>
          </div>
          <div className="md:w-1/2">
            <p className="text-paracolor leading-relaxed animate-fade-in animation-delay-200">
              在这里发现最美的窗花作品，感受传统文化的独特魅力。无论是传统题材还是现代创新，都能在这里找到灵感。 <span className="text-brcolor font-medium">每一幅作品都是心血的结晶。</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <div 
              key={work.id} 
              className="glass-card rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300 animate-fade-in opacity-0"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden h-64">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/60 to-transparent group-hover:from-[#052945]/40 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-brcolor text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {work.tag}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-paracolor mb-4 border-b border-white/20 pb-4">
                  <span className="flex items-center gap-1"><User size={14} /> {work.author}</span>
                  <span className="flex items-center gap-1"><Heart size={14} /> {work.likes}</span>
                  <span className="flex items-center gap-1"><Download size={14} /> {work.downloads}</span>
                </div>
                
                <h2 className="text-xl font-bold font-foxi mb-2">
                  <Link href="/gallery" className="text-titlecolor hover:text-brcolor transition-colors">
                    {work.title}
                  </Link>
                </h2>
                <p className="text-paracolor text-sm mb-6 line-clamp-2">
                  {work.desc}
                </p>
                
                <div>
                  <Link href="/community" className="inline-flex items-center gap-2 text-brcolor font-medium hover:text-titlecolor transition-colors group-hover:translate-x-2 duration-300">
                    查看详情 <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}