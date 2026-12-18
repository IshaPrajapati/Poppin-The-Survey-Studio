import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  label?: string;
  value: T;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  idPrefix?: string;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  onChange,
  options,
  idPrefix = 'seg',
}: SegmentedControlProps<T>) {
  return (
    <div className="space-y-1.5">
      {label && (
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">
          {label}
        </span>
      )}
      <div className="inline-flex w-full rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={clsx(
                'relative flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                active
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${idPrefix}-pill`}
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-white/[0.12]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                {opt.icon}
                <span>{opt.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
