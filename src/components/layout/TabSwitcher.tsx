import { motion } from 'motion/react';
import { BarChart3, FileText, Paintbrush } from 'lucide-react';
import clsx from 'clsx';
import type { BuilderTab } from '../../types/survey';

interface TabSwitcherProps {
  activeTab: BuilderTab;
  onChange: (tab: BuilderTab) => void;
  reportBadge?: number;
}

const TABS: Array<{ id: BuilderTab; label: string; icon: typeof FileText }> = [
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'styling', label: 'Styling', icon: Paintbrush },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

export function TabSwitcher({ activeTab, onChange, reportBadge }: TabSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Workspace view"
      className="relative flex w-full items-center rounded-lg border border-black/[0.1] bg-[#e8e4da] p-1 dark:border-white/[0.08] dark:bg-[#0f0f10] md:inline-flex md:w-auto"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(tab.id)}
            className={clsx(
              'relative flex h-7 flex-1 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-medium transition-colors duration-150 md:flex-initial md:px-3 sm:text-sm',
              active
                ? 'text-[#1e293b] dark:text-[#ededed]'
                : 'text-[#64748b] hover:text-[#1e293b] dark:text-[#85858b] dark:hover:text-[#ededed]',
            )}
          >
            {active && (
              <motion.span
                layoutId="header-tab-pill"
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-md border border-black/[0.08] bg-[#faf8f3] shadow-xs dark:border-white/[0.08] dark:bg-[#232325]"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{tab.label}</span>
              {tab.id === 'reports' && reportBadge !== undefined && reportBadge > 0 && (
                <span className="font-mono-spec rounded bg-black/[0.06] px-1.5 py-0.5 text-[10px] leading-none text-[#525252] dark:bg-white/[0.08] dark:text-[#a1a1a6]">
                  {reportBadge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
