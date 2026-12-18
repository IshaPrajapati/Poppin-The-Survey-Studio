import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import clsx from 'clsx';
import { useToastStore, type ToastVariant } from '../../store/useToastStore';

const VARIANT_STYLES: Record<ToastVariant, string> = {
  info: 'border-violet-500/30 bg-slate-900/90 text-slate-100 dark:bg-[#171C31]/95',
  success: 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100',
  warning: 'border-amber-500/40 bg-amber-950/90 text-amber-100',
  error: 'border-rose-500/40 bg-rose-950/90 text-rose-100',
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
      className="pointer-events-none fixed bottom-5 right-5 z-[100] flex max-w-sm flex-col gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = VARIANT_ICON[toast.variant];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={clsx(
                'pointer-events-auto flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs font-medium shadow-2xl backdrop-blur-xl',
                VARIANT_STYLES[toast.variant],
              )}
            >
              <Icon className="h-4 w-4 shrink-0 opacity-90" />
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast(toast.id);
                  }}
                  className="rounded-lg bg-white/15 px-2 py-1 text-[11px] font-semibold transition hover:bg-white/25"
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-0.5 opacity-70 transition hover:bg-white/10 hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
