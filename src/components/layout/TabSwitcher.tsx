import { motion } from 'framer-motion';
import { FileText, Paintbrush } from 'lucide-react';
import clsx from 'clsx';
import type { BuilderTab } from '../../types/survey';

interface TabSwitcherProps {
  activeTab: BuilderTab;
  onChange: (tab: BuilderTab) => void;
}

const TABS: Array<{ id: BuilderTab; label: string; icon: typeof FileText }> = [
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'styling', label: 'Styling', icon: Paintbrush },
];

export function TabSwitcher({ activeTab, onChange }: TabSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Builder mode"
      className="relative inline-flex items-center rounded-lg border border-black/[0.08] bg-[#f4f4f5] p-1 dark:border-white/[0.08] dark:bg-[#0f0f10]"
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
              'relative flex h-7 items-center gap-2 rounded-md px-3 text-xs font-medium transition-colors duration-150 sm:text-sm',
              active
                ? 'text-[#171717] dark:text-[#ededed]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]',
            )}
          >
            {active && (
              <motion.span
                layoutId="header-tab-pill"
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-md border border-black/[0.06] bg-white shadow-xs dark:border-white/[0.08] dark:bg-[#232325]"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              <span>{tab.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
