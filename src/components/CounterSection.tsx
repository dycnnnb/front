"use client";

import React from "react";
import Link from "next/link";

const counters = [
  { id: 1, number: "5000", suffix: "+", label: "活跃用户" },
  { id: 2, number: "100", suffix: "+", label: "名师入驻" },
  { id: 3, number: "50", suffix: "K+", label: "作品展示" },
  { id: 4, number: "200", suffix: "+", label: "非遗课程" },
];

export function CounterSection() {
  return (
    <section className="py-20 bg-white/80 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="border border-white/20 bg-white/50 backdrop-blur-sm rounded-xl p-10 shadow-lg animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {counters.map((counter, index) => (
              <Link 
                href="/community"
                key={counter.id} 
                className={`text-center block group ${index !== counters.length - 1 ? 'lg:border-r lg:border-white/20' : ''}`}
              >
                <div className="mb-2 transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-4xl md:text-5xl font-bold text-brcolor font-smiley">
                    {counter.number}
                  </span>
                  <span className="text-2xl text-brcolor font-bold">{counter.suffix}</span>
                </div>
                <h2 className="text-xl text-titlecolor font-medium group-hover:text-brcolor transition-colors">{counter.label}</h2>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}