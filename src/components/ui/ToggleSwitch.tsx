import { motion } from 'framer-motion';
import clsx from 'clsx';

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({ label, description, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <span className="block text-xs font-medium text-slate-700 dark:text-slate-200">
          {label}
        </span>
        {description && (
          <span className="block text-[11px] text-slate-500 dark:text-slate-400">
            {description}
          </span>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60',
          checked
            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 shadow-sm shadow-violet-500/30'
            : 'bg-slate-300 dark:bg-white/[0.14]',
        )}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={clsx(
            'inline-block h-5 w-5 rounded-full bg-white shadow-sm',
            checked ? 'translate-x-5' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
}
