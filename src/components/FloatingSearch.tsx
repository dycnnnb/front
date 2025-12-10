"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Clock, TrendingUp, X, ArrowRight, Home, AlertCircle, Layout, Image as ImageIcon, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";
import LiquidGlass from "@/components/LiquidGlass";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface FloatingSearchProps {
  onClose: () => void;
  className?: string;
}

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

type SearchType = 'service' | 'gallery' | 'community';

interface SearchResult {
  id: string;
  title: string;
  type: SearchType;
  url: string;
  description?: string;
}

// Mock Data Source
const DATA_SOURCE: SearchResult[] = [
  // Services / Pages
  { id: 'p1', title: '首页', type: 'service', url: '/', description: '网站主页' },
  { id: 'p2', title: '作品浏览', type: 'service', url: '/gallery', description: '探索精美剪纸作品' },
  { id: 'p3', title: '社区', type: 'service', url: '/community', description: '加入讨论，分享创作' },
  { id: 'p4', title: '关于我们', type: 'service', url: '/about', description: '了解我们的故事' },
  { id: 'p5', title: '教程中心 (窗花教学)', type: 'service', url: '/tutorials', description: '学习剪纸技巧与窗花叫声' },
  { id: 'p6', title: '联系我们', type: 'service', url: '/contact', description: '获取帮助与支持' },
  { id: 'p7', title: '创作工具', type: 'service', url: '/editor', description: '在线剪纸创作' },
  { id: 'p8', title: '剪纸历史', type: 'service', url: '/history', description: '探索剪纸艺术的千年传承' },
  { id: 'p9', title: '博客与动态', type: 'service', url: '/blog', description: '最新行业资讯与活动' },
  { id: 'p10', title: '网站地图', type: 'service', url: '/pages', description: '所有页面导航' },
  { id: 'p11', title: '登录', type: 'service', url: '/login', description: '用户登录' },
  { id: 'p12', title: '注册', type: 'service', url: '/register', description: '创建新账户' },
  { id: 'p13', title: '个人中心', type: 'service', url: '/profile', description: '查看和管理您的作品与资料' },
  { id: 'p14', title: '编辑资料', type: 'service', url: '/profile/edit', description: '修改个人信息和设置' },

  // Gallery Items (Mock)
  { id: 'g1', title: '喜鹊登梅', type: 'gallery', url: '/gallery', description: '传统吉祥图案' },
  { id: 'g2', title: '连年有余', type: 'gallery', url: '/gallery', description: '鱼戏莲叶间' },
  { id: 'g3', title: '龙凤呈祥', type: 'gallery', url: '/gallery', description: '婚庆喜庆题材' },
  { id: 'g4', title: '十二生肖-鼠', type: 'gallery', url: '/gallery', description: '生肖系列作品' },
  { id: 'g5', title: '百鸟朝凤', type: 'gallery', url: '/gallery', description: '大型剪纸艺术作品' },
  { id: 'g6', title: '福字剪纸', type: 'gallery', url: '/gallery', description: '春节必备装饰' },
  { id: 'g7', title: '窗花-春', type: 'gallery', url: '/gallery', description: '四季系列' },
  { id: 'g8', title: '现代几何剪纸', type: 'gallery', url: '/gallery', description: '创新风格探索' },

  // Community Posts (Mock)
  { id: 'c1', title: '分享我的最新创作', type: 'community', url: '/community', description: '大家来看看我的新作品...' },
  { id: 'c2', title: '剪纸入门技巧讨论', type: 'community', url: '/community', description: '新手求教，如何选择纸张？' },
  { id: 'c3', title: '哪里可以买到好用的剪刀？', type: 'community', url: '/community', description: '求推荐专业剪纸工具' },
  { id: 'c4', title: '非遗传承人访谈观后感', type: 'community', url: '/community', description: '深受启发，传统文化博大精深' },
  { id: 'c5', title: '晒晒我家的春节窗花', type: 'community', url: '/community', description: '年味十足，红红火火' },
];

