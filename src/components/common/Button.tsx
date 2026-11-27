import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'navy' | 'lime' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  variant = 'navy',
  size = 'md',
  fullWidth = false,
  icon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141544] disabled:opacity-50 disabled:pointer-events-none';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    navy: 'bg-[#141544] text-white hover:bg-[#1e2063] shadow-sm hover:shadow',
    lime: 'bg-[#E9F960] text-[#141544] hover:bg-[#dff24b] shadow-sm hover:shadow',
    outline:
      'bg-white text-[#141544] border border-[#141544]/15 hover:border-[#141544]/35 hover:bg-[#FDF7E6]/60',
    ghost: 'bg-transparent text-[#141544]/80 hover:text-[#141544] hover:bg-[#141544]/5',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'text-xs px-3.5 py-2 min-h-[36px]',
    md: 'text-sm px-4.5 py-2.5 min-h-[42px]',
    lg: 'text-sm px-6 py-3 min-h-[46px]',
  };

  return (
    <button
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
