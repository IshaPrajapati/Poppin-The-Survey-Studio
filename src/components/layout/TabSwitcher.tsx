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
      className="relative inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.05]"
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
              'relative flex items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
              active
                ? 'text-slate-900 dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
            )}
          >
            {active && (
              <motion.span
                layoutId="header-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-gradient-to-r dark:from-violet-600/80 dark:to-indigo-600/80 dark:shadow-lg dark:shadow-violet-950/40"
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
