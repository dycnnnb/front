import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SearchContent } from "./SearchContent";

export const metadata: Metadata = {
  title: "全站搜索 | 窗花集 Dreamers - 发现更多精彩",
  description: "搜索窗花集(Dreamers)全站内容，包括窗花作品、剪纸教程、名家访谈、社区帖子和服务信息。",
  keywords: "全站搜索, 窗花查询, 教程查找, 艺术家搜索",
};

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brcolor"></div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}