"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { WebGLBackground } from "@/components/WebGLBackground";

export function LoginContent() {
  const [email, setEmail] = useState("");
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fade-in relative overflow-hidden">
      <WebGLBackground />
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-sm p-10 rounded-xl shadow-lg border border-white/20 relative z-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-titlecolor font-smiley">
            欢迎回来
          </h2>
          <p className="mt-2 text-center text-sm text-paracolor">
            登录您的账户，继续探索窗花艺术
          </p>
        </div>
        <form className="mt-8 space-y-6 animate-fade-in animation-delay-200" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center pointer-events-none z-10">
                <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-brcolor transition-colors duration-300" />
              </div>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 shadow-sm hover:shadow-md hover:bg-white/80"
                placeholder="邮箱地址"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 w-12 flex items-center justify-center pointer-events-none z-10">
                <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-brcolor transition-colors duration-300" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 shadow-sm hover:shadow-md hover:bg-white/80"
                placeholder="密码"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-brcolor focus:ring-brcolor border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-paracolor">
                记住我
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-brcolor hover:text-brcolor/80">
                忘记密码?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brcolor hover:bg-brcolor/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brcolor transition-colors"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform" />
              </span>
              登录
            </button>
          </div>
        </form>
        
        <div className="text-center text-sm text-paracolor animate-fade-in animation-delay-400">
          还没有账号?{" "}
          <Link href="/register" className="font-medium text-brcolor hover:text-brcolor/80">
            立即注册
          </Link>
        </div>
      </div>
    </div>
  );
}
