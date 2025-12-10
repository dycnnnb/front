"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Edit, MapPin, Link as LinkIcon, Calendar, Grid, Heart, Settings, LogOut } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import LiquidGlass from "@/components/LiquidGlass";

export function ProfileContent() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"works" | "collections">("works");

  useEffect(() => {
    // Simple protection
    const timer = setTimeout(() => {
      if (!user && !localStorage.getItem("dreamers_user")) {
        router.push("/login");
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [user, router]);

  if (!user) {
    return null; // Or a loading spinner
  }

  // Mock data for works
  const works = [
    { id: 1, image: "/images/窗花_18.jpg", title: "喜鹊登梅", likes: 124, date: "2024-01-15" },
    { id: 2, image: "/images/窗花_26.jpg", title: "连年有余", likes: 89, date: "2024-01-20" },
    { id: 3, image: "/images/窗花_33.jpg", title: "五福临门", likes: 256, date: "2024-02-01" },
    { id: 4, image: "/images/窗花_40.webp", title: "龙腾盛世", likes: 432, date: "2024-02-10" },
  ];

  // Mock data for collections
  const collections = [
    { id: 1, image: "/images/窗花_56.jpg", title: "百鸟朝凤", author: "王艺杰", likes: 520 },
    { id: 2, image: "/images/窗花_65.jpg", title: "富贵牡丹", author: "李秀英", likes: 310 },
    { id: 3, image: "/images/窗花_72.jpg", title: "十二生肖", author: "张剪刀", likes: 180 },
  ];

  return (
    <div className="min-h-screen pt-20 animate-fade-in">
      {/* Header / Cover */}
      <div className="h-48 md:h-64 relative overflow-hidden group">
        <Image 
          src="/images/窗花_18.jpg" 
          alt="Cover Background" 
          fill 
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#052945]/60"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <LiquidGlass cornerRadius={12} padding={0} className="rounded-xl overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="relative flex-shrink-0 group">
                <Avatar 
                  src={user.avatar}
                  alt={user.name}
                  size={128}
                  className="border-4 border-white shadow-md bg-gray-100 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Info */}
              <div className="flex-1 w-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-titlecolor font-foxi">{user.name}</h1>
                    <p className="text-paracolor mt-1 text-lg">{user.bio || "这位用户很懒，还没有填写简介"}</p>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => router.push("/profile/edit")}
                      className="px-5 py-2.5 glass-card rounded-lg hover:bg-white/30 text-paracolor font-medium flex items-center gap-2 transition-all"
                    >
                      <Edit size={18} />
                      编辑资料
                    </button>
                    <button 
                      onClick={logout}
                      className="px-5 py-2.5 border border-red-200 bg-red-50/50 text-red-600 rounded-lg hover:bg-red-100 hover:border-red-300 font-medium flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
                    >
                      <LogOut size={18} />
                      退出
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-y-2 gap-x-6 text-sm text-paracolor mb-6">
                  <div className="flex items-center gap-1.5 glass px-3 py-1 rounded-full">
                    <MapPin size={16} className="text-brcolor" />
                    <span>中国 · 北京</span>
                  </div>
                  <div className="flex items-center gap-1.5 glass px-3 py-1 rounded-full">
                    <Calendar size={16} className="text-brcolor" />
                    <span>加入于 2023-12-01</span>
                  </div>
                  <div className="flex items-center gap-1.5 glass px-3 py-1 rounded-full">
                    <LinkIcon size={16} className="text-brcolor" />
                    <a href="#" className="hover:text-brcolor hover:underline transition-colors">dreamers.com/u/{user.id}</a>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-8 border-t border-white/10 pt-6">
                  <div className="text-center">
                    <div className="text-xl font-bold text-titlecolor">12</div>
                    <div className="text-xs text-paracolor uppercase tracking-wide">作品</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-titlecolor">1.2k</div>
                    <div className="text-xs text-paracolor uppercase tracking-wide">粉丝</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-titlecolor">348</div>
                    <div className="text-xs text-paracolor uppercase tracking-wide">关注</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-titlecolor">8.5k</div>
                    <div className="text-xs text-paracolor uppercase tracking-wide">获赞</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-white/10">
            <div className="flex">
              <button
                onClick={() => setActiveTab("works")}
                className={`flex-1 py-4 text-center font-medium text-sm flex items-center justify-center gap-2 transition-colors relative ${
                  activeTab === "works" ? "text-brcolor" : "text-paracolor hover:text-gray-700"
                }`}
              >
                <Grid size={18} />
                我的作品
                {activeTab === "works" && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brcolor"></div>
                )}
              </button>
              <button
                onClick={() => setActiveTab("collections")}
                className={`flex-1 py-4 text-center font-medium text-sm flex items-center justify-center gap-2 transition-colors relative ${
                  activeTab === "collections" ? "text-brcolor" : "text-paracolor hover:text-gray-700"
                }`}
              >
                <Heart size={18} />
                我的收藏
                {activeTab === "collections" && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brcolor"></div>
                )}
              </button>
            </div>
          </div>
        </LiquidGlass>

        {/* Content Grid */}
        <div className="mt-8 mb-20">
          {activeTab === "works" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {works.map((work) => (
                <LiquidGlass key={work.id} cornerRadius={12} padding={0} className="group rounded-xl overflow-hidden hover:shadow-premium transition-all duration-300">
                  <div className="relative aspect-square overflow-hidden bg-gray-100/50">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex gap-2">
                        <button className="glass p-2 rounded-full text-gray-800 hover:text-brcolor transition-colors">
                          <Edit size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-titlecolor truncate">{work.title}</h3>
                    <div className="flex items-center justify-between mt-2 text-sm text-paracolor">
                      <span>{work.date}</span>
                      <div className="flex items-center gap-1 text-brcolor">
                        <Heart size={14} className="fill-current" />
                        <span>{work.likes}</span>
                      </div>
                    </div>
                  </div>
                </LiquidGlass>
              ))}
              {/* Add New Work Card */}
              <LiquidGlass cornerRadius={12} padding={0} className="rounded-xl overflow-hidden min-h-[300px] cursor-pointer group">
                <div className="flex flex-col items-center justify-center p-6 h-full border-2 border-dashed border-white/40 text-paracolor hover:border-brcolor hover:text-brcolor hover:bg-white/40 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4 group-hover:bg-white">
                    <Grid size={32} />
                  </div>
                  <span className="font-medium">发布新作品</span>
                </div>
              </LiquidGlass>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {collections.map((item) => (
                <LiquidGlass key={item.id} cornerRadius={12} padding={0} className="group rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-titlecolor truncate">{item.title}</h3>
                    <p className="text-sm text-paracolor mt-1">作者: {item.author}</p>
                    <div className="flex items-center justify-end mt-2 text-sm text-brcolor">
                      <Heart size={14} className="fill-current" />
                      <span className="ml-1">{item.likes}</span>
                    </div>
                  </div>
                </LiquidGlass>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}