import React from "react";
import { VideoSection } from "@/components/VideoSection";
import { Play, Clock, Star } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import LiquidGlass from "@/components/LiquidGlass";

export const metadata: Metadata = {
  title: "剪纸教程 | 窗花集 Dreamers - 从入门到精通",
  description: "汇集全国名家剪纸教程，涵盖基础工具、传统纹样、大师技法与现代创意设计。",
  keywords: "剪纸教程, 剪纸教学, 剪纸视频, 非遗传承, 剪纸技巧",
};

const tutorials = [
  {
    id: 1,
    title: "剪纸基础：工具选择与使用",
    duration: "15:20",
    level: "入门",
    image: "/images/窗花_41.jpg",
  },
  {
    id: 2,
    title: "传统纹样解析：莲花与鲤鱼",
    duration: "24:45",
    level: "进阶",
    image: "/images/窗花_33.jpg",
  },
  {
    id: 3,
    title: "大师技法：阴刻与阳刻的结合",
    duration: "35:10",
    level: "高级",
    image: "/images/窗花_42.jpg",
  },
  {
    id: 4,
    title: "现代剪纸创意设计思路",
    duration: "18:30",
    level: "中级",
    image: "/images/窗花_56.jpg",
  },
];

export default function TutorialsPage() {
  return (
    <div className="pt-20">
      <div className="py-16 mb-10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-smiley font-bold text-titlecolor mb-4">教程中心</h1>
          <p className="text-paracolor text-lg max-w-2xl mx-auto">
            从入门到精通，跟随大师的脚步学习剪纸艺术。
          </p>
        </div>
      </div>

      <VideoSection />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-smiley font-bold text-titlecolor mb-10 text-center">热门课程推荐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tutorials.map((tutorial) => (
              <LiquidGlass 
                key={tutorial.id} 
                padding="0"
                cornerRadius={12}
                className="group cursor-pointer hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative h-48">
                  <Image
                    src={tutorial.image}
                    alt={tutorial.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#052945]/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-brcolor text-white flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Play size={20} className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/40 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1 backdrop-blur-md">
                    <Clock size={12} /> {tutorial.duration}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-brcolor glass px-2 py-1 rounded uppercase tracking-wider">{tutorial.level}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                  <h3 className="font-bold text-titlecolor group-hover:text-brcolor transition-colors line-clamp-2 h-12">
                    {tutorial.title}
                  </h3>
                </div>
              </LiquidGlass>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
