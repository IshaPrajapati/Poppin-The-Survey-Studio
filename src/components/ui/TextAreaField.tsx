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
      <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onFocus={onFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          'w-full resize-y rounded-lg border px-3 py-2 text-sm transition-[border-color,background-color] duration-150 outline-none',
          'bg-[#f3f0e8] text-[#1e293b] placeholder:text-[#64748b]',
          'dark:bg-[#232325] dark:text-[#ededed] dark:placeholder:text-[#85858b]',
          'border-black/[0.1] hover:border-black/[0.2] focus:border-[#2563eb] focus:bg-[#faf8f3]',
          'dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:focus:border-[#3b82f6] dark:focus:bg-[#232325]',
        )}
      />
    </div>
  );
}
