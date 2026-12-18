import clsx from 'clsx';

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  onFocus?: () => void;
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 2,
  onFocus,
}: TextAreaFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onFocus={onFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          'w-full resize-y rounded-xl border px-3 py-2 text-sm transition-all duration-150 outline-none',
          'bg-white/80 text-slate-900 placeholder:text-slate-400',
          'dark:bg-white/[0.04] dark:text-slate-100 dark:placeholder:text-slate-500',
          'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25',
          'dark:border-white/[0.1] dark:hover:border-white/[0.18]',
        )}
      />
    </div>
  );
}