export function FloatingSearch({ onClose, className }: FloatingSearchProps) {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [showNoResult, setShowNoResult] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("search_history");
    if (saved) setHistory(JSON.parse(saved));
    
    // Auto focus
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (keyword.trim()) {
        const lowerKeyword = keyword.toLowerCase();
        const filtered = DATA_SOURCE.filter(item => 
          item.title.toLowerCase().includes(lowerKeyword) || 
          (item.description && item.description.toLowerCase().includes(lowerKeyword))
        );
        setResults(filtered);
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;

    // Save history
    const newHistory = [term, ...history.filter(h => h !== term)].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));

    // If exact match or click, use the first result or just search
    // For specific clicks on result items, we use handleResultClick
    // Here we just find the best match or show results
    
    if (results.length > 0) {
      // If there are results, don't auto navigate, let user choose.
      // But if user pressed enter, maybe navigate to first?
      // For now, let's just keep the list open.
    } else {
       setShowNoResult(true);
       setTimeout(() => setShowNoResult(false), 2000);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    // Save to history
    const newHistory = [result.title, ...history.filter(h => h !== result.title)].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));

    router.push(result.url);
    onClose();
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("search_history");
  };

  const goHome = () => {
    router.push("/");
    onClose();
  };

  const getTypeIcon = (type: SearchType) => {
    switch (type) {
      case 'service': return <Layout size={14} />;
      case 'gallery': return <ImageIcon size={14} />;
      case 'community': return <MessageSquare size={14} />;
    }
  };

  const getTypeLabel = (type: SearchType) => {
    switch (type) {
      case 'service': return '服务';
      case 'gallery': return '作品';
      case 'community': return '社区';
    }
  };

  const getTypeColor = (type: SearchType) => {
    switch (type) {
      case 'service': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'gallery': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'community': return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <div className={cn("absolute top-full right-0 w-[450px] z-50 animate-fade-in", className)}>
      <LiquidGlass
        displacementScale={50}
        blurAmount={0.4}
        saturation={160}
        cornerRadius={24}
        padding="0"
        className="shadow-2xl border border-white/40 relative overflow-hidden"
      >
        {/* Scrolling Background Layer */}
        <div className="absolute inset-0 -z-10 flex items-center opacity-30">
           <div className="flex animate-infinite-scroll h-full w-[200%]">
              {[...scrollingImages, ...scrollingImages, ...scrollingImages].map((src, i) => (
                <div key={i} className="relative h-full aspect-[4/3] flex-shrink-0">
                   <Image 
                     src={src} 
                     alt={`Search Background ${i}`} 
                     fill 
                     className="object-cover opacity-80" 
                   />
                </div>
              ))}
           </div>
        </div>

        <div className="bg-white/70 backdrop-blur-xl p-6 relative z-10">
          {/* Home Shortcut */}
          <button
            onClick={goHome}
            className="w-full mb-4 px-4 py-3 bg-gradient-to-r from-brcolor/10 to-brcolor/5 hover:from-brcolor/20 hover:to-brcolor/10 border border-brcolor/20 rounded-xl flex items-center justify-center gap-2 text-brcolor font-bold transition-all duration-300 group"
          >
            <Home size={18} className="group-hover:scale-110 transition-transform" />
            <span>返回首页</span>
          </button>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSearch(keyword); }}
            className="relative"
          >
            <div className="relative group">
              <input
                ref={inputRef}
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="搜索服务、作品、社区内容..."
                className="w-full px-4 py-4 rounded-xl bg-white/50 border border-white/30 focus:bg-white/80 focus:border-brcolor/50 focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 text-titlecolor placeholder-gray-500 font-medium shadow-inner"
              />
              {keyword && (
                <button 
                  type="button" 
                  onClick={() => setKeyword("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            
            {/* No Result Toast */}
            {showNoResult && (
              <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-500/80 backdrop-blur-md text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 animate-fade-in shadow-lg z-20">
                <AlertCircle size={16} />
                <span>暂无搜索结果</span>
              </div>
            )}
          </form>

          <div className="mt-6 space-y-6 max-h-[400px] overflow-y-auto custom-scrollbar pr-1">
            {keyword.trim() ? (
              results.length > 0 ? (
                <div>
                  <div className="px-2 pb-2 text-xs font-bold text-gray-500 uppercase tracking-wider flex justify-between items-center">
                    <span>搜索结果</span>
                    <span className="text-[10px] font-normal bg-gray-200 px-2 py-0.5 rounded-full">{results.length} 条</span>
                  </div>
                  <div className="space-y-2">
                    {results.map((result) => (
                      <button
                        key={result.id}
                        onClick={() => handleResultClick(result)}
                        className="w-full text-left px-4 py-3 rounded-lg hover:bg-white/60 hover:shadow-sm border border-transparent hover:border-white/40 flex items-center justify-between group transition-all duration-200"
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          {/* Type Badge */}
                          <div className={cn("flex-shrink-0 flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold border", getTypeColor(result.type))}>
                            {getTypeIcon(result.type)}
                            <span>{getTypeLabel(result.type)}</span>
                          </div>
                          
                          <div className="flex flex-col min-w-0">
                            <span className="font-medium text-gray-800 group-hover:text-brcolor truncate">{result.title}</span>
                            {result.description && (
                              <span className="text-xs text-gray-500 truncate">{result.description}</span>
                            )}
                          </div>
                        </div>
                        <ArrowRight size={16} className="flex-shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brcolor/50" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center text-gray-500">
                  <p>未找到相关结果</p>
                </div>
              )
            ) : (
              <>
                {history.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between px-2 pb-2">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">历史记录</span>
                      <button onClick={clearHistory} className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                        清空
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {history.map((h, i) => (
                        <button
                          key={i}
                          onClick={() => { setKeyword(h); }}
                          className="px-3 py-1.5 rounded-lg bg-white/40 hover:bg-white/70 border border-white/20 text-sm text-gray-700 hover:text-brcolor transition-all duration-200 flex items-center gap-2"
                        >
                          <Clock size={12} className="text-gray-400" />
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="px-2 pb-2 text-xs font-bold text-gray-500 uppercase tracking-wider">热门推荐</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { text: "剪纸教程", type: "service" },
                      { text: "喜鹊登梅", type: "gallery" },
                      { text: "新手入门", type: "community" },
                      { text: "非遗文化", type: "service" }
                    ].map((item, i) => (
                      <button
                        key={i}
                        onClick={() => { setKeyword(item.text); }}
                        className="text-left px-4 py-3 rounded-lg bg-gradient-to-br from-white/30 to-white/10 hover:from-white/60 hover:to-white/40 border border-white/20 flex items-center gap-3 group transition-all duration-300"
                      >
                        <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                          <TrendingUp size={14} />
                        </div>
                        <span className="text-sm font-medium text-gray-700 group-hover:text-brcolor">{item.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </LiquidGlass>
    </div>
  );
}
