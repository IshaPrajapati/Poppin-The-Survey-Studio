import clsx from 'clsx';

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
}

export function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = 'px',
  disabled = false,
}: SliderFieldProps) {
  const clamp = (v: number) => Math.max(min, Math.min(max, v));

  return (
    <div className={clsx('space-y-1.5', disabled && 'pointer-events-none opacity-45')}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</label>
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/80 px-2 py-0.5 dark:border-white/[0.1] dark:bg-white/[0.04]">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            value={value}
            onChange={(e) => {
              const num = Number(e.target.value);
              if (!Number.isNaN(num)) {
                onChange(clamp(num));
              }
            }}
            className="w-11 bg-transparent text-right text-xs font-medium tabular-nums text-slate-900 outline-none dark:text-slate-100"
          />
          {unit && <span className="text-[11px] text-slate-400">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-violet-500 dark:bg-white/[0.12]"
      />
    </div>
  );
}
