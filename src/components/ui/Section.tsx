import { useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';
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
  const headerRef = useRef<HTMLDivElement>(null);

  const handleHeaderMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    headerRef.current.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    headerRef.current.style.setProperty('--sy', `${e.clientY - rect.top}px`);
    headerRef.current.style.setProperty('--so', '1');
  };

  const handleHeaderLeave = () => {
    headerRef.current?.style.setProperty('--so', '0');
  };

  return (
    <div
      className={clsx(
        'rounded-xl border bg-[#faf8f3] transition-[border-color,box-shadow] duration-150 dark:bg-[#19191b]',
        active || isOpen
          ? 'border-[#1e293b]/[0.18] shadow-[0_2px_10px_rgba(28,25,23,0.05)] dark:border-white/[0.15] dark:shadow-none'
          : 'border-black/[0.1] hover:border-black/[0.18] dark:border-white/[0.08] dark:hover:border-white/[0.14]',
      )}
    >
      <div
        ref={headerRef}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={onToggle}
        onPointerMove={handleHeaderMove}
        onPointerDown={handleHeaderMove}
        onPointerLeave={handleHeaderLeave}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        className="group/sec relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-xl bg-[#f4f1ea]/70 px-4 py-3 text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 dark:bg-transparent"
      >
        <span
          aria-hidden="true"
          style={{
            opacity: 'var(--so, 0)',
            background:
              'radial-gradient(220px circle at var(--sx, 50%) var(--sy, 50%), rgba(59, 130, 246, 0.07), transparent 72%)',
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />

        <div className="relative z-10 flex min-w-0 items-center gap-3">
          {icon && (
            <div className="flex h-6 w-6 shrink-0 items-center justify-center text-[#737373] transition-transform duration-150 group-hover/sec:scale-105 group-hover/sec:text-[#2563eb] dark:text-[#85858b] dark:group-hover/sec:text-[#60a5fa]">
              {icon}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                {title}
              </h3>
              {badge !== undefined && (
                <span className="font-mono-spec text-xs text-[#737373] dark:text-[#85858b]">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="truncate text-xs text-[#737373] dark:text-[#85858b]">{subtitle}</p>
            )}
          </div>
        </div>

        <div
          className="relative z-10 flex shrink-0 items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          {headerRight}
          {onReset && (
            <button
              type="button"
              title={resetLabel}
              aria-label={resetLabel}
              onClick={onReset}
              className="flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-normal text-[#737373] transition-colors duration-150 hover:bg-[#f4f4f5] hover:text-[#171717] dark:text-[#85858b] dark:hover:bg-[#232325] dark:hover:text-[#ededed] active:scale-[0.98]"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
          <button
            type="button"
            aria-label={isOpen ? `Collapse ${title}` : `Expand ${title}`}
            onClick={onToggle}
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#737373] transition-colors duration-150 hover:bg-[#f4f4f5] hover:text-[#171717] dark:text-[#85858b] dark:hover:bg-[#232325] dark:hover:text-[#ededed]"
          >
            <ChevronDown
              className={clsx('h-4 w-4 transition-transform duration-150', isOpen && 'rotate-180')}
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-black/[0.06] px-4 pb-4 pt-4 dark:border-white/[0.06]"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
