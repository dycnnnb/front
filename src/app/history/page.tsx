import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import LiquidGlass from "@/components/LiquidGlass";

export const metadata: Metadata = {
  title: "剪纸历史 | 窗花集 Dreamers - 穿越千年的艺术",
  description: "探索中国剪纸艺术的历史渊源与发展演变。通过沉浸式WebGL体验，感受从汉代至今的剪纸文化魅力。",
  keywords: "剪纸历史, 非遗文化, 窗花起源, 剪纸艺术发展, 传统文化",
};

const scrollingImages = [
  '/images/窗花_18.jpg',
  '/images/窗花_28.png',
  '/images/窗花_32.jpeg',
  '/images/窗花_33.jpg',
  '/images/窗花_36.jpg',
  '/images/窗花_38.jpeg',
  '/images/窗花_41.jpg',
  '/images/窗花_5.jpg',
  '/images/窗花_7.jpeg'
];

export default function HistoryPage() {
  return (
    <div className="w-full min-h-screen pt-20 relative overflow-hidden">
      {/* Dynamic Scrolling Background */}
      <div className="absolute inset-0 -z-10 flex items-center bg-black/5">
         <div className="flex animate-infinite-scroll h-full w-[200%]">
            {/* Quadruple the images for seamless loop on large screens */}
            {[...scrollingImages, ...scrollingImages, ...scrollingImages, ...scrollingImages].map((src, i) => (
              <div key={i} className="relative h-full aspect-[3/4] flex-shrink-0 border-r border-white/5">
                 <Image 
                   src={src} 
                   alt={`History Background ${i}`} 
                   fill 
                   className="object-cover opacity-60 hover:opacity-100 transition-opacity duration-700" 
                 />
              </div>
            ))}
         </div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        <LiquidGlass 
          displacementScale={100} 
          blurAmount={0.3} 
          saturation={150}
          cornerRadius={32}
          padding="48px"
          className="max-w-5xl mx-auto"
        >
          {/* Content with Black Mask */}
          <div className="bg-black/50 rounded-2xl p-10 backdrop-blur-md shadow-2xl">
             <h1 className="text-5xl font-bold mb-8 font-foxi text-white text-shadow-hero tracking-wide">
               剪纸历史：千年的艺术传承
             </h1>
             <div className="space-y-6">
               <p className="text-xl leading-relaxed font-smiley text-gray-100">
                 剪纸，又叫刻纸，是一种镂空艺术。是中国汉族最古老的民间艺术之一。
                 其在视觉上给人以透空的感觉和艺术享受。
                 剪纸的载体可以是纸张、金银箔、树皮、树叶、布、皮革。
               </p>
               <p className="text-xl leading-relaxed font-smiley text-gray-100">
                  2006年5月20日，剪纸艺术遗产经国务院批准列入第一批国家级非物质文化遗产名录。
                  2009年9月28日至10月2日举行的联合国教科文组织保护非物质文化遗产政府间委员会第四次会议上，
                  中国申报的中国剪纸项目入选“人类非物质文化遗产代表作名录”。
               </p>
             </div>
          </div>
          
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { title: "汉代起源", desc: "纸的发明促进了剪纸的诞生，早期的剪纸多用于祭祀和装饰。" },
               { title: "唐宋繁荣", desc: "唐代剪纸处于大发展时期，宋代出现了专门的剪纸行业，技艺日趋成熟。" },
               { title: "明清鼎盛", desc: "明清时期剪纸进入鼎盛期，走向千家万户，成为民俗活动的重要组成部分。" }
             ].map((item, i) => (
               <LiquidGlass key={i} cornerRadius={20} padding="24px" className="bg-white/10 hover:bg-white/20">
                  <h3 className="text-2xl font-bold text-white mb-3 font-foxi">{item.title}</h3>
                  <p className="text-gray-200 text-base font-smiley">{item.desc}</p>
               </LiquidGlass>
             ))}
          </div>
        </LiquidGlass>
        
        {/* WebGL Experience */}
        <div className="mt-16 h-[600px] w-full rounded-3xl overflow-hidden glass-card relative group">
           <div className="absolute top-4 left-4 z-20">
             <span className="px-4 py-2 glass rounded-full text-white font-bold text-sm">
               WebGL 沉浸体验
             </span>
           </div>
           <iframe 
            src="/history-webgl/index.html" 
            className="w-full h-full border-0"
            title="窗花历史 WebGL 展示"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
