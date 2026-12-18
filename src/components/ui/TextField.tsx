import { forwardRef } from 'react';
import clsx from 'clsx';

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  id?: string;
  type?: 'text' | 'url';
  onFocus?: () => void;
  disabled?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      value,
      onChange,
      placeholder,
      error,
      hint,
      id,
      type = 'text',
      onFocus,
      disabled = false,
    },
    ref,
  ) => {
    return (
      <div className="space-y-1.5">
        <label
          htmlFor={id}
          className="block text-xs font-medium text-slate-600 dark:text-slate-300"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          onFocus={onFocus}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={clsx(
            'w-full rounded-xl border px-3 py-2 text-sm transition-all duration-150 outline-none',
            'bg-white/80 text-slate-900 placeholder:text-slate-400',
            'dark:bg-white/[0.04] dark:text-slate-100 dark:placeholder:text-slate-500',
            error
              ? 'border-rose-500/80 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
              : 'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 dark:border-white/[0.1] dark:hover:border-white/[0.18]',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        />
        {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
        {!error && hint && <p className="text-[11px] text-slate-500 dark:text-slate-400">{hint}</p>}
      </div>
    );
  },
);

TextField.displayName = 'TextField';
