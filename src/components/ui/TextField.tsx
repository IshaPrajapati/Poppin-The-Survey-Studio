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
          className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]"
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
            'h-9 w-full rounded-lg border px-3 text-sm transition-[border-color,background-color] duration-150 outline-none',
            'bg-[#f3f0e8] text-[#1e293b] placeholder:text-[#64748b]',
            'dark:bg-[#232325] dark:text-[#ededed] dark:placeholder:text-[#85858b]',
            error
              ? 'border-[#dc2626] focus:border-[#dc2626] dark:border-[#e5484d]'
              : 'border-black/[0.1] bg-[#f3f0e8] hover:border-black/[0.2] focus:border-[#2563eb] focus:bg-[#faf8f3] dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:focus:border-[#3b82f6] dark:focus:bg-[#232325]',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        />
        {error && <p className="text-xs text-[#dc2626] dark:text-[#e5484d]">{error}</p>}
        {!error && hint && <p className="text-xs text-[#737373] dark:text-[#85858b]">{hint}</p>}
      </div>
    );
  },
);

TextField.displayName = 'TextField';
