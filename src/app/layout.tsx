import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Dreamers - 窗花传播平台",
  description: "探索剪纸艺术的无限可能",
};

import { WebGLBackground } from "@/components/WebGLBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${barlow.variable} font-barlow antialiased bg-transparent`}>
        <AuthProvider>
          <WebGLBackground />
          <Navbar />
          <div className="animate-fade-in relative z-0">
            <main className="min-h-screen pt-20">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
