import React, { Suspense } from "react";
import { GalleryContent } from "@/components/GalleryContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "作品画廊 | 窗花集 Dreamers - 赏析剪纸艺术之美",
  description: "浏览精选剪纸作品，涵盖传统纹样、现代创意、人物肖像等多种题材。每一幅作品都是对非遗文化的深情致敬。",
  keywords: "剪纸作品, 窗花画廊, 艺术欣赏, 传统纹样, 剪纸图片",
};

export default function GalleryPage() {
  return (
    <div className="pt-20 min-h-screen">
      <div className="py-16 mb-10 relative overflow-hidden bg-sectionbg/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center relative z-10 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-foxi font-bold text-titlecolor mb-4">作品画廊</h1>
          <p className="text-paracolor text-lg max-w-2xl mx-auto delay-100 animate-fade-in">
            汇聚全国各地优秀的剪纸作品，展现非遗文化的独特魅力。
          </p>
        </div>
      </div>

      <Suspense fallback={
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brcolor mx-auto"></div>
          <p className="mt-4 text-gray-500">加载作品中...</p>
        </div>
      }>
        <GalleryContent />
      </Suspense>
    </div>
  );
}
