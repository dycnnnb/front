import React from "react";
import type { Metadata } from "next";
import { LoginContent } from "./LoginContent";

export const metadata: Metadata = {
  title: "登录 | 窗花集 Dreamers - 开启您的艺术之旅",
  description: "登录窗花集(Dreamers)账户，管理您的剪纸作品，参与社区互动，收藏喜爱的纹样。",
  keywords: "用户登录, 账号管理, 剪纸社区登录, 创作中心",
};

export default function LoginPage() {
  return <LoginContent />;
}