"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Clock, TrendingUp, X } from "lucide-react";
import { useRouter } from "next/navigation";

export function SearchSection() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Mock data for suggestions
  const mockSuggestions = [
    "喜鹊登梅", "连年有余", "龙凤呈祥", "十二生肖", "剪纸教程", "名家访谈", "窗花艺术", "非遗文化", "现代剪纸",
    "关于我们", "联系我们", "社区动态", "作品展示", "教程中心"
  ];

  // Map keywords to specific paths
  const keywordPaths: Record<string, string> = {
    "关于我们": "/about",
    "关于": "/about",
    "联系我们": "/contact",
    "联系": "/contact",
    "社区动态": "/community",
    "社区": "/community",
    "作品展示": "/gallery",
    "作品": "/gallery",
    "教程中心": "/tutorials",
    "教程": "/tutorials",
    "剪纸教程": "/tutorials",
    "首页": "/",
    "主页": "/"
  };

  useEffect(() => {
    const saved = localStorage.getItem("search_history");
    if (saved) setHistory(JSON.parse(saved));

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (keyword.trim()) {
      const filtered = mockSuggestions.filter(s => 
        s.includes(keyword) || keyword.includes(s)
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [keyword]);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    
    // Save history
    const newHistory = [term, ...history.filter(h => h !== term)].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));
    
    // Navigate (Simulated)
    if (term.includes("http")) {
      window.location.href = term;
    } else if (keywordPaths[term] || keywordPaths[term.replace(/\s+/g, '')]) {
      // Check for direct match or match without spaces
      const path = keywordPaths[term] || keywordPaths[term.replace(/\s+/g, '')];
      router.push(path);
    } else {
      // Check if it partially matches a key (e.g. "关于" -> matches "关于我们")
      const matchedKey = Object.keys(keywordPaths).find(k => k.includes(term) || term.includes(k));
      if (matchedKey) {
         router.push(keywordPaths[matchedKey]);
      } else {
         router.push(`/gallery?keyword=${encodeURIComponent(term)}`);
      }
    }
    setIsFocused(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("search_history");
  };

  return (
    <section className="relative z-20 -mt-24 pb-20 px-4">
      <div className="container mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-xl border border-white/20 p-8 max-w-6xl mx-auto transform translate-y-0 relative transition-all duration-300 hover:shadow-2xl" ref={searchRef}>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSearch(keyword); }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-20"
          >
            {/* Smart Search Input */}
            <div className="relative md:col-span-4 lg:col-span-1">
              <div className="relative group">
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  placeholder="搜索关键词..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor-light placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 shadow-sm hover:shadow-md hover:bg-white/80"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brcolor transition-colors" size={18} />
              </div>

              {/* Suggestions Dropdown */}
              {isFocused && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-2xl border border-gray-100 overflow-hidden animate-fade-in z-50">
                  {keyword.trim() ? (
                    suggestions.length > 0 ? (
                      <div>
                        <div className="px-4 py-2 text-xs font-bold text-gray-400 bg-gray-50">相关搜索</div>
                        {suggestions.map((s, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => { setKeyword(s); handleSearch(s); }}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-brcolor flex items-center gap-2 transition-colors"
                          >
                            <Search size={14} /> {s}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center text-gray-500 text-sm">未找到相关结果</div>
                    )
                  ) : (
                    <>
                      {history.length > 0 && (
                        <div className="mb-2">
                          <div className="flex items-center justify-between px-4 py-2 bg-gray-50">
                            <span className="text-xs font-bold text-gray-400">历史记录</span>
                            <button type="button" onClick={clearHistory} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1">
                              <X size={12} /> 清空
                            </button>
                          </div>
                          {history.map((h, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => { setKeyword(h); handleSearch(h); }}
                              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-brcolor flex items-center gap-2 transition-colors"
                            >
                              <Clock size={14} className="text-gray-400" /> {h}
                            </button>
                          ))}
                        </div>
                      )}
                      <div>
                        <div className="px-4 py-2 text-xs font-bold text-gray-400 bg-gray-50">热门搜索</div>
                        {["春节窗花", "剪纸教程", "十二生肖", "非遗传承"].map((tag, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => { setKeyword(tag); handleSearch(tag); }}
                            className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-brcolor flex items-center gap-2 transition-colors"
                          >
                            <TrendingUp size={14} className="text-red-400" /> {tag}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Other Selects */}
            <div className="relative">
              <select
                name="category"
                className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:border-brcolor transition-colors appearance-none bg-white text-gray-600"
              >
                <option value="">题材分类</option>
                <option value="people">人物</option>
                <option value="flowers_birds">花鸟</option>
                <option value="text">文字</option>
                <option value="animals">瑞兽</option>
              </select>
            </div>
            <div className="relative">
              <select
                name="style"
                className="w-full px-4 py-3 border border-gray-200 rounded-md focus:outline-none focus:border-brcolor transition-colors appearance-none bg-white text-gray-600"
              >
                <option value="">风格流派</option>
                <option value="north">北方粗犷</option>
                <option value="south">南方细腻</option>
                <option value="modern">现代创新</option>
              </select>
            </div>
            <div className="relative">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-brcolor text-white font-medium rounded-md hover:bg-main-yellow transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Search size={20} />
                搜索作品
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
