"use client";

import React from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";

export function Cta() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-foxi font-bold text-brcolor mb-4 animate-fade-in">
          加入我们的 <span className="text-main-yellow">剪纸艺术</span> 大家庭
        </h2>
        <h3 className="text-5xl md:text-7xl font-foxi text-titlecolor mb-6 animate-fade-in animation-delay-200">
          开启您的 <span className="text-brcolor">非遗传承</span> 之旅
        </h3>
        <p className="max-w-3xl mx-auto text-paracolor text-lg mb-10 leading-relaxed animate-fade-in animation-delay-400">
          无论您是初学者还是资深爱好者，在这里都能找到属于您的创作空间。让我们一起用剪刀赋予纸张生命，感受传统文化的独特魅力。
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-600">
          <Link href="/community" className="px-8 py-3 rounded-full border-2 border-brcolor text-brcolor font-medium hover:bg-brcolor hover:text-white transition-all duration-300">
            加入社区
          </Link>
          <Link href="/editor" className="px-8 py-3 rounded-full bg-brcolor text-white font-medium hover:bg-main-yellow transition-all duration-300 shadow-lg">
            开始创作
          </Link>
        </div>
      </div>

      <div className="absolute top-10 right-0 md:right-20 opacity-10 animate-pulse">
        <BadgeCheck className="text-brcolor w-40 h-40" />
      </div>
    </section>
  );
}