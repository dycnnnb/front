import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { LiquidGlass } from "@/components/LiquidGlass";

export const metadata: Metadata = {
  title: "页面导航 | 窗花集 Dreamers",
  description: "窗花集平台网站地图，快速浏览所有核心页面与功能。",
};

const allPages = [
  { name: "首页", path: "/", desc: "网站入口，展示核心内容" },
  { name: "关于我们", path: "/about", desc: "了解我们的团队和愿景" },
  { name: "博客", path: "/blog", desc: "最新的社区动态和文章" },
  { name: "联系我们", path: "/contact", desc: "与我们取得联系" },
  { name: "作品画廊", path: "/gallery", desc: "欣赏优秀的剪纸作品" },
  { name: "创作中心", path: "/editor", desc: "在线创作剪纸工具" },
  { name: "教程中心", path: "/tutorials", desc: "从零开始学习剪纸，名师视频手把手教学" },
  { name: "社区动态", path: "/community", desc: "参与社区讨论" },
];

export default function PagesPage() {
  return (
    <div className="pt-20">
      <div className="py-16 mb-10 bg-sectionbg/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-foxi font-bold text-titlecolor mb-4">页面导航</h1>
          <p className="text-paracolor text-lg max-w-2xl mx-auto">
            快速找到您需要的内容。
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPages.map((page, index) => (
              <Link key={index} href={page.path} className="block group">
                <LiquidGlass className="p-8 rounded-xl h-full hover:-translate-y-1 transition-all duration-300" cornerRadius={12}>
                  <h3 className="text-2xl font-bold font-foxi text-titlecolor mb-2 group-hover:text-brcolor transition-colors">
                    {page.name}
                  </h3>
                  <p className="text-paracolor mb-6">{page.desc}</p>
                  <span className="inline-flex items-center text-brcolor font-medium gap-2 group-hover:translate-x-2 transition-transform">
                    前往页面 <ArrowRight size={16} />
                  </span>
                </LiquidGlass>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}