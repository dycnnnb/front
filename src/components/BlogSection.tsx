"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Newspaper, Calendar, User } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "2025年“剪纸中国”全国剪纸创意大赛正式启动报名",
    date: "2025-07-22",
    author: "平台官方",
    image: "/images/窗花_5.jpg",
  },
  {
    id: 2,
    title: "非遗传承人张大师将在本周末进行线上直播教学，敬请关注。",
    date: "2025-07-20",
    author: "社区运营",
    image: "/images/窗花_7.jpeg",
  },
  {
    id: 3,
    title: "“剪纸进校园”公益活动圆满结束，数百名小学生体验剪纸乐趣。",
    date: "2025-07-18",
    author: "公益小组",
    image: "/images/窗花_18.jpg",
  },
];

export function BlogSection() {
  return (
    <section className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Newspaper className="text-brcolor w-10 h-10 animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-4xl font-foxi font-bold text-titlecolor mb-4 animate-fade-in">
            社区 <span className="text-brcolor">最新</span> 动态
          </h2>
          <h3 className="text-xl md:text-2xl font-foxi text-paracolor animate-fade-in animation-delay-200">
            了解 <span className="text-brcolor">剪纸圈</span> 的新鲜事
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in animation-delay-400">
          {posts.map((post) => (
            <Link href="/community" key={post.id} className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group block border border-white/20">
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/40 to-transparent group-hover:from-[#052945]/20 transition-colors duration-300" />
              </div>
              
              <div className="p-6 border border-t-0 border-white/20 rounded-b-xl">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                
                <h2 className="text-lg font-bold font-foxi mb-4 line-clamp-2 h-14 text-titlecolor group-hover:text-brcolor transition-colors">
                  {post.title}
                </h2>
                
                <div className="pt-4 border-t border-white/20">
                  <span className="text-brcolor font-medium group-hover:text-titlecolor transition-colors uppercase text-sm tracking-wider">
                    阅读更多
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
