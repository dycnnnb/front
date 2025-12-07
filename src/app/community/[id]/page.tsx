import React from "react";
import type { Metadata } from "next";
import { PostDetailContent } from "./PostDetailContent";

export const metadata: Metadata = {
  title: "帖子详情 | 窗花集 Dreamers - 精彩内容不容错过",
  description: "查看窗花集社区的精彩帖子，参与讨论，点赞收藏，发现更多剪纸艺术的乐趣。",
  keywords: "剪纸帖子, 社区讨论, 窗花作品评价, 剪纸心得分享",
};

export default function PostDetailPage() {
  return <PostDetailContent />;
}
