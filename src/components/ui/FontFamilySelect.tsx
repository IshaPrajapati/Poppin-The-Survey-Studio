import clsx from 'clsx';
import { FONT_FAMILIES } from '../../store/defaults';

interface FontFamilySelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

export function FontFamilySelect({
  label = 'Font family',
  value,
  onChange,
}: FontFamilySelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontFamily: value }}
        className={clsx(
          'h-9 w-full cursor-pointer rounded-lg border px-3 text-sm transition-[border-color] duration-150 outline-none',
          'bg-[#f3f0e8] text-[#1e293b] dark:bg-[#232325] dark:text-[#ededed]',
          'border-black/[0.1] hover:border-black/[0.18] focus:border-[#2563eb]',
          'dark:border-white/[0.08] dark:hover:border-white/[0.16] dark:focus:border-[#3b82f6]',
        )}
      >
        {FONT_FAMILIES.map((font) => (
          <option key={font.label} value={font.value} style={{ fontFamily: font.value }}>
            {font.label}
          </option>
        ))}
      </select>
    </div>
  );
}
