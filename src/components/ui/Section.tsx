import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

interface SectionProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  badge?: string | number;
  isOpen: boolean;
  onToggle: () => void;
  onReset?: () => void;
  resetLabel?: string;
  headerRight?: ReactNode;
  active?: boolean;
  children: ReactNode;
}

export function Section({
  title,
  subtitle,
  icon,
  badge,
  isOpen,
  onToggle,
  onReset,
  resetLabel = 'Reset section',
  headerRight,
  active = false,
  children,
}: SectionProps) {
  return (
    <div
      className={clsx(
        'relative rounded-2xl transition-all duration-200',
        active || isOpen
          ? 'bg-gradient-to-br from-violet-500/25 via-indigo-500/15 to-cyan-500/20 p-[1px] shadow-lg shadow-violet-950/10'
          : 'border border-slate-200/80 dark:border-white/[0.08]',
      )}
    >
      <div className="rounded-[15px] bg-white/85 dark:bg-[#111524]/85 backdrop-blur-xl">
        <div
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle();
            }
          }}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60 rounded-[15px]"
        >
          <div className="flex min-w-0 items-center gap-3">
            {icon && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {title}
                </h3>
                {badge !== undefined && (
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/[0.08] dark:text-slate-300">
                    {badge}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {headerRight}
            {onReset && (
              <button
                type="button"
                title={resetLabel}
                aria-label={resetLabel}
                onClick={onReset}
                className="flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-slate-100 active:scale-95"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
            <button
              type="button"
              aria-label={isOpen ? `Collapse ${title}` : `Expand ${title}`}
              onClick={onToggle}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.08]"
            >
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-slate-200/70 px-4 pb-4 pt-3.5 dark:border-white/[0.07]">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
