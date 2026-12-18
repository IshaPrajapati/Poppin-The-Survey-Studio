import clsx from 'clsx';

export interface SelectOption<T extends string | number = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

interface SelectFieldProps<T extends string | number = string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: SelectOption<T>[];
  disabled?: boolean;
}

export function SelectField<T extends string | number = string>({
  label,
  value,
  onChange,
  options,
  disabled = false,
}: SelectFieldProps<T>) {
  return (
    <div className={clsx('space-y-1.5', disabled && 'opacity-50')}>
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <select
        disabled={disabled}
        value={String(value)}
        onChange={(e) => {
          const matched = options.find((o) => String(o.value) === e.target.value);
          if (matched) {
            onChange(matched.value);
          }
        }}
        className={clsx(
          'w-full cursor-pointer rounded-xl border px-3 py-2 text-sm transition-all outline-none',
          'bg-white/90 text-slate-900 dark:bg-[#161B2E] dark:text-slate-100',
          'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25',
          'dark:border-white/[0.1] dark:hover:border-white/[0.18]',
        )}
      >
        {options.map((opt) => (
          <option key={String(opt.value)} value={String(opt.value)} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
