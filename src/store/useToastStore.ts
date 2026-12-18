import { create } from 'zustand';
import { nanoid } from 'nanoid';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastStore {
  toasts: ToastItem[];
  showToast: (
    message: string,
    variant?: ToastVariant,
    options?: { durationMs?: number; actionLabel?: string; onAction?: () => void },
  ) => string;
  dismissToast: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  showToast: (message, variant = 'info', options) => {
    const id = nanoid(6);
    set((state) => ({
      toasts: [
        ...state.toasts.slice(-3),
        {
          id,
          message,
          variant,
          actionLabel: options?.actionLabel,
          onAction: options?.onAction,
        },
      ],
    }));

    const duration = options?.durationMs ?? 3600;
    if (duration > 0) {
      window.setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, duration);
    }
    return id;
  },
  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
