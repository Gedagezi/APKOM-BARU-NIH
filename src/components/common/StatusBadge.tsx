import React from 'react';
import {
  Archive,
  CalendarClock,
  CheckCircle2,
  Eye,
  FileEdit,
  PlayCircle,
} from 'lucide-react';
import { CampaignStatus } from '../../types';
import { STATUS_LABELS_ID } from '../../utils/formatters';

interface StatusBadgeProps {
  status: CampaignStatus;
}

const config: Record<
  CampaignStatus,
  { style: string; icon: React.ReactNode }
> = {
  Draft: {
    style: 'bg-[#141544]/5 text-[#141544]/75 border-[#141544]/10',
    icon: <FileEdit className="w-3.5 h-3.5" />,
  },
  Planned: {
    style: 'bg-[#FDF7E6] text-[#141544] border-[#141544]/15',
    icon: <CalendarClock className="w-3.5 h-3.5" />,
  },
  'In Progress': {
    style: 'bg-[#E9F960]/45 text-[#141544] border-[#141544]/20',
    icon: <PlayCircle className="w-3.5 h-3.5" />,
  },
  'Under Review': {
    style: 'bg-[#FDF7E6] text-[#141544] border-[#141544]/25',
    icon: <Eye className="w-3.5 h-3.5" />,
  },
  Completed: {
    style: 'bg-[#141544] text-[#E9F960] border-[#141544]',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  Archived: {
    style: 'bg-[#141544]/5 text-[#141544]/55 border-[#141544]/10',
    icon: <Archive className="w-3.5 h-3.5" />,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const item = config[status] || config.Draft;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 ${item.style}`}
    >
      {item.icon}
      <span>{STATUS_LABELS_ID[status] || status}</span>
    </span>
  );
}
