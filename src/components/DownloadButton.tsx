"use client";

import React, { useState } from "react";
import { Download, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface DownloadButtonProps {
  className?: string;
  initialText?: string;
}

export function DownloadButton({ className, initialText = "下载资源" }: DownloadButtonProps) {
  const [status, setStatus] = useState<"idle" | "downloading" | "completed">("idle");
  const [progress, setProgress] = useState(0);

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (status !== "idle") return;

    setStatus("downloading");
    setProgress(0);

    // Simulate download progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus("completed");
          
          // Reset after a delay
          setTimeout(() => {
             setStatus("idle");
             setProgress(0);
          }, 2000);
          return 100;
        }
        // Randomize progress increment for more realism
        return Math.min(prev + Math.floor(Math.random() * 10) + 5, 100);
      });
    }, 150);
  };

  return (
    <button
      onClick={handleDownload}
      className={cn(
        "relative w-full py-2 rounded-xl font-medium transition-all duration-500 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-95 overflow-hidden border",
        status === "idle" && "border-brcolor text-brcolor hover:bg-brcolor hover:text-white",
        status === "downloading" && "border-brcolor/30 bg-gray-50 text-brcolor cursor-wait",
        status === "completed" && "border-green-500 bg-green-500 text-white",
        className
      )}
      disabled={status === "downloading"}
    >
      {/* Background Progress Bar */}
      <div 
        className={cn(
          "absolute left-0 top-0 h-full bg-brcolor/20 transition-all duration-200 ease-out",
          status === "downloading" ? "opacity-100" : "opacity-0"
        )}
        style={{ width: `${progress}%` }}
      />

      {/* Content Transformation - Using absolute positioning for smooth crossfade or just conditional rendering */}
      <div className="relative z-10 flex items-center justify-center gap-2 min-w-[100px]">
        {status === "idle" && (
          <div className="flex items-center gap-2 animate-fade-in">
            <Download size={16} /> <span>{initialText}</span>
          </div>
        )}
        
        {status === "downloading" && (
          <div className="flex items-center gap-2 animate-fade-in">
            <Loader2 size={16} className="animate-spin" /> 
            <span className="tabular-nums">{progress}%</span>
          </div>
        )}
        
        {status === "completed" && (
          <div className="flex items-center gap-2 animate-like">
            <Check size={18} strokeWidth={3} /> <span>下载完成</span>
          </div>
        )}
      </div>
    </button>
  );
}
