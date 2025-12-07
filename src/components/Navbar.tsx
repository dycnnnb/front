"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Search, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

import { Avatar } from "@/components/Avatar";

const navItems = [
  { name: "首页", href: "/" },
  { name: "关于我们", href: "/about" },
  { name: "页面", href: "/pages" },
  { name: "社区", href: "/community" },
  { name: "教程中心", href: "/tutorials" },
  { name: "历史", href: "/history" },
  { name: "联系我们", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed w-full top-0 left-0 z-50 transition-all duration-300 bg-white shadow-md py-2"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center gap-4">
          <Image
            src="/images/logo-02.png"
            alt="Logo"
            width={120}
            height={50}
            className="h-auto w-[120px]"
            priority
          />
          <span className="text-3xl font-bold font-smiley text-brcolor tracking-wider hidden sm:block">
            窗花集
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "font-barlow font-medium text-lg transition-colors uppercase",
                pathname === item.href ? "text-brcolor" : "text-titlecolor hover:text-brcolor"
              )}
            >
              {item.name}
            </Link>
          ))}
          
          {/* 窗花制作 Button */}
          <Link 
            href="/editor" 
            className="bg-brcolor hover:bg-brcolor-light text-white px-4 py-2 rounded-full font-medium transition-colors shadow-sm flex items-center gap-2"
          >
             <span>✂️</span> 窗花制作
          </Link>
        </nav>

        {/* Desktop Auth & Search */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/search" className="text-titlecolor hover:text-brcolor transition-colors" title="搜索">
             <Search size={20} />
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="flex items-center gap-2 text-titlecolor hover:text-brcolor transition-colors">
                <Avatar 
                  src={user.avatar} 
                  alt={user.name} 
                  size={32}
                  className="border border-gray-200"
                />
                <span className="font-medium">{user.name}</span>
              </Link>
              <button 
                onClick={logout}
                className="text-gray-500 hover:text-red-500 transition-colors"
                title="退出登录"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                href="/login" 
                className="px-4 py-2 text-brcolor border border-brcolor rounded-full hover:bg-brcolor hover:text-white transition-all duration-300 font-medium"
              >
                登录
              </Link>
              <Link 
                href="/register" 
                className="px-4 py-2 bg-brcolor text-white rounded-full hover:bg-white hover:text-brcolor border border-transparent hover:border-brcolor transition-all duration-300 font-medium"
              >
                注册
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-titlecolor"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4 border-t animate-fade-in">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "font-barlow font-medium text-lg block transition-colors",
                pathname === item.href ? "text-brcolor" : "text-titlecolor hover:text-brcolor"
              )}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
             {user ? (
               <>
                 <Link 
                   href="/profile" 
                   className="flex items-center gap-2 text-titlecolor font-medium"
                   onClick={() => setIsOpen(false)}
                 >
                   <User size={20} /> 个人中心 ({user.name})
                 </Link>
                 <button 
                   onClick={() => { logout(); setIsOpen(false); }}
                   className="flex items-center gap-2 text-red-500 font-medium"
                 >
                   <LogOut size={20} /> 退出登录
                 </button>
               </>
             ) : (
               <div className="flex flex-col gap-2">
                 <Link 
                   href="/login" 
                   className="text-center w-full py-2 text-brcolor border border-brcolor rounded-md"
                   onClick={() => setIsOpen(false)}
                 >
                   登录
                 </Link>
                 <Link 
                   href="/register" 
                   className="text-center w-full py-2 bg-brcolor text-white rounded-md"
                   onClick={() => setIsOpen(false)}
                 >
                   注册
                 </Link>
               </div>
             )}
          </div>
        </div>
      )}
    </header>
  );
}
