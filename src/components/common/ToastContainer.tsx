import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      className="fixed bottom-20 lg:bottom-6 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100%-2rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((t) => {
          const icon =
            t.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#141544]" />
            ) : t.type === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-700" />
            ) : t.type === 'error' ? (
              <XCircle className="w-4 h-4 text-red-600" />
            ) : (
              <Info className="w-4 h-4 text-[#141544]" />
            );

          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#141544]/15 shadow-lg"
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                  t.type === 'success' ? 'bg-[#E9F960]' : 'bg-[#FDF7E6]'
                }`}
              >
                {icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#141544] leading-snug">
                  {t.title}
                </p>
                {t.description && (
                  <p className="mt-0.5 text-xs text-[#141544]/65 leading-relaxed">
                    {t.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                aria-label="Tutup notifikasi"
                className="p-1 rounded-lg text-[#141544]/50 hover:text-[#141544] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
