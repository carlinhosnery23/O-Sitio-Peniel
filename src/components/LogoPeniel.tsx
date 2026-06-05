import React from 'react';

interface LogoPenielProps {
  className?: string;
  variant?: 'light' | 'dark' | 'color'; // Support different displays
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function LogoPeniel({ className = '', variant = 'color', size = 'md' }: LogoPenielProps) {
  // Determine sizing in pixels
  const sizes = {
    sm: { width: 130 },
    md: { width: 180 },
    lg: { width: 260 },
    xl: { width: 360 },
  };

  const { width } = sizes[size];

  // The new logo image provided by the user
  const logoUrl = 'https://i.ibb.co/NdJm1v9G/Chat-GPT-Image-2-de-jun-de-2026-08-51-03.png';

  return (
    <div 
      className={`flex items-center justify-center select-none ${className}`}
      style={{ width }}
    >
      <img
        src={logoUrl}
        alt="Sítio Peniel"
        className="w-full h-auto object-contain transition-all duration-200"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
