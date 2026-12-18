import { Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  stepper?: boolean;
  disabled?: boolean;
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max = 999,
  step = 1,
  unit,
  stepper = false,
  disabled = false,
}: NumberFieldProps) {
  const clamp = (val: number) => Math.max(min, Math.min(max, val));

  return (
    <div className={clsx('space-y-1.5', disabled && 'opacity-50')}>
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <div className="flex items-center gap-1.5">
        {stepper && (
          <button
            type="button"
            disabled={disabled || value <= min}
            aria-label={`Decrease ${label}`}
            onClick={() => onChange(clamp(value - step))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.1] active:scale-95"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        )}

        <div className="relative flex-1">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            value={Number.isFinite(value) ? value : 0}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (!Number.isNaN(parsed)) {
                onChange(clamp(parsed));
              }
            }}
            className={clsx(
              'w-full rounded-xl border px-3 py-2 text-sm tabular-nums transition-all outline-none',
              'bg-white/80 text-slate-900 dark:bg-white/[0.04] dark:text-slate-100',
              'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25',
              'dark:border-white/[0.1] dark:hover:border-white/[0.18]',
              unit && 'pr-8',
              stepper && 'text-center font-semibold',
            )}
          />
          {unit && (
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-slate-400">
              {unit}
            </span>
          )}
        </div>

        {stepper && (
          <button
            type="button"
            disabled={disabled || value >= max}
            aria-label={`Increase ${label}`}
            onClick={() => onChange(clamp(value + step))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.1] active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
