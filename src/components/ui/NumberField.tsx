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
      <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
        {label}
      </label>
      <div className="flex items-center gap-1.5">
        {stepper && (
          <button
            type="button"
            disabled={disabled || value <= min}
            aria-label={`Decrease ${label}`}
            onClick={() => onChange(clamp(value - step))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
          >
            <Minus className="h-4 w-4" strokeWidth={1.5} />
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
              'font-mono-spec h-9 w-full rounded-lg border px-3 text-sm transition-[border-color] duration-150 outline-none',
              'bg-[#f3f0e8] text-[#1e293b] dark:bg-[#232325] dark:text-[#ededed]',
              'border-black/[0.1] hover:border-black/[0.18] focus:border-[#2563eb]',
              'dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:focus:border-[#3b82f6]',
              unit && 'pr-8',
              stepper && 'text-center font-medium',
            )}
          />
          {unit && (
            <span className="font-mono-spec pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#737373] dark:text-[#85858b]">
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
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </div>
  );
}
