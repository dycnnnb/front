"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Search, Heart, Download, User, X } from "lucide-react";
import { allWorks } from "@/lib/mockData";

export function GalleryContent() {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  useEffect(() => {
    const initialKeyword = searchParams.get("keyword");
    if (initialKeyword) {
      setSearchTerm(initialKeyword);
    }
  }, [searchParams]);
  
  const filteredWorks = allWorks.filter(work => 
    work.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    work.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
    work.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 pb-20">
      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <div 
            className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={selectedImage} 
              alt="Full view" 
              width={1920} 
              height={1080} 
              className="object-contain max-h-full w-auto shadow-2xl rounded-sm"
            />
          </div>
        </div>
      )}

      {/* Local Search Input */}
      <div className="mb-8 flex justify-center animate-fade-in">
        <div className="relative w-full max-w-xl">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="在此输入关键词快速筛选..."
            className="w-full px-6 py-3 pl-12 bg-white/80 backdrop-blur-sm border border-white/20 rounded-full shadow-lg focus:outline-none focus:border-brcolor focus:ring-1 focus:ring-brcolor transition-all duration-300 text-gray-700 placeholder-gray-400"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      {searchTerm && (
        <div className="mb-8 animate-fade-in text-center">
          <p className="text-paracolor">
            找到 {filteredWorks.length} 个关于 "{searchTerm}" 的作品
          </p>
        </div>
      )}

      {filteredWorks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work) => (
            <div key={work.id} className="bg-white/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-all duration-300 animate-fade-in border border-white/20 hover:-translate-y-1">
              <div 
                className="relative overflow-hidden h-64 cursor-pointer"
                onClick={() => setSelectedImage(work.image)}
              >
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/60 to-transparent group-hover:from-[#052945]/40 transition-colors duration-300" />
                <div className="absolute top-4 right-4 bg-brcolor text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {work.category}
                </div>
                
                {/* Overlay with View Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                   <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-300">
                     <Search size={24} />
                   </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4 border-b border-gray-100/50 pb-4">
                  <span className="flex items-center gap-1"><User size={14} /> {work.author}</span>
                  <span className="flex items-center gap-1"><Heart size={14} /> {work.likes}</span>
                </div>
                
                <h3 className="text-xl font-bold font-foxi mb-2 text-titlecolor group-hover:text-brcolor transition-colors">
                  {work.title}
                </h3>
                <p className="text-paracolor text-sm mb-6 line-clamp-2">
                  {work.desc}
                </p>
                
                <button className="w-full py-2 border border-brcolor text-brcolor rounded-xl font-medium hover:bg-brcolor hover:text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-95">
                  <Download size={16} /> 下载资源
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-xl animate-fade-in border border-white/20">
          <div className="inline-block p-6 bg-white/80 rounded-full shadow-sm mb-4">
            <Search size={48} className="text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-700 mb-2">未找到相关作品</h3>
          <p className="text-gray-500">
            试试其他关键词，如"剪纸"、"生肖"、"花鸟"
          </p>
          <button 
            onClick={() => window.location.href = '/gallery'}
            className="mt-6 px-6 py-2 bg-brcolor text-white rounded-full hover:bg-opacity-90 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-1 duration-200"
          >
            查看所有作品
          </button>
        </div>
      )}
    </div>
  );
}
