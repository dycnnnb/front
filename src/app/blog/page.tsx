import React from "react";
import { BlogSection } from "@/components/BlogSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "博客与动态 | 窗花集 Dreamers - 剪纸艺术资讯",
  description: "关注窗花集博客，获取最新的剪纸艺术动态、行业资讯、大师访谈及社区活动预告。",
  keywords: "剪纸博客, 艺术资讯, 剪纸新闻, 非遗动态, 窗花集文章",
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      <div className="py-16 mb-10 bg-sectionbg/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-smiley font-bold text-titlecolor mb-4">博客与动态</h1>
          <p className="text-paracolor text-lg max-w-2xl mx-auto">
            分享剪纸艺术的心得体会，了解最新的行业资讯。
          </p>
        </div>
      </div>
      
      <BlogSection />
      
      {/* Load More Button Placeholder */}
      <div className="container mx-auto px-4 pb-20 text-center">
        <button className="px-8 py-3 bg-white/50 backdrop-blur-sm border-2 border-brcolor text-brcolor font-medium rounded-full hover:bg-brcolor hover:text-white transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1">
          加载更多文章
        </button>
      </div>
    </div>
  );
}