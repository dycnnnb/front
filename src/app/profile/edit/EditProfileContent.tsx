"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Upload, User, Mail, FileText } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import LiquidGlass from "@/components/LiquidGlass";

export function EditProfileContent() {
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setBio(user.bio || "");
      setAvatar(user.avatar || "/images/testi_2.png");
    } else {
      // If no user, redirect to login
      const timer = setTimeout(() => {
         if (!localStorage.getItem("dreamers_user")) {
            router.push("/login");
         }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      updateProfile({ name, bio, avatar });
      setIsLoading(false);
      router.push("/profile");
    }, 800);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <button 
            onClick={() => router.back()}
            className="flex items-center gap-2 text-paracolor hover:text-brcolor transition-colors"
          >
            <ArrowLeft size={20} />
            <span>返回个人中心</span>
          </button>
          <h1 className="text-2xl font-bold text-titlecolor font-smiley">编辑个人资料</h1>
        </div>

        <LiquidGlass cornerRadius={12} padding={0} className="overflow-hidden">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Avatar Section */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative group">
                  <Avatar 
                    src={avatar} 
                    alt={name} 
                    size={100} 
                    className="border-4 border-white shadow-md"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Upload className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-sm text-gray-500">点击更换头像 (暂未实装文件上传)</p>
              </div>

              {/* Form Fields */}
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <User size={16} className="text-brcolor" />
                    昵称
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg glass-input text-titlecolor placeholder-gray-400 focus:ring-4 focus:ring-brcolor/10 outline-none transition-all"
                    placeholder="请输入您的昵称"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Mail size={16} className="text-brcolor" />
                    邮箱 (不可修改)
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-3 rounded-lg glass-input text-gray-500 cursor-not-allowed opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FileText size={16} className="text-brcolor" />
                    个人简介
                  </label>
                  <textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg glass-input text-titlecolor placeholder-gray-400 focus:ring-4 focus:ring-brcolor/10 outline-none transition-all resize-none"
                    placeholder="介绍一下您自己..."
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="px-6 py-2.5 rounded-lg glass-card text-gray-600 hover:bg-white/40 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`px-8 py-2.5 rounded-lg bg-brcolor text-white font-medium shadow-md hover:bg-brcolor/90 focus:ring-4 focus:ring-brcolor/20 transition-all flex items-center gap-2 ${
                    isLoading ? "opacity-70 cursor-wait" : ""
                  }`}
                >
                  <Save size={18} />
                  {isLoading ? "保存中..." : "保存修改"}
                </button>
              </div>
            </form>
          </div>
        </LiquidGlass>
      </div>
    </div>
  );
}
