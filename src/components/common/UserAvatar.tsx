import React from 'react';

interface UserAvatarProps {
  name: string;
  avatarDataUrl?: string | null;
  avatarColor?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function UserAvatar({
  name,
  avatarDataUrl,
  avatarColor = '#141544',
  size = 'md',
  className = '',
}: UserAvatarProps) {
  const initials = (name || 'SG')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const sizeClasses: Record<NonNullable<UserAvatarProps['size']>, string> = {
    xs: 'w-7 h-7 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 text-xs',
    lg: 'w-14 h-14 text-base',
    xl: 'w-24 h-24 text-2xl',
  };

  if (avatarDataUrl) {
    return (
      <img
        src={avatarDataUrl}
        alt={name}
        className={`${sizeClasses[size]} rounded-full object-cover border border-[#141544]/15 shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      style={{ backgroundColor: avatarColor }}
      className={`${sizeClasses[size]} rounded-full text-[#E9F960] font-bold flex items-center justify-center shrink-0 border border-[#141544]/10 ${className}`}
      aria-label={name}
    >
      {initials || 'SG'}
    </div>
  );
}
