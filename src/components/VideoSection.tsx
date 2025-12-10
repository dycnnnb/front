"use client";

import React from "react";
import Image from "next/image";

export function VideoSection() {
  return (
    <section className="py-32 relative overflow-hidden z-10">
      <div className="container mx-auto px-4 text-center relative z-10">
        <h3 className="text-3xl md:text-5xl font-foxi font-bold text-titlecolor mb-6 drop-shadow-md animate-fade-in">
          探索 <span className="text-brcolor">剪纸艺术</span> 的无限可能
        </h3>
        <p className="text-paracolor text-lg md:text-xl max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
          观看名师教学视频，学习传统技艺，激发创作灵感。无论您身在何处，都能感受到非遗文化的独特魅力。
        </p>
      </div>
    </section>
  );
}