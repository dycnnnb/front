import React from "react";
import type { Metadata } from "next";
import { ProfileContent } from "./ProfileContent";

export const metadata: Metadata = {
  title: "个人中心 | 窗花集 Dreamers - 我的剪纸世界",
  description: "管理您的窗花集(Dreamers)个人资料，查看您的原创作品和收藏，记录您的剪纸艺术成长之路。",
  keywords: "个人主页, 剪纸作品集, 艺术收藏, 创作者中心",
};

export default function ProfilePage() {
  return <ProfileContent />;
}