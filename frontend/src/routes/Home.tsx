import React from "react";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Feature } from "@/components/Feature";
import { Cta } from "@/components/Cta";
import { VideoSection } from "@/components/VideoSection";
import { CounterSection } from "@/components/CounterSection";
import { FeaturedWorks } from "@/components/FeaturedWorks";
import { JoinArtistCta } from "@/components/JoinArtistCta";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialSection } from "@/components/TestimonialSection";
import { RegisterCta } from "@/components/RegisterCta";
import { BlogSection } from "@/components/BlogSection";
import { Brand } from "@/components/Brand";
import { VueProjectSection } from "../components/VueProjectSection";

function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Feature />
      <Cta />
      <VueProjectSection />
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

export default Home;

