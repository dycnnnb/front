"use client";

import React, { useState, useRef } from "react";
import { LiquidGlass } from "@/components/LiquidGlass";
import { Scissors, Save, Share2, Download, Undo, Redo, Palette, Layers, Grid, ZoomIn, ZoomOut, Upload } from "lucide-react";

export function EditorContent() {
  const [canvasContent, setCanvasContent] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Allow SVG and common image types
    if (file.type.startsWith("image/") || file.name.endsWith(".svg")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCanvasContent(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      alert("请上传图片文件 (SVG, PNG, JPG)");
    }
  };

  return (
    <div className="pt-20 h-screen flex flex-col overflow-hidden">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileSelect} 
        className="hidden" 
        accept="image/*,.svg"
      />

      {/* Toolbar */}
      <LiquidGlass cornerRadius={0} padding={0} className="border-b border-white/20 z-20">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-foxi font-bold text-titlecolor">在线剪纸创作室</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="px-3 py-1 glass rounded-full">未命名作品</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex glass rounded-lg p-1">
              <button className="p-2 hover:bg-white/50 rounded-md transition-all shadow-sm hover:shadow text-gray-600" title="撤销">
                <Undo size={18} />
              </button>
              <button className="p-2 hover:bg-white/50 rounded-md transition-all shadow-sm hover:shadow text-gray-600" title="重做">
                <Redo size={18} />
              </button>
            </div>
            
            <div className="h-6 w-px bg-gray-300/50 mx-2"></div>
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 glass text-gray-700 rounded-lg hover:bg-white/60 transition-colors font-medium flex items-center gap-2 shadow-sm hover:shadow-md"
            >
              <Upload size={18} /> 上传
            </button>

            <button className="px-4 py-2 glass text-gray-700 rounded-lg hover:bg-white/60 transition-colors font-medium flex items-center gap-2 shadow-sm hover:shadow-md">
              <Save size={18} /> 保存
            </button>
            <button className="px-4 py-2 bg-brcolor text-white rounded-lg hover:bg-main-yellow transition-colors font-medium flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200">
              <Download size={18} /> 导出
            </button>
          </div>
        </div>
      </LiquidGlass>

      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Sidebar - Tools */}
        <LiquidGlass cornerRadius={0} padding={0} className="w-20 md:w-24 border-r border-white/20 z-20">
          <div className="flex flex-col items-center py-6 gap-4 h-full">
            <button className="flex flex-col items-center justify-center w-14 h-14 rounded-xl bg-orange-50 border border-brcolor text-brcolor shadow-sm transition-transform hover:scale-105">
              <Scissors size={24} className="mb-1" />
              <span className="text-[10px] font-bold">剪刀</span>
            </button>
            <button className="flex flex-col items-center justify-center w-14 h-14 rounded-xl hover:bg-white/40 border border-transparent hover:border-white/40 text-gray-600 transition-all">
              <Palette size={24} className="mb-1" />
              <span className="text-[10px]">颜色</span>
            </button>
            <button className="flex flex-col items-center justify-center w-14 h-14 rounded-xl hover:bg-white/40 border border-transparent hover:border-white/40 text-gray-600 transition-all">
              <Layers size={24} className="mb-1" />
              <span className="text-[10px]">图层</span>
            </button>
            <button className="flex flex-col items-center justify-center w-14 h-14 rounded-xl hover:bg-white/40 border border-transparent hover:border-white/40 text-gray-600 transition-all">
              <Grid size={24} className="mb-1" />
              <span className="text-[10px]">网格</span>
            </button>
          </div>
        </LiquidGlass>

        {/* Sidebar - Assets */}
        <LiquidGlass cornerRadius={0} padding={0} className="w-64 border-r border-white/20 z-10 hidden md:flex">
          <div className="flex flex-col h-full">
            <div className="p-4 border-b border-white/20">
              <h3 className="font-bold text-gray-700">纹样素材</h3>
            </div>
            <div className="p-4 flex-1 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="aspect-square glass rounded-xl cursor-pointer transition-all shadow-sm hover:shadow-md flex items-center justify-center group">
                    <Scissors size={20} className="text-gray-400 group-hover:text-brcolor/50 transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </LiquidGlass>

        {/* Canvas Area */}
        <div className="flex-1 bg-transparent flex items-center justify-center p-8 relative overflow-hidden">
          {/* Canvas Controls */}
          <LiquidGlass cornerRadius={8} padding={0} className="absolute bottom-6 right-6 border border-white/20">
            <div className="flex gap-2 p-2">
              <button className="p-2 hover:bg-white/40 rounded-md transition-colors"><ZoomOut size={20} /></button>
              <span className="flex items-center px-2 text-sm font-mono text-gray-600">100%</span>
              <button className="p-2 hover:bg-white/40 rounded-md transition-colors"><ZoomIn size={20} /></button>
            </div>
          </LiquidGlass>

          <div  
            className="bg-white w-[600px] h-[600px] shadow-2xl rounded-sm relative overflow-hidden flex items-center justify-center animate-fade-in"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {canvasContent ? (
              <img src={canvasContent} alt="Uploaded content" className="max-w-full max-h-full object-contain pointer-events-none" />
            ) : (
              <div className="text-center text-gray-400 pointer-events-none select-none">
                <Scissors size={48} className="mx-auto mb-4 opacity-20" />
                <p>点击左侧工具开始创作</p>
                <p className="text-sm mt-2 opacity-60">或者拖拽纹样到画布</p>
              </div>
            )}
            
            {/* Fold Lines Simulation */}
            <div className="absolute inset-0 border-r border-dashed border-gray-300 pointer-events-none w-1/2 opacity-50"></div>
            <div className="absolute inset-0 border-b border-dashed border-gray-300 pointer-events-none h-1/2 opacity-50"></div>
            <div className="absolute inset-0 border border-brcolor/20 pointer-events-none m-4 rounded-sm"></div>
          </div>
        </div>

        {/* Properties Panel */}
        <LiquidGlass cornerRadius={0} padding={0} className="w-72 border-l border-white/20 hidden lg:block z-10">
          <div className="p-5">
            <h3 className="font-bold text-gray-700 mb-6">属性设置</h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-sm font-medium text-gray-500 block">纸张颜色</span>
                <div className="flex flex-wrap gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-600 cursor-pointer ring-2 ring-offset-2 ring-red-600 shadow-sm transition-transform hover:scale-110"></div>
                  <div className="w-8 h-8 rounded-full bg-brcolor cursor-pointer hover:ring-2 ring-offset-2 ring-brcolor shadow-sm transition-transform hover:scale-110"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-600 cursor-pointer hover:ring-2 ring-offset-2 ring-blue-600 shadow-sm transition-transform hover:scale-110"></div>
                  <div className="w-8 h-8 rounded-full bg-black cursor-pointer hover:ring-2 ring-offset-2 ring-black shadow-sm transition-transform hover:scale-110"></div>
                </div>
              </div>
              <div className="space-y-3">
                <span className="text-sm font-medium text-gray-500 block">折叠方式</span>
                <div className="grid grid-cols-3 gap-2">
                  <button className="px-2 py-2 text-xs bg-brcolor text-white rounded-md shadow-md">四折</button>
                  <button className="px-2 py-2 text-xs glass hover:border-brcolor rounded-md transition-colors">五折</button>
                  <button className="px-2 py-2 text-xs glass hover:border-brcolor rounded-md transition-colors">六折</button>
                </div>
              </div>
              <div className="p-4 bg-blue-50/30 rounded-xl border border-blue-100/50 text-sm text-blue-800 leading-relaxed backdrop-blur-sm">
                <p>提示：使用 <span className="font-bold">对称模式</span> 可以快速创作出精美的窗花纹样。</p>
              </div>
            </div>
          </div>
        </LiquidGlass>
      </div>
    </div>
  );
}
