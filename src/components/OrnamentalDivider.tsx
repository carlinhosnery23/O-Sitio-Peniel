import React from 'react';

interface OrnamentalDividerProps {
  color?: string; // e.g. 'text-amber-500/60'
  className?: string;
}

export default function OrnamentalDivider({ color = 'text-amber-500/70', className = '' }: OrnamentalDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 my-4 select-none pointer-events-none ${className}`}>
      {/* Golden left horizontal rule fading out */}
      <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-amber-500/40" />
      
      {/* Symmetrical golden leaves flourish */}
      <svg className={`w-20 h-5 ${color} shrink-0`} viewBox="0 0 100 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 12C30 12 40 4 50 12C60 20 70 12 90 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        {/* Symmetric organic leaf shapes */}
        <path d="M50 12C50 12 47 7 43 8C43 8 47 11 50 12Z" fill="currentColor" />
        <path d="M50 12C50 12 53 7 57 8C57 8 53 11 50 12Z" fill="currentColor" />
        <path d="M50 12C50 12 46 17 42 16C42 16 46 13 50 12Z" fill="currentColor" />
        <path d="M50 12C50 12 54 17 58 16C58 16 54 13 50 12Z" fill="currentColor" />
        {/* Central glowing bead */}
        <circle cx="50" cy="12" r="2" fill="currentColor" stroke="white" strokeWidth="0.5" />
      </svg>
      
      {/* Golden right horizontal rule fading out */}
      <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-amber-500/40" />
    </div>
  );
}
