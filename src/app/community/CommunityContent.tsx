"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { MessageSquare, Heart, Bookmark, Share2, MoreHorizontal, Image as ImageIcon, Send, UserPlus, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { initialPosts } from "@/lib/mockData";

export function CommunityContent() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPostContent, setNewPostContent] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const handleCollect = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isCollected: !post.isCollected
        };
      }
      return post;
    }));
  };

  const handleFollow = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          user: {
            ...post.user,
            isFollowing: !post.user.isFollowing
          }
        };
      }
      return post;
    }));
  };

  const handlePublish = () => {
    if (!newPostContent.trim()) return;
    
    setIsPosting(true);
    
    // Mock publishing
    setTimeout(() => {
      const newPost = {
        id: Date.now(),
        user: {
          name: "我", // Should come from auth context
          avatar: "/images/testi_2.png",
          isFollowing: false,
        },
        content: newPostContent,
        image: "/images/窗花_40.webp", // Mock image
        likes: 0,
        comments: 0,
        isLiked: false,
        isCollected: false,
        time: "刚刚",
        commentsList: []
      };
      
      setPosts([newPost, ...posts]);
      setNewPostContent("");
      setIsPosting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-20 pb-10 animate-fade-in">
      {/* Community Header */}
      <div className="relative text-white py-16 mb-8 overflow-hidden">
        <Image 
          src="/images/窗花_33.jpg" 
          alt="Community Header" 
          fill 
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[#052945]/80 backdrop-blur-[2px]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-foxi font-bold mb-4 animate-fade-in text-white drop-shadow-md">剪纸社区</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto animate-fade-in delay-100">
            分享你的创作，发现传统之美，连接每一位热爱剪纸的灵魂。
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Publisher Box */}
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 animate-fade-in delay-200">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 border border-white shadow-sm">
                   <Image src="/images/testi_2.png" alt="User" width={40} height={40} className="object-cover" />
                </div>
                <div className="flex-1">
                  <textarea
                    className="w-full p-4 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 resize-none text-sm min-h-[100px] shadow-inner"
                    placeholder="分享你的剪纸心得..."
                    rows={3}
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                  />
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex gap-2">
                      <button className="p-2 text-paracolor hover:bg-blue-50 hover:text-brcolor rounded-full transition-colors" title="添加图片">
                        <ImageIcon size={20} />
                      </button>
                    </div>
                    <button 
                      onClick={handlePublish}
                      disabled={!newPostContent.trim() || isPosting}
                      className={cn(
                        "px-6 py-2 rounded-full text-white text-sm font-medium transition-all flex items-center gap-2",
                        !newPostContent.trim() || isPosting 
                          ? "bg-gray-300 cursor-not-allowed" 
                          : "bg-brcolor hover:bg-brcolor/90 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
                      )}
                    >
                      {isPosting ? "发布中..." : <><Send size={16} /> 发布</>}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Posts Feed */}
            {posts.map((post, index) => (
              <div key={post.id} className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white/20 overflow-hidden animate-fade-in hover:shadow-lg transition-all duration-300 group" style={{ animationDelay: `${300 + index * 100}ms` }}>
                {/* Post Header */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar 
                      src={post.user.avatar} 
                      alt={post.user.name} 
                      size={40}
                      className="border border-white shadow-sm"
                    />
                    <div>
                      <h3 className="font-bold text-titlecolor text-sm">{post.user.name}</h3>
                      <span className="text-xs text-paracolor">{post.time}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleFollow(post.id)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border transition-colors flex items-center gap-1",
                      post.user.isFollowing 
                        ? "bg-gray-50 text-paracolor border-gray-200" 
                        : "bg-white text-brcolor border-brcolor hover:bg-brcolor hover:text-white"
                    )}
                  >
                    {post.user.isFollowing ? "已关注" : <><UserPlus size={12} /> 关注</>}
                  </button>
                </div>

                {/* Post Content & Image - Wrapped in Link for detail view */}
                <Link href={`/community/${post.id}`} className="block">
                  <div className="px-4 pb-2">
                    <p className="text-paracolor text-sm leading-relaxed mb-3 group-hover:text-titlecolor transition-colors">
                      {post.content}
                    </p>
                  </div>
                  
                  {post.image && (
                    <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
                      <Image src={post.image} alt="Post content" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                </Link>

                {/* Post Actions */}
                <div className="px-4 py-3 border-t border-gray-50 flex items-center justify-between bg-white/30">
                  <div className="flex gap-6">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className={cn(
                        "flex items-center gap-1.5 text-sm transition-colors group/like",
                        post.isLiked ? "text-red-500" : "text-paracolor hover:text-red-500"
                      )}
                    >
                      <div className={cn("transition-transform group-hover/like:scale-110", post.isLiked && "animate-like")}>
                        <Heart size={20} className={cn(post.isLiked && "fill-current")} />
                      </div>
                      <span>{post.likes}</span>
                    </button>
                    
                    <Link href={`/community/${post.id}`} className="flex items-center gap-1.5 text-sm text-paracolor hover:text-brcolor transition-colors group/comment">
                      <MessageSquare size={20} className="group-hover/comment:scale-110 transition-transform" />
                      <span>{post.comments}</span>
                    </Link>
                    
                    <button 
                      onClick={() => handleCollect(post.id)}
                      className={cn(
                        "flex items-center gap-1.5 text-sm transition-colors group/collect",
                        post.isCollected ? "text-yellow-500" : "text-paracolor hover:text-yellow-500"
                      )}
                    >
                      <Bookmark size={20} className={cn(post.isCollected && "fill-current", "group-hover/collect:scale-110 transition-transform")} />
                      <span>{post.isCollected ? "已收藏" : "收藏"}</span>
                    </button>
                  </div>
                  
                  <button className="text-paracolor hover:text-gray-600 transition-colors">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Sidebar */}
          <div className="hidden lg:block space-y-6">
            {/* Trending Topics */}
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 animate-fade-in delay-300">
              <h3 className="font-bold text-titlecolor mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-brcolor rounded-full"></span>
                热门话题
              </h3>
              <ul className="space-y-3">
                {["#剪纸艺术节", "#春节窗花大赏", "#非遗传承人", "#新手入门教程", "#现代剪纸创意"].map((topic, i) => (
                  <li key={i}>
                    <a href="#" className="block text-sm text-paracolor hover:text-brcolor hover:bg-white/50 px-3 py-2 rounded-lg transition-all duration-200">
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Users */}
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-lg border border-white/20 animate-fade-in delay-500">
              <h3 className="font-bold text-titlecolor mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-brcolor rounded-full"></span>
                推荐关注
              </h3>
              <div className="space-y-4">
                {[
                  { name: "非遗传承人·张", desc: "专注剪纸30年" },
                  { name: "剪纸小能手", desc: "创意剪纸达人" },
                  { name: "国风艺术馆", desc: "分享传统艺术之美" },
                ].map((user, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 overflow-hidden">
                       {/* Placeholder for user avatar */}
                       <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-titlecolor truncate group-hover:text-brcolor transition-colors">{user.name}</h4>
                      <p className="text-xs text-paracolor truncate">{user.desc}</p>
                    </div>
                    <button className="text-xs font-medium text-brcolor hover:bg-brcolor hover:text-white px-3 py-1.5 rounded-full border border-brcolor/20 transition-all shadow-sm">
                      关注
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Footer Links */}
            <div className="text-xs text-paracolor flex flex-wrap gap-2 px-2 animate-fade-in delay-500">
              <a href="#" className="hover:underline hover:text-brcolor transition-colors">关于我们</a>
              <span>·</span>
              <a href="#" className="hover:underline hover:text-brcolor transition-colors">社区规范</a>
              <span>·</span>
              <a href="#" className="hover:underline hover:text-brcolor transition-colors">隐私政策</a>
              <p className="w-full mt-2 opacity-60">© 2024 Dreamers Inc.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}