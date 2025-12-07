import { Hero } from "@/components/Hero";
import { SearchSection } from "@/components/SearchSection";
import { About } from "@/components/About";
import { Feature } from "@/components/Feature";
import { Cta } from "@/components/Cta";
import { ProjectSection } from "@/components/ProjectSection";
import { VideoSection } from "@/components/VideoSection";
import { CounterSection } from "@/components/CounterSection";
import { FeaturedWorks } from "@/components/FeaturedWorks";
import { JoinArtistCta } from "@/components/JoinArtistCta";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { RegisterCta } from "@/components/RegisterCta";
import { BlogSection } from "@/components/BlogSection";
import { Brand } from "@/components/Brand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "首页 | 窗花集 Dreamers - 探索剪纸艺术的无限可能",
  description: "欢迎来到窗花集(Dreamers)。我们致力于传承和创新中国传统剪纸艺术，提供在线创作、作品展示、名师教程和活跃社区。",
  keywords: "窗花集, 剪纸艺术, 非遗传承, 在线剪纸, 剪纸社区, 传统文化",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <SearchSection />
      <About />
      <Feature />
      <Cta />
      <ProjectSection />
      <VideoSection />
      <CounterSection />
      <FeaturedWorks />
      <JoinArtistCta />
      <GallerySection />
      <TestimonialSection />
      <RegisterCta />
      <BlogSection />
      <Brand />
    </main>
  );
}