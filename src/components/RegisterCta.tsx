"use client";

import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";

export function RegisterCta() {
  return (
    <section className="py-12 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="bg-brcolor/90 backdrop-blur-sm rounded-xl p-10 md:p-16 relative overflow-hidden shadow-lg border border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between relative z-10 gap-8">
            <div className="md:w-3/4">
              <h3 className="text-2xl md:text-3xl font-smiley font-bold text-titlecolor">
                立即注册， <span className="text-white">开启您的</span> 剪纸 <span className="text-white">创作之旅</span>
              </h3>
            </div>
            <div className="md:w-1/4 text-end">
              <Link href="/editor" className="inline-block px-8 py-3 bg-white text-brcolor font-bold rounded-full hover:bg-titlecolor hover:text-white transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-1 duration-300">
                开始创作
              </Link>
            </div>
          </div>
          <div className="absolute right-10 bottom-[-20px] opacity-20 transform rotate-12">
            <FileText className="text-white w-32 h-32" />
          </div>
        </div>
      </div>
    </section>
  );
}