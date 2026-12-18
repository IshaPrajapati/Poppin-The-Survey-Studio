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
      <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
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
          'h-9 w-full cursor-pointer rounded-lg border px-3 text-sm transition-[border-color] duration-150 outline-none',
          'bg-[#f3f0e8] text-[#1e293b] dark:bg-[#232325] dark:text-[#ededed]',
          'border-black/[0.1] hover:border-black/[0.18] focus:border-[#2563eb]',
          'dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:focus:border-[#3b82f6]',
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
