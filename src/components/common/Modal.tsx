import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const widthClass =
    size === 'md'
      ? 'max-w-lg'
      : size === 'xl'
      ? 'max-w-4xl'
      : 'max-w-2xl';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141544]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`w-full ${widthClass} max-h-[90vh] flex flex-col bg-white rounded-3xl border border-[#141544]/10 shadow-xl overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#141544]/10 bg-[#FDF7E6]/45">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-[#141544] leading-snug">{title}</h3>
            {subtitle && (
              <p className="mt-1 text-xs text-[#141544]/65">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="p-2 rounded-xl text-[#141544]/60 hover:text-[#141544] hover:bg-[#141544]/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  danger?: boolean;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  danger = false,
}: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="md">
      <p className="text-sm text-[#141544]/75 leading-relaxed">{description}</p>
      <div className="mt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
        <Button variant="outline" onClick={onClose} fullWidth className="sm:w-auto">
          Batal
        </Button>
        <Button
          variant={danger ? 'danger' : 'navy'}
          onClick={() => {
            onConfirm();
            onClose();
          }}
          fullWidth
          className="sm:w-auto"
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
