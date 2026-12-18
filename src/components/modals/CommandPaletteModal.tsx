import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Code2,
  FileText,
  GitBranch,
  Moon,
  Paintbrush,
  Redo2,
  RotateCw,
  Search,
  Sparkles,
  Sun,
  Undo2,
} from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { STYLING_PRESETS } from '../../store/defaults';
import { useToastStore } from '../../store/useToastStore';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onOpenFlowMap: () => void;
  onOpenEmbed: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof Search;
  run: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function CommandPaletteModal({
  open,
  onClose,
  onOpenFlowMap,
  onOpenEmbed,
}: CommandPaletteModalProps) {
  const questions = useSurveyStore((s) => s.questions);
  const thankYouEnabled = useSurveyStore((s) => s.thankYou.enabled);
  const theme = useSurveyStore((s) => s.ui.theme);
  const setActiveTab = useSurveyStore((s) => s.setActiveTab);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const setActiveQuestionId = useSurveyStore((s) => s.setActiveQuestionId);
  const applyStylingPreset = useSurveyStore((s) => s.applyStylingPreset);
  const setTheme = useSurveyStore((s) => s.setTheme);
  const undo = useSurveyStore((s) => s.undo);
  const redo = useSurveyStore((s) => s.redo);
  const showToast = useToastStore((s) => s.showToast);

  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setQuery('');
    setCursor(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  const commands: CommandItem[] = useMemo(() => {
    const items: CommandItem[] = [
      {
        id: 'tab-content',
        group: 'Navigation',
        label: 'Switch to Content tab',
        hint: 'Questions & logic',
        icon: FileText,
        run: () => setActiveTab('content'),
      },
      {
        id: 'tab-styling',
        group: 'Navigation',
        label: 'Switch to Styling tab',
        hint: 'Appearance & typography',
        icon: Paintbrush,
        run: () => setActiveTab('styling'),
      },
      {
        id: 'tab-reports',
        group: 'Navigation',
        label: 'Open Survey Reports & Previous Campaigns',
        hint: 'Analytics & archive',
        icon: BarChart3,
        run: () => setActiveTab('reports'),
      },
      {
        id: 'open-flow',
        group: 'Tools',
        label: 'Open branching flow map',
        hint: 'Visual logic graph',
        icon: GitBranch,
        run: () => onOpenFlowMap(),
      },
      {
        id: 'open-embed',
        group: 'Tools',
        label: 'Open embed & SDK snippet',
        hint: 'React / HTML / JSON',
        icon: Code2,
        run: () => onOpenEmbed(),
      },
      {
        id: 'toggle-theme',
        group: 'Workspace',
        label: theme === 'dark' ? 'Switch studio to light mode' : 'Switch studio to dark mode',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
      },
      {
        id: 'undo',
        group: 'Workspace',
        label: 'Undo last edit',
        hint: 'Ctrl+Z',
        icon: Undo2,
        run: () => undo(),
      },
      {
        id: 'redo',
        group: 'Workspace',
        label: 'Redo edit',
        hint: 'Ctrl+Shift+Z',
        icon: Redo2,
        run: () => redo(),
      },
      {
        id: 'jump-first',
        group: 'Preview',
        label: 'Jump to Question 1',
        icon: RotateCw,
        run: () => {
          const q = questions[0];
          if (q) {
            setPreviewPage({ kind: 'question', questionId: q.id });
            setActiveQuestionId(q.id);
          }
        },
      },
    ];

    questions.slice(1).forEach((q, i) => {
      items.push({
        id: `jump-q-${q.id}`,
        group: 'Preview',
        label: `Jump to Question ${i + 2}`,
        hint: q.title.trim() || 'Untitled',
        icon: FileText,
        run: () => {
          setPreviewPage({ kind: 'question', questionId: q.id });
          setActiveQuestionId(q.id);
        },
      });
    });

    if (thankYouEnabled) {
      items.push({
        id: 'jump-ty',
        group: 'Preview',
        label: 'Jump to Thank you page',
        icon: Sparkles,
        run: () => setPreviewPage({ kind: 'thankyou' }),
      });
    }

    STYLING_PRESETS.forEach((preset) => {
      items.push({
        id: `preset-${preset.id}`,
        group: 'Presets',
        label: `Apply "${preset.name}" theme preset`,
        icon: Paintbrush,
        run: () => {
          applyStylingPreset(preset.build());
          showToast(`Applied ${preset.name} preset`, 'success');
        },
      });
    });

    return items;
  }, [
    questions,
    thankYouEnabled,
    theme,
    setActiveTab,
    onOpenFlowMap,
    onOpenEmbed,
    setTheme,
    undo,
    redo,
    setPreviewPage,
    setActiveQuestionId,
    applyStylingPreset,
    showToast,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [commands, query]);

  const safeCursor = filtered.length > 0 ? Math.min(cursor, filtered.length - 1) : 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: EASE_OUT }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-20 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-black/[0.12] bg-[#faf8f3] shadow-2xl dark:border-white/[0.1] dark:bg-[#19191b]"
          >
            <div className="flex items-center gap-2.5 border-b border-black/[0.08] px-4 dark:border-white/[0.08]">
              <Search
                className="h-4 w-4 shrink-0 text-[#737373] dark:text-[#85858b]"
                strokeWidth={1.5}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    handleClose();
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCursor((c) => (filtered.length ? (c + 1) % filtered.length : 0));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setCursor((c) =>
                      filtered.length ? (c - 1 + filtered.length) % filtered.length : 0,
                    );
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const item = filtered[safeCursor];
                    if (item) {
                      item.run();
                      handleClose();
                    }
                  }
                }}
                placeholder="Type a command or jump to screen"
                className="h-11 w-full bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#737373] dark:text-[#ededed] dark:placeholder:text-[#85858b]"
              />
              <kbd className="font-mono-spec rounded-md border border-black/[0.1] bg-[#e8e4da] px-1.5 py-0.5 text-[11px] text-[#475569] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#85858b]">
                Esc
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#737373] dark:text-[#85858b]">
                  No matching commands
                </p>
              ) : (
                filtered.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const active = idx === safeCursor;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={() => {
                        cmd.run();
                        handleClose();
                      }}
                      className={clsx(
                        'flex h-9 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-xs transition-colors duration-100',
                        active
                          ? 'bg-[#e8e4da] text-[#1e293b] dark:bg-[#232325] dark:text-[#ededed]'
                          : 'text-[#475569] dark:text-[#a1a1a6]',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#737373] dark:text-[#85858b]"
                          strokeWidth={1.5}
                        />
                        <span className="truncate font-medium">{cmd.label}</span>
                      </span>
                      <span className="font-mono-spec shrink-0 text-[11px] text-[#737373] dark:text-[#85858b]">
                        {cmd.hint ?? cmd.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
