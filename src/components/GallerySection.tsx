"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export function GallerySection() {
  return (
    <section className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
          {/* Item 1: Large Left */}
          <div className="lg:col-span-6">
            <div className="relative h-[500px] rounded-xl overflow-hidden group border border-white/20 shadow-lg">
              <Image
                src="/images/窗花_7.jpeg"
                alt="节日庆典窗花"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/80 via-transparent to-transparent group-hover:from-[#052945]/60 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-2xl font-bold text-white mb-2">
                  <Link href="/gallery">节日庆典系列</Link>
                </h2>
                <p className="text-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">春节窗花</p>
              </div>
            </div>
          </div>

          {/* Middle Column: Two stacked items */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="relative h-[238px] rounded-xl overflow-hidden group border border-white/20 shadow-lg">
              <Image
                src="/images/窗花_38.jpeg"
                alt="生肖窗花"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/80 via-transparent to-transparent group-hover:from-[#052945]/60 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-xl font-bold text-white mb-1">
                  <Link href="/gallery">生肖系列</Link>
                </h2>
                <p className="text-gray-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">龙年大吉</p>
              </div>
            </div>
            <div className="relative h-[238px] rounded-xl overflow-hidden group border border-white/20 shadow-lg">
              <Image
                src="/images/窗花_41.jpg"
                alt="人物窗花"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/80 via-transparent to-transparent group-hover:from-[#052945]/60 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-xl font-bold text-white mb-1">
                  <Link href="/gallery">人物系列</Link>
                </h2>
                <p className="text-gray-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">红楼梦</p>
              </div>
            </div>
          </div>

          {/* Item 4: Right Column */}
          <div className="lg:col-span-3">
            <div className="relative h-[500px] rounded-xl overflow-hidden group border border-white/20 shadow-lg">
              <Image
                src="/images/窗花_33.jpg"
                alt="花鸟窗花"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/80 via-transparent to-transparent group-hover:from-[#052945]/60 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-2xl font-bold text-white mb-2">
                  <Link href="/gallery">花鸟系列</Link>
                </h2>
                <p className="text-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">喜鹊登梅</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}