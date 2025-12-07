import React from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "联系我们 | 窗花集 Dreamers - 期待您的声音",
  description: "有任何问题或建议？欢迎联系窗花集团队。我们提供全天候在线支持，期待与剪纸爱好者、艺术家和合作伙伴交流。",
  keywords: "联系窗花集, 客户服务, 商务合作, 剪纸社区反馈, 在线支持",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <div className="py-16 mb-10 bg-sectionbg/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-foxi font-bold text-titlecolor mb-4">联系我们</h1>
          <p className="text-paracolor text-lg max-w-2xl mx-auto delay-100 animate-fade-in">
            无论您有任何问题或建议，都欢迎随时与我们联系。
          </p>
        </div>
      </div>

      <section className="py-20 bg-transparent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="animate-fade-in delay-200">
              <h2 className="text-3xl font-foxi font-bold text-titlecolor mb-8">保持联系</h2>
              <p className="text-paracolor leading-relaxed mb-10">
                我们非常重视您的反馈。如果您对我们的平台有任何疑问，或者想要寻求合作机会，请通过以下方式联系我们。我们的团队将在24小时内回复您。
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 flex items-center justify-center text-brcolor flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-titlecolor mb-2">公司地址</h3>
                    <p className="text-paracolor">中国 北京市 朝阳区 文化创意产业园 A座 888室</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 flex items-center justify-center text-brcolor flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-titlecolor mb-2">联系电话</h3>
                    <p className="text-paracolor">+86 123 4567 8900</p>
                    <p className="text-paracolor text-sm text-gray-400">周一至周五 9:00 - 18:00</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-white/20 flex items-center justify-center text-brcolor flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-titlecolor mb-2">电子邮箱</h3>
                    <p className="text-paracolor">contact@dreamers-papercut.com</p>
                    <p className="text-paracolor">support@dreamers-papercut.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-white/20 animate-fade-in delay-300">
              <h3 className="text-2xl font-bold font-foxi text-titlecolor mb-6">发送消息</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-titlecolor mb-2">姓名</label>
                    <input type="text" className="input-field bg-white/50 focus:bg-white" placeholder="您的姓名" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-titlecolor mb-2">邮箱</label>
                    <input type="email" className="input-field bg-white/50 focus:bg-white" placeholder="您的邮箱" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-titlecolor mb-2">主题</label>
                  <input type="text" className="input-field bg-white/50 focus:bg-white" placeholder="消息主题" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-titlecolor mb-2">内容</label>
                  <textarea rows={5} className="input-field bg-white/50 focus:bg-white resize-none" placeholder="请详细描述您的需求..."></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-brcolor text-white font-bold rounded-xl hover:bg-main-yellow transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1 duration-300">
                  发送消息 <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}