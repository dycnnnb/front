import React from "react";
import type { Metadata } from "next";
import { RegisterContent } from "./RegisterContent";

export const metadata: Metadata = {
  title: "注册账户 | 窗花集 Dreamers - 加入剪纸艺术社区",
  description: "注册成为窗花集(Dreamers)会员，免费使用在线创作工具，分享作品，与大师交流，共同传承非遗文化。",
  keywords: "注册会员, 免费加入, 剪纸社区注册, 艺术创作账号",
};

export default function RegisterPage() {
  return <RegisterContent />;
}
