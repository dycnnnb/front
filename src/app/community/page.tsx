import React from "react";
import type { Metadata } from "next";
import { CommunityContent } from "./CommunityContent";

export const metadata: Metadata = {
  title: "剪纸社区 | 窗花集 Dreamers - 交流、分享与成长",
  description: "加入窗花集社区，与万千剪纸爱好者分享您的作品，交流创作心得，关注名家大师，共同传承非遗文化。",
  keywords: "剪纸社区, 窗花作品分享, 艺术交流, 非遗传承, 剪纸爱好者",
};

export default function CommunityPage() {
  return <CommunityContent />;
}