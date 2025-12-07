"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";

const projects = [
  {
    id: 1,
    region: "北方流派",
    name: "蔚县剪纸",
    style: "粗犷豪放",
    image: "/images/窗花_66.jpg",
  },
  {
    id: 2,
    region: "南方流派",
    name: "扬州剪纸",
    style: "细腻秀丽",
    image: "/images/窗花_67.jpg",
  },
  {
    id: 3,
    region: "江浙流派",
    name: "浙江剪纸",
    style: "玲珑剔透",
    image: "/images/窗花_72.jpg",
  },
  {
    id: 4,
    region: "现代流派",
    name: "创意剪纸",
    style: "形式多样",
    image: "/images/窗花_73.jpg",
  },
  {
    id: 5,
    region: "民俗流派",
    name: "婚庆剪纸",
    style: "吉祥喜庆",
    image: "/images/窗花_74.jpg",
  },
];

export function ProjectSection() {
  return (
    <section className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <MapPin className="text-brcolor w-10 h-10 animate-bounce" />
          </div>
          <h2 className="text-3xl md:text-4xl font-smiley font-bold text-titlecolor mb-4 animate-fade-in">
            非遗剪纸 <span className="text-brcolor">地域</span> 流派
          </h2>
          <h3 className="text-xl md:text-2xl font-foxi text-paracolor animate-fade-in animation-delay-200">
            感受 <span className="text-brcolor">不同地域</span> 的艺术风格
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 animate-fade-in animation-delay-400">
          {projects.map((project) => (
            <Link href="/gallery" key={project.id} className="group relative overflow-hidden rounded-xl shadow-md h-96 block border border-white/20">
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#052945]/80 via-[#052945]/20 to-transparent opacity-80 transition-opacity duration-300"></div>
              
              <div className="absolute top-0 left-0 w-full p-6 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h2 className="text-white text-xl font-bold text-center border-b border-white/30 pb-2">
                  {project.region}
                </h2>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-0 transition-transform duration-500">
                <h2 className="text-white text-xl font-bold mb-2 text-center">
                  {project.name}
                </h2>
                <p className="text-gray-300 text-center flex items-center justify-center gap-2">
                  <Star size={16} className="text-brcolor" /> {project.style}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
