import React from 'react';
import { cn } from '@/lib/utils';

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  displacementScale?: number;
  blurAmount?: number;
  saturation?: number;
  aberrationIntensity?: number;
  elasticity?: number;
  cornerRadius?: number;
  padding?: string | number;
  children: React.ReactNode;
}

export const LiquidGlass: React.FC<LiquidGlassProps> = ({
  displacementScale = 64,
  blurAmount = 0.1,
  saturation = 130,
  aberrationIntensity = 2,
  elasticity = 0.35,
  cornerRadius = 100,
  padding = "8px 16px",
  className,
  children,
  style,
  ...props
}) => {
  // Map custom props to CSS variables or Tailwind classes where applicable
  // Since we are simulating the "Liquid Glass" effect without the external library,
  // we use our "glass-card" and "shadow-premium" utilities which are designed for this Apple-style concave look.
  
  return (
    <div
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        "glass-card", // Our premium glass effect
        "group hover:scale-[1.02] active:scale-[0.98]", // Simulate elasticity
        className
      )}
      style={{
        borderRadius: typeof cornerRadius === 'number' ? `${cornerRadius}px` : cornerRadius,
        padding: padding,
        backdropFilter: `blur(${blurAmount * 100}px) saturate(${saturation}%)`,
        ...style
      }}
      {...props}
    >
      {/* Simulate Chromatic Aberration / Inner Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 ${aberrationIntensity * 10}px rgba(255, 255, 255, 0.5)`,
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default LiquidGlass;
