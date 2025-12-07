import React from "react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "剪纸历史 | 窗花集 Dreamers - 穿越千年的艺术",
  description: "探索中国剪纸艺术的历史渊源与发展演变。通过沉浸式WebGL体验，感受从汉代至今的剪纸文化魅力。",
  keywords: "剪纸历史, 非遗文化, 窗花起源, 剪纸艺术发展, 传统文化",
};

export default function HistoryPage() {
  return (
    <div className="w-full h-screen pt-20 relative">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/窗花_28.png"
          alt="History Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-[#052945]/90"></div>
      </div>
      <iframe 
        src="/history-webgl/index.html" 
        className="w-full h-full border-0 relative z-10"
        title="窗花历史 WebGL 展示"
        allowFullScreen
      />
    </div>
  );
}
