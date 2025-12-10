"use client";

import React, { useEffect, useMemo, useState } from "react";

function pastelize(rgb: [number, number, number], mix = 0.7) {
  const [r, g, b] = rgb;
  const nr = Math.round(r + (255 - r) * mix);
  const ng = Math.round(g + (255 - g) * mix);
  const nb = Math.round(b + (255 - b) * mix);
  return `rgb(${nr}, ${ng}, ${nb})`;
}

export function WebGLBackground() {
  const [palette, setPalette] = useState<string[]>(["#ffffff", "#f5f7ff", "#ffeef5"]);

  useEffect(() => {
    const pickImage = () => {
      const imgs = Array.from(document.querySelectorAll("img")) as HTMLImageElement[];
      let best: HTMLImageElement | null = null;
      let area = 0;
      for (const img of imgs) {
        const rect = img.getBoundingClientRect();
        const a = rect.width * rect.height;
        if (a > area && img.naturalWidth > 0 && img.naturalHeight > 0) {
          area = a;
          best = img;
        }
      }
      if (!best) return;

      const canvas = document.createElement("canvas");
      const w = 64;
      const h = 64;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      try {
        ctx.drawImage(best, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let r1 = 0, g1 = 0, b1 = 0, n1 = 0;
        let r2 = 0, g2 = 0, b2 = 0, n2 = 0;
        let r3 = 0, g3 = 0, b3 = 0, n3 = 0;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            if (x < w / 2 && y < h / 2) {
              r1 += r; g1 += g; b1 += b; n1++;
            } else if (x >= w / 2 && y < h / 2) {
              r2 += r; g2 += g; b2 += b; n2++;
            } else {
              r3 += r; g3 += g; b3 += b; n3++;
            }
          }
        }
        const c1 = pastelize([Math.round(r1 / Math.max(n1, 1)), Math.round(g1 / Math.max(n1, 1)), Math.round(b1 / Math.max(n1, 1))]);
        const c2 = pastelize([Math.round(r2 / Math.max(n2, 1)), Math.round(g2 / Math.max(n2, 1)), Math.round(b2 / Math.max(n2, 1))]);
        const c3 = pastelize([Math.round(r3 / Math.max(n3, 1)), Math.round(g3 / Math.max(n3, 1)), Math.round(b3 / Math.max(n3, 1))]);
        setPalette([c1, c2, c3]);
      } catch (e) {}
    };
    pickImage();
    const timer = setInterval(pickImage, 5000);
    return () => clearInterval(timer);
  }, []);

  const gradient = useMemo(() => `linear-gradient(135deg, ${palette[0]}, ${palette[1]}, ${palette[2]})`, [palette]);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 animate-gradient-xy"
        style={{ background: gradient }}
      />
      <div className="absolute bottom-0 left-0 w-[200%] h-1/3 opacity-30 animate-wave-slow" style={{ color: palette[0] }}>
        <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full fill-current">
          <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-[200%] h-1/4 opacity-40 animate-wave-fast translate-x-[-50%]" style={{ color: palette[1] }}>
        <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full fill-current">
          <path d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,90.7C672,85,768,107,864,144C960,181,1056,235,1152,240C1248,245,1344,203,1392,181.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-[200%] h-1/5 opacity-20 animate-wave-medium translate-x-[-25%]" style={{ color: palette[2] }}>
        <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full fill-current">
          <path d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  );
}
