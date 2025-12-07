import React from "react";
import Link from "next/link";
import { Scissors, PenTool, Users, BookOpen } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于我们 | 窗花集 Dreamers - 传承非遗剪纸艺术",
  description: "了解窗花集(Dreamers)的使命与愿景。我们致力于通过现代科技传承中国传统剪纸艺术，汇集名家大师，提供在线创作工具与交流社区。",
  keywords: "关于窗花集, 剪纸艺术传承, 非遗文化, 在线剪纸, 剪纸社区",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen pt-20">
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-xl p-8 md:p-12 shadow-xl animate-fade-in border border-white/20">
          <h1 className="text-4xl md:text-5xl font-foxi font-bold text-titlecolor mb-8 text-center">
            关于窗花集
          </h1>
          
          <div className="space-y-6 text-lg text-paracolor leading-relaxed font-barlow">
            <p className="delay-100 animate-fade-in">
              <span className="font-bold text-brcolor text-xl">窗花集 (Dreamers)</span> 是一个致力于传承和发扬中国传统剪纸艺术的数字化平台。我们相信，非遗文化不应只是博物馆里的陈列品，而应是鲜活的、流动的、与现代生活息息相关的艺术形式。
            </p>
            
            <p className="delay-200 animate-fade-in">
              我们的使命是通过现代科技手段，让古老的剪纸艺术焕发新生。在这里，您可以欣赏到来自全国各地大师的精美作品，学习剪纸技艺，甚至使用我们的在线创作工具，亲自体验剪纸的乐趣。
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12 delay-300 animate-fade-in">
              <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-shadow hover:bg-white/80">
                <div className="text-4xl font-bold text-titlecolor mb-2">2000+</div>
                <div className="text-paracolor">珍藏作品</div>
              </div>
              <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-shadow hover:bg-white/80">
                <div className="text-4xl font-bold text-titlecolor mb-2">50+</div>
                <div className="text-paracolor">入驻名家</div>
              </div>
              <div className="text-center p-6 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 hover:shadow-md transition-shadow hover:bg-white/80">
                <div className="text-4xl font-bold text-titlecolor mb-2">10W+</div>
                <div className="text-paracolor">社区用户</div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-titlecolor mb-4 delay-500 animate-fade-in">我们的愿景</h2>
            <p className="delay-500 animate-fade-in">
              我们希望建立一个连接传统与现代、东方与西方的桥梁。通过窗花集，让更多年轻人了解并爱上这门指尖上的艺术，让中国剪纸艺术在世界舞台上绽放光彩。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
