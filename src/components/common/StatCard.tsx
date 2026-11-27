import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper: string;
  icon: React.ReactNode;
  accent?: boolean;
}

export function StatCard({ label, value, helper, icon, accent = false }: StatCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 border transition-all duration-150 hover:-translate-y-0.5 ${
        accent
          ? 'bg-[#141544] text-white border-[#141544]'
          : 'bg-white text-[#141544] border-[#141544]/10 hover:border-[#141544]/25'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p
            className={`text-xs font-medium ${
              accent ? 'text-white/75' : 'text-[#141544]/65'
            }`}
          >
            {label}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            accent
              ? 'bg-[#E9F960] text-[#141544]'
              : 'bg-[#FDF7E6] text-[#141544] border border-[#141544]/10'
          }`}
        >
          {icon}
        </div>
      </div>
      <p
        className={`mt-3 text-xs ${
          accent ? 'text-[#E9F960]' : 'text-[#141544]/60'
        }`}
      >
        {helper}
      </p>
    </div>
  );
}
