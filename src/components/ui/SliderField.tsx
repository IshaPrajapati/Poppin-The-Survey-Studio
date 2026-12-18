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
    <div className={clsx('space-y-2', disabled && 'pointer-events-none opacity-45')}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">{label}</label>
        <div className="flex h-6 items-center gap-1 rounded-md border border-black/[0.08] bg-[#f4f4f5] px-2 dark:border-white/[0.08] dark:bg-[#232325]">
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
            className="font-mono-spec w-10 bg-transparent text-right text-xs font-medium text-[#171717] outline-none dark:text-[#ededed]"
          />
          {unit && (
            <span className="font-mono-spec text-xs text-[#737373] dark:text-[#85858b]">
              {unit}
            </span>
          )}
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
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#e4e4e7] accent-[#2563eb] dark:bg-[#27272a] dark:accent-[#3b82f6]"
      />
    </div>
  );
}
