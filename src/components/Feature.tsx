"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

const features = [
  {
    id: 1,
    title: "海量纹样库",
    desc: "汇集传统剪纸纹样与现代设计元素，提供丰富的素材资源，激发您的创作灵感。",
    image: "/images/窗花_26.jpg",
    link: "/gallery",
  },
  {
    id: 2,
    title: "在线创作工具",
    desc: "简单易用的在线编辑器，支持多种折剪方式，实时预览效果，让剪纸创作更轻松。",
    image: "/images/窗花_39.jpg",
    link: "/editor",
  },
  {
    id: 3,
    title: "名师视频教程",
    desc: "从入门到精通，非遗传承人手把手教您剪纸技艺，传承中华传统文化之美。",
    image: "/images/窗花_42.jpg",
    link: "/tutorials",
  },
  {
    id: 4,
    title: "艺术交流社区",
    desc: "分享您的作品，交流创作心得，结识志同道合的剪纸爱好者，共同进步。",
    image: "/images/窗花_56.jpg",
    link: "/community",
  },
];

export function Feature() {
  return (
    <section className="py-20 bg-sectionbg/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-4">
            <Star className="text-brcolor w-10 h-10" />
          </div>
          <h2 className="text-3xl md:text-4xl font-foxi font-bold text-titlecolor mb-4">
            传承非遗文化，<span className="text-brcolor">创新</span> 艺术体验
          </h2>
          <h3 className="text-xl md:text-2xl font-foxi text-paracolor">
            平台 <span className="text-brcolor">核心功能</span> 一览
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Link
              href={feature.link}
              key={feature.id}
              className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group block animate-fade-in border border-white/20"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/40 to-transparent group-hover:from-[#052945]/20 transition-colors duration-300" />
              </div>
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold font-smiley mb-3 text-titlecolor group-hover:text-brcolor transition-colors">
                  {feature.title}
                </h2>
                <p className="text-paracolor text-sm leading-relaxed mb-4">
                  {feature.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}