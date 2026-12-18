import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { useToastStore, type ToastVariant } from '../../store/useToastStore';

const VARIANT_ICON_COLOR: Record<ToastVariant, string> = {
  info: 'text-[#a1a1a6]',
  success: 'text-[#4cc38a]',
  warning: 'text-amber-400',
  error: 'text-[#e5484d]',
};

const VARIANT_ICON: Record<ToastVariant, typeof Info> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
};

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismissToast = useToastStore((s) => s.dismissToast);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[100] flex max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = VARIANT_ICON[toast.variant];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-white/[0.1] bg-[#19191b] px-3.5 py-2.5 text-xs font-normal text-[#ededed] shadow-lg"
            >
              <Icon
                className={clsx('h-4 w-4 shrink-0', VARIANT_ICON_COLOR[toast.variant])}
                strokeWidth={1.5}
              />
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="rounded-md border border-white/[0.12] bg-[#232325] px-2 py-1 text-xs font-medium text-[#ededed] transition-colors duration-150 hover:bg-white/[0.1]"
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-0.5 text-[#85858b] transition-colors duration-150 hover:text-[#ededed]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
