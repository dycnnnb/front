"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { MessageSquare, Heart, Bookmark, Share2, MoreHorizontal, ArrowLeft, Send, X, User, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import { initialPosts } from "@/lib/mockData";
import { Avatar } from "@/components/Avatar";
import LiquidGlass from "@/components/LiquidGlass";

export function PostDetailContent() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [commentContent, setCommentContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [isWindowMode, setIsWindowMode] = useState(false);

  useEffect(() => {
    if (params.id) {
      const foundPost = initialPosts.find(p => p.id === Number(params.id));
      if (foundPost) {
        setPost(foundPost);
      } else {
        // Handle not found
        router.push("/community");
      }
    }
  }, [params.id, router]);

  const handleLike = () => {
    if (!post) return;
    setPost({
      ...post,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1,
      isLiked: !post.isLiked
    });
  };

  const handleCollect = () => {
    if (!post) return;
    setPost({
      ...post,
      isCollected: !post.isCollected
    });
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const newComment = {
        id: (post.commentsList?.length || 0) + 100,
        user: "当前用户", // Mock current user
        content: commentContent,
        time: "刚刚"
      };

      setPost({
        ...post,
        comments: post.comments + 1,
        commentsList: [newComment, ...(post.commentsList || [])]
      });
      setCommentContent("");
      setIsSubmitting(false);
    }, 500);
  };

  if (!post) {
    return (
      <div className="min-h-screen pt-24 pb-10 flex justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brcolor"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-10 animate-fade-in">
      <div className="container mx-auto px-4 max-w-3xl">
        <button 
          onClick={() => router.back()} 
          className="mb-6 flex items-center gap-2 text-paracolor hover:text-brcolor transition-colors"
        >
          <ArrowLeft size={20} /> 返回社区
        </button>

        <LiquidGlass cornerRadius={12} padding={0} className="shadow-lg border border-white/20 overflow-hidden animate-fade-in delay-100">
          {/* Post Header */}
          <div className="p-6 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-4">
              <Avatar 
                src={post.user.avatar} 
                alt={post.user.name} 
                size={48}
                className="border border-white shadow-sm"
              />
              <div>
                <h1 className="font-bold text-titlecolor text-lg">{post.user.name}</h1>
                <p className="text-sm text-paracolor">{post.time}</p>
              </div>
            </div>
            <button className="text-paracolor hover:text-gray-600">
              <MoreHorizontal size={24} />
            </button>
          </div>

          {/* Post Content */}
          <div className="p-6">
            <p className="text-titlecolor text-lg leading-relaxed mb-6 whitespace-pre-wrap">
              {post.content}
            </p>

            {post.image && (
              <div 
                className="relative w-full rounded-lg overflow-hidden bg-gray-100 cursor-zoom-in group"
                onClick={() => setShowLightbox(true)}
              >
                <Image 
                  src={post.image} 
                  alt="Post content" 
                  width={800} 
                  height={600} 
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">点击查看大图</span>
                </div>
              </div>
            )}
          </div>

          {/* Actions Bar */}
          <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between bg-white/30">
            <div className="flex gap-8">
              <button 
                onClick={handleLike}
                className={cn(
                  "flex items-center gap-2 transition-colors group",
                  post.isLiked ? "text-red-500" : "text-paracolor hover:text-red-500"
                )}
              >
                <div className={cn("p-2 rounded-full group-hover:bg-red-50 transition-colors", post.isLiked && "bg-red-50")}>
                  <Heart size={24} className={cn(post.isLiked && "fill-current")} />
                </div>
                <span className="font-medium">{post.likes}</span>
              </button>
              
              <div className="flex items-center gap-2 text-paracolor">
                <div className="p-2">
                  <MessageSquare size={24} />
                </div>
                <span className="font-medium">{post.comments}</span>
              </div>
              
              <button 
                onClick={handleCollect}
                className={cn(
                  "flex items-center gap-2 transition-colors group",
                  post.isCollected ? "text-yellow-500" : "text-paracolor hover:text-yellow-500"
                )}
              >
                <div className={cn("p-2 rounded-full group-hover:bg-yellow-50 transition-colors", post.isCollected && "bg-yellow-50")}>
                  <Bookmark size={24} className={cn(post.isCollected && "fill-current")} />
                </div>
                <span className="font-medium">{post.isCollected ? "已收藏" : "收藏"}</span>
              </button>
            </div>
            
            <button className="text-paracolor hover:text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Share2 size={24} />
            </button>
          </div>
        </LiquidGlass>

        {/* Comments Section */}
        <LiquidGlass cornerRadius={12} padding={0} className="mt-6 shadow-lg border border-white/20 animate-fade-in delay-200">
          <div className="p-6">
          <h2 className="font-bold text-titlecolor text-lg mb-6 flex items-center gap-2">
            评论 <span className="text-paracolor text-sm font-normal">({post.comments})</span>
          </h2>

          {/* Comment Form */}
          <form onSubmit={handleSubmitComment} className="mb-8 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
               <Image src="/images/testi_2.png" alt="Current User" width={40} height={40} className="object-cover" />
            </div>
            <div className="flex-1">
              <div className="relative">
                <textarea
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  placeholder="写下你的评论..."
                  className="w-full p-4 rounded-xl border border-gray-200/60 bg-white/50 backdrop-blur-sm text-titlecolor placeholder-gray-400 focus:border-brcolor focus:bg-white focus:ring-4 focus:ring-brcolor/10 outline-none transition-all duration-300 resize-none min-h-[100px] pr-12 shadow-inner"
                />
                <button 
                  type="submit"
                  disabled={!commentContent.trim() || isSubmitting}
                  className="absolute bottom-3 right-3 p-2 text-brcolor hover:bg-brcolor/10 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {post.commentsList && post.commentsList.length > 0 ? (
              post.commentsList.map((comment: any) => (
                <div key={comment.id} className="flex gap-4 group animate-fade-in">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-gray-400">
                    <User size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-50 rounded-2xl p-4 rounded-tl-none">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-sm text-titlecolor">{comment.user}</span>
                        <span className="text-xs text-paracolor">{comment.time}</span>
                      </div>
                      <p className="text-paracolor text-sm">{comment.content}</p>
                    </div>
                    <div className="flex gap-4 mt-1 ml-2">
                      <button className="text-xs text-paracolor hover:text-brcolor transition-colors">回复</button>
                      <button className="text-xs text-paracolor hover:text-red-500 transition-colors">点赞</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-paracolor">
                <MessageSquare size={48} className="mx-auto mb-3 opacity-20" />
                <p>暂无评论，快来抢沙发吧！</p>
              </div>
            )}
          </div>
          </div>
        </LiquidGlass>
      </div>

      {/* Lightbox Modal */}
      {showLightbox && post.image && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => {
            setShowLightbox(false);
            setIsWindowMode(false);
          }}
        >
          {/* Controls */}
          <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
            <button 
              className={cn(
                "px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2",
                isWindowMode ? "bg-brcolor text-white" : "bg-white/10 text-white hover:bg-white/20"
              )}
              onClick={(e) => {
                e.stopPropagation();
                setIsWindowMode(!isWindowMode);
              }}
            >
              <Grid size={18} />
              {isWindowMode ? "关闭窗花模式" : "窗花预览模式"}
            </button>
            <button 
              className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
              onClick={() => {
                setShowLightbox(false);
                setIsWindowMode(false);
              }}
            >
              <X size={32} />
            </button>
          </div>

          <div 
            className="relative max-w-5xl max-h-[90vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <Image 
                src={post.image} 
                alt="Full view" 
                width={1920} 
                height={1080} 
                className="object-contain max-h-[85vh] w-auto shadow-2xl rounded-sm"
              />
              
              {/* Window Grille Overlay */}
              {isWindowMode && (
                <div className="absolute inset-0 pointer-events-none z-10 opacity-80 mix-blend-multiply">
                   <Image 
                     src="/window.svg" 
                     alt="Window Grille" 
                     fill 
                     className="object-fill" 
                   />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}