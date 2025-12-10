"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Linkedin, PinIcon as Pinterest, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black/50 backdrop-blur-lg border-t border-white/10 text-white relative z-10">
      {/* Top Footer Area */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="w-full md:w-auto flex justify-center md:justify-start">
              <Image
                src="/images/logo-02.png"
                alt="Dreamers"
                width={150}
                height={60}
                className="h-auto max-w-[150px]"
              />
            </div>
            <div className="w-full md:w-1/2 lg:w-5/12">
              <form className="relative flex items-center">
                <input
                  type="email"
                  placeholder="请输入您的邮箱"
                  className="w-full h-12 pl-6 pr-32 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-brcolor transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-6 rounded-full bg-brcolor hover:bg-white hover:text-brcolor text-white font-medium transition-all duration-300 flex items-center gap-2"
                >
                  订阅 <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Widgets */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Widget 1: About */}
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed">
              Dreamers 窗花传播平台致力于传承和发扬中国传统剪纸艺术，连接传统与现代，让更多人感受非遗之美。
            </p>
            <div className="flex space-x-4">
              <Link href="/community" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brcolor transition-colors duration-300">
                <Facebook size={18} />
              </Link>
              <Link href="/community" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brcolor transition-colors duration-300">
                <Twitter size={18} />
              </Link>
              <Link href="/community" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brcolor transition-colors duration-300">
                <Linkedin size={18} />
              </Link>
              <Link href="/community" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brcolor transition-colors duration-300">
                <Pinterest size={18} />
              </Link>
            </div>
          </div>

          {/* Widget 2: Links */}
          <div>
            <div className="space-y-6">
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-brcolor hover:pl-2 transition-all duration-300 block">
                    关于我们
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="text-gray-300 hover:text-brcolor hover:pl-2 transition-all duration-300 block">
                    社区动态
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-gray-300 hover:text-brcolor hover:pl-2 transition-all duration-300 block">
                    作品展示
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-300 hover:text-brcolor hover:pl-2 transition-all duration-300 block">
                    联系我们
                  </Link>
                </li>
                <li>
                  <Link href="/tutorials" className="text-gray-300 hover:text-brcolor hover:pl-2 transition-all duration-300 block">
                    教程中心
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Widget 3: Contact */}
          <div>
            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-xl font-smiley text-brcolor">地址:</h4>
                <p className="text-gray-300">中国北京市朝阳区,</p>
                <p className="text-gray-300">文化创意产业园8号楼</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-smiley text-brcolor">联系电话</h4>
                <p className="text-gray-300">+86 10 1234 5678</p>
                <p className="text-gray-300">+86 10 8765 4321</p>
              </div>
            </div>
          </div>

          {/* Widget 4: Recent Blog */}
          <div>
            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-20 h-20 relative overflow-hidden rounded">
                   {/* Using placeholder images as 68/69 might be missing, falling back to what we saw */}
                  <Image 
                    src="/images/窗花_65.jpg" 
                    alt="Blog" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <Link href="/community" className="text-white hover:text-brcolor font-medium leading-tight block mb-2 line-clamp-2">
                    2025年全国剪纸创意大赛火热报名中...
                  </Link>
                  <span className="text-sm text-gray-400">2025-05-20</span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-20 h-20 relative overflow-hidden rounded">
                  <Image 
                    src="/images/窗花_66.jpg" 
                    alt="Blog" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <Link href="/community" className="text-white hover:text-brcolor font-medium leading-tight block mb-2 line-clamp-2">
                    非遗大师直播教学：龙凤呈祥剪纸技巧...
                  </Link>
                  <span className="text-sm text-gray-400">2025-05-18</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Area */}
      <div className="bg-[#031d30] py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              Copyright &copy; 2025. Dreamers 窗花传播平台 版权所有.
            </p>
            <ul className="flex flex-wrap justify-center gap-6">
              <li><Link href="/" className="text-gray-400 hover:text-brcolor text-sm transition-colors">首页</Link></li>
              <li><Link href="/gallery" className="text-gray-400 hover:text-brcolor text-sm transition-colors">作品</Link></li>
              <li><Link href="/community" className="text-gray-400 hover:text-brcolor text-sm transition-colors">社区</Link></li>
              <li><Link href="/editor" className="text-gray-400 hover:text-brcolor text-sm transition-colors">创作</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-brcolor text-sm transition-colors">联系</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
