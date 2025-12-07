"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X, Clock, TrendingUp, ArrowRight, Filter } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { allWorks } from "@/lib/mockData";

// Mock Data for "Web Services" (Service pages)
const serviceResults = [
  { id: 1, title: "关于我们", desc: "了解窗花集(Dreamers)的品牌故事，关于我们的团队与愿景。", type: "关于", link: "/about" },
  { id: 2, title: "联系我们", desc: "商业合作、在线定制或意见反馈，请随时联系我们。", type: "服务", link: "/contact" },
  { id: 3, title: "名家访谈", desc: "对话非遗传承人，探索剪纸背后的故事。", type: "关于", link: "/about" },
  { id: 4, title: "作品画廊", desc: "欣赏精美的剪纸作品，感受传统艺术的魅力。", type: "页面", link: "/gallery" },
  { id: 5, title: "创作中心", desc: "在线创作您的专属窗花，体验剪纸乐趣。", type: "服务", link: "/editor" },
  { id: 6, title: "社区动态", desc: "加入剪纸爱好者社区，分享您的作品与心得。", type: "页面", link: "/community" },
  { id: 7, title: "教程中心", desc: "从零开始学习剪纸，名师视频手把手教学。", type: "服务", link: "/tutorials" },
  { id: 8, title: "历史溯源", desc: "探索剪纸艺术的历史渊源与文化内涵。", type: "关于", link: "/history" },
  { id: 9, title: "个人中心", desc: "管理您的个人资料、作品和收藏。", type: "页面", link: "/profile" },
];

export function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";
  
  const [query, setQuery] = useState(initialQuery);
  const [history, setHistory] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "works" | "services">("all");
  
  // Initialize history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("search_history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveHistory = (term: string) => {
    if (!term.trim()) return;
    const newHistory = [term, ...history.filter(h => h !== term)].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("search_history");
  };

  // Filter Logic
  const filteredWorks = allWorks.filter(w => 
    w.title.toLowerCase().includes(query.toLowerCase()) || 
    w.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredServices = serviceResults.filter(s => 
    s.title.toLowerCase().includes(query.toLowerCase()) || 
    s.desc.toLowerCase().includes(query.toLowerCase()) ||
    s.type.toLowerCase().includes(query.toLowerCase())
  );

  const hasResults = (filteredWorks.length > 0 || filteredServices.length > 0) && query.trim() !== "";

  // Mock Recommendations
  const recommendations = [
    { id: 101, title: "热门窗花：喜鹊登梅", type: "work", link: "/gallery" },
    { id: 102, title: "个人中心：管理您的资料", type: "service", link: "/profile" },
    { id: 103, title: "大师访谈：李老师的剪纸人生", type: "about", link: "/about" },
    { id: 104, title: "节日专题：春节窗花合集", type: "work", link: "/gallery" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-20 container mx-auto px-4 max-w-5xl animate-fade-in">
        {/* Search Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8 transition-all border border-white/20">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && saveHistory(query)}
              placeholder="搜索窗花、教程、艺术家..."
              className="w-full pl-14 pr-4 h-14 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 shadow-inner text-lg"
              autoFocus
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-paracolor/60" size={24} />
            {query && (
              <button 
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-paracolor/60 hover:text-paracolor"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Search Tabs */}
          {query && (
            <div className="flex gap-4 mt-6 border-b border-gray-100 pb-2">
              {[
                { id: "all", label: "全部" },
                { id: "works", label: "窗花作品" },
                { id: "services", label: "服务与页面" },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-2 px-1 font-medium transition-colors relative ${
                    activeTab === tab.id 
                      ? "text-brcolor" 
                      : "text-paracolor hover:text-titlecolor"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brcolor rounded-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Area */}
        {!query ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in animation-delay-200">
            {/* History */}
            {history.length > 0 && (
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-titlecolor flex items-center gap-2">
                    <Clock size={18} /> 搜索历史
                  </h3>
                  <button 
                    onClick={clearHistory}
                    className="text-xs text-paracolor/60 hover:text-red-500 transition-colors"
                  >
                    清空
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {history.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-paracolor rounded-lg text-sm transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
              <h3 className="font-bold text-titlecolor flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-brcolor" /> 猜你想搜
              </h3>
              <div className="space-y-3">
                {recommendations.map((item) => (
                  <Link 
                    key={item.id} 
                    href={item.link}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/80 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        item.type === 'work' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {item.type === 'work' ? '作品' : '服务'}
                      </span>
                      <span className="text-titlecolor group-hover:text-brcolor transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight size={16} className="text-paracolor/40 group-hover:text-brcolor opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in animation-delay-200">
            {/* No Results */}
            {!hasResults && (
              <div className="text-center py-20 bg-white/80 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg">
                <div className="text-6xl mb-4">🤔</div>
                <h3 className="text-xl font-bold text-titlecolor mb-2">未找到相关内容</h3>
                <p className="text-paracolor">换个关键词试试，或者看看下面的推荐？</p>
                <div className="mt-8 max-w-md mx-auto bg-white/80 rounded-xl p-6 shadow-sm">
                  <h4 className="font-bold text-titlecolor mb-4 text-left">推荐浏览</h4>
                  <div className="space-y-2">
                    {recommendations.slice(0, 3).map(item => (
                       <Link 
                        key={item.id} 
                        href={item.link}
                        className="block text-left p-2 hover:bg-gray-50 rounded-lg text-paracolor hover:text-brcolor transition-colors"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Works Results */}
            {(activeTab === "all" || activeTab === "works") && filteredWorks.length > 0 && (
              <div>
                {activeTab === "all" && (
                  <h3 className="text-lg font-bold text-paracolor mb-4 flex items-center gap-2">
                    <Filter size={18} /> 窗花作品 ({filteredWorks.length})
                  </h3>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {filteredWorks.map((work) => (
                    <Link 
                      key={work.id} 
                      href="/gallery" 
                      className="group bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-white/20"
                    >
                      <div className="aspect-square relative overflow-hidden bg-gray-100">
                        <Image
                          src={work.image}
                          alt={work.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3">
                        <h4 className="font-bold text-titlecolor text-sm truncate group-hover:text-brcolor transition-colors">
                          {work.title}
                        </h4>
                        <p className="text-xs text-paracolor mt-1">{work.category}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Service Results */}
            {(activeTab === "all" || activeTab === "services") && filteredServices.length > 0 && (
              <div>
                {activeTab === "all" && (
                  <h3 className="text-lg font-bold text-paracolor mb-4 mt-8 flex items-center gap-2">
                    <Filter size={18} /> 服务与页面 ({filteredServices.length})
                  </h3>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServices.map((service) => (
                    <Link
                      key={service.id}
                      href={service.link}
                      className="bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm hover:shadow-lg transition-all flex items-start gap-4 group border border-white/20"
                    >
                      <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-brcolor group-hover:text-white transition-colors">
                        {service.type === "服务" ? <TrendingUp size={24} /> : <Clock size={24} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-titlecolor group-hover:text-brcolor transition-colors">
                          {service.title}
                        </h4>
                        <p className="text-sm text-paracolor mt-1 line-clamp-2">
                          {service.desc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
