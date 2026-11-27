import React from 'react';

interface LogoProps {
  variant?: 'default' | 'on-dark' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ variant = 'default', size = 'md', className = '' }: LogoProps) {
  const heightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11' : 'h-9';

  if (variant === 'compact') {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-xl bg-white p-1.5 border border-[#141544]/10 shrink-0 ${className}`}
      >
        <img
          src="/assets/aistudio/DESAIN_UI_APLIKASI_e122e53f.png"
          alt="SEGMA.AI"
          className="h-6 w-auto object-contain"
        />
      </div>
    );
  }

  if (variant === 'on-dark') {
    return (
      <div
        className={`inline-flex items-center rounded-xl bg-white px-3 py-1.5 shrink-0 ${className}`}
      >
        <img
          src="/assets/aistudio/DESAIN_UI_APLIKASI_e122e53f.png"
          alt="SEGMA.AI"
          className={`${heightClass} w-auto object-contain`}
        />
      </div>
    );
  }

  return (
    <img
      src="/assets/aistudio/DESAIN_UI_APLIKASI_e122e53f.png"
      alt="SEGMA.AI"
      className={`${heightClass} w-auto object-contain shrink-0 ${className}`}
    />
  );
}
