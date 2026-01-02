import React from "react";
import { Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WebGLBackground } from "@/components/WebGLBackground";
import Home from "./routes/Home";
import AboutPage from "@/app/about/page";
import BlogPage from "@/app/blog/page";
import ContactPage from "@/app/contact/page";
import GalleryPage from "@/app/gallery/page";
import EditorPage from "@/app/editor/page";
import TutorialsPage from "@/app/tutorials/page";
import CommunityPage from "@/app/community/page";
import HistoryPage from "@/app/history/page";
import PagesPage from "@/app/pages/page";
import LoginPage from "@/app/login/page";
import RegisterPage from "@/app/register/page";
import ProfilePage from "@/app/profile/page";
import EditProfilePage from "@/app/profile/edit/page";
import PostDetailPage from "@/app/community/[id]/page";

function App() {
  return (
    <div className="min-h-screen">
      <WebGLBackground />
      <Navbar />
      <div className="animate-fade-in relative z-0">
        <main className="min-h-screen pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/editor" element={<EditorPage />} />
            <Route path="/tutorials" element={<TutorialsPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/community/:id" element={<PostDetailPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/pages" element={<PagesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/edit" element={<EditProfilePage />} />
          </Routes>
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default App;

