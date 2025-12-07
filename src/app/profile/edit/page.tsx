import React from "react";
import type { Metadata } from "next";
import { EditProfileContent } from "./EditProfileContent";

export const metadata: Metadata = {
  title: "编辑资料 | 窗花集 Dreamers",
  description: "更新您的个人资料信息",
};

export default function EditProfilePage() {
  return <EditProfileContent />;
}
