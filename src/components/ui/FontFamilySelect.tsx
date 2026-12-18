import clsx from 'clsx';
import { FONT_FAMILIES } from '../../store/defaults';

interface FontFamilySelectProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
}

export function FontFamilySelect({
  label = 'Font Family',
  value,
  onChange,
}: FontFamilySelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontFamily: value }}
        className={clsx(
          'w-full cursor-pointer rounded-xl border px-3 py-2 text-sm transition-all outline-none',
          'bg-white/90 text-slate-900 dark:bg-[#161B2E] dark:text-slate-100',
          'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25',
          'dark:border-white/[0.1] dark:hover:border-white/[0.18]',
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
