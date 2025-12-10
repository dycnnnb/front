"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Scissors, PenTool, Users, BookOpen, ArrowRight } from "lucide-react";

export function About() {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 animate-fade-in">
              <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-smiley text-titlecolor mb-4">
                剪纸，指尖上的 <span className="text-brcolor">中华艺术</span>
              </h2>
              <h3 className="text-xl md:text-2xl font-foxi text-paracolor mb-6">
                千年传承 <span className="text-brcolor">一剪一世界</span>{" "}
                <span className="text-brcolor">一纸一乾坤</span>
              </h3>
              <p className="text-paracolor leading-relaxed mb-8">
                剪纸，又称刻纸，是中国最古老的民间艺术之一。其在视觉上给人以透空的感觉和艺术享受。Dreamers 致力于将这一传统艺术与现代科技结合，让更多人感受剪纸的魅力。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <Link href="/community" className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <Scissors className="text-brcolor w-8 h-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-medium text-titlecolor group-hover:text-brcolor transition-colors">名家大师入驻</h3>
              </Link>
              <Link href="/community" className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <PenTool className="text-brcolor w-8 h-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-medium text-titlecolor group-hover:text-brcolor transition-colors">轻松上手创作</h3>
              </Link>
              <Link href="/community" className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <Users className="text-brcolor w-8 h-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-medium text-titlecolor group-hover:text-brcolor transition-colors">活跃社区交流</h3>
              </Link>
              <Link href="/community" className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <BookOpen className="text-brcolor w-8 h-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-medium text-titlecolor group-hover:text-brcolor transition-colors">全方位教程</h3>
              </Link>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-brcolor text-white rounded-full font-medium hover:bg-main-yellow transition-colors"
              >
                了解更多 <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="lg:w-1/2 animate-fade-in delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
              <Image
                src="/images/窗花_5.jpg"
                alt="About Dreamers"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 border-4 border-brcolor/20 rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}