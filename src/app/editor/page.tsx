import type { Metadata } from "next";
import { EditorContent } from "./EditorContent";

export const metadata: Metadata = {
  title: "在线剪纸创作室 | 窗花集 Dreamers",
  description: "使用窗花集在线编辑器，体验无需纸剪的数字化剪纸创作乐趣。",
};

export default function EditorPage() {
  return <EditorContent />;
}
