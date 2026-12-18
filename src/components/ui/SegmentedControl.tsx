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
        <span className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
          {label}
        </span>
      )}
      <div className="inline-flex w-full rounded-lg border border-black/[0.1] bg-[#e8e4da] p-0.5 dark:border-white/[0.08] dark:bg-[#141415]">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={clsx(
                'relative flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-medium transition-colors duration-150',
                active
                  ? 'text-[#1e293b] dark:text-[#ededed]'
                  : 'text-[#64748b] hover:text-[#1e293b] dark:text-[#85858b] dark:hover:text-[#ededed]',
              )}
            >
              {active && (
                <motion.span
                  layoutId={`${idPrefix}-pill`}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-md border border-black/[0.08] bg-[#faf8f3] shadow-xs dark:border-white/[0.08] dark:bg-[#232325]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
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
