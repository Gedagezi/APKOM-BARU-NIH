import React from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-dashed border-[#141544]/15 bg-[#FDF7E6]/35">
      <div className="w-12 h-12 rounded-2xl bg-white border border-[#141544]/10 flex items-center justify-center text-[#141544] mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-[#141544]">{title}</h3>
      <p className="mt-1.5 text-sm text-[#141544]/65 max-w-md">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-5">
          <Button variant="navy" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
