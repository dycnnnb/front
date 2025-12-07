"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Home, Info, Briefcase, FileText, Users, Mail, Search, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "首页", href: "/", icon: Home },
  { name: "关于我们", href: "/about", icon: Info },
  { name: "页面", href: "/pages", icon: FileText },
  { name: "社区", href: "/community", icon: Users },
  { name: "联系我们", href: "/contact", icon: Mail },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-gray-200 hidden md:flex flex-col shadow-xl">
      {/* Logo Area */}
      <div className="p-6 border-b border-gray-100">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-02.png"
            alt="Logo"
            width={100}
            height={40}
            className="h-auto w-[100px]"
            priority
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
                isActive 
                  ? "bg-brcolor text-white shadow-md" 
                  : "text-titlecolor hover:bg-orange-50 hover:text-brcolor"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-transform group-hover:scale-110",
                isActive ? "text-white" : "text-gray-400 group-hover:text-brcolor"
              )} />
              <span className="font-medium font-barlow tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Search & Footer Area */}
      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="搜索..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-brcolor focus:ring-1 focus:ring-brcolor transition-colors"
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
        
        <div className="flex items-center gap-3 px-2 py-2 text-gray-500 hover:text-brcolor cursor-pointer transition-colors">
          <LogOut size={18} />
          <span className="text-sm font-medium">退出登录</span>
        </div>
      </div>
    </aside>
  );
}
