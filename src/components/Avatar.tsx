"use client";

import React, { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  alt: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, alt, size = 40, className }: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  // If no src or error, show placeholder
  if (!src || hasError) {
    return (
      <div 
        className={cn(
          "flex items-center justify-center bg-gray-200 text-gray-500 rounded-full overflow-hidden",
          className
        )}
        style={{ width: size, height: size }}
      >
        <User size={size * 0.6} />
      </div>
    );
  }

  return (
    <div 
      className={cn("relative rounded-full overflow-hidden", className)}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
