import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Command, Moon, Search, Shuffle, Sun } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { STYLING_PRESETS } from '../../store/defaults';
import { track } from '../../utils/analytics';

interface LandingQuickNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface QuickAction {
  id: string;
  label: string;
  hint: string;
  run: () => void;
}

export function LandingQuickNav({ open, onOpenChange }: LandingQuickNavProps) {
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();
  const theme = useSurveyStore((s) => s.ui.theme);
  const setTheme = useSurveyStore((s) => s.setTheme);
  const applyStylingPreset = useSurveyStore((s) => s.applyStylingPreset);

  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }

      if (!inInput && e.key === '/') {
        e.preventDefault();
        onOpenChange(true);
        return;
      }

      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [open]);

  const actions: QuickAction[] = useMemo(() => {
    const jump = (id: string) => {
      onOpenChange(false);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      track('quick_nav_jump', { section: id });
    };

    return [
      {
        id: 'open-builder',
        label: 'Open the builder (/app)',
        hint: 'Launch workspace',
        run: () => {
          onOpenChange(false);
          navigate('/app');
        },
      },
      {
        id: 'hero-preview',
        label: 'Hero interactive phone',
        hint: 'Try live controls',
        run: () => jump('hero-preview'),
      },
      {
        id: 'how-it-works',
        label: 'How it works (3 steps)',
        hint: 'Content, Styling, Preview',
        run: () => jump('how-it-works'),
      },
      {
        id: 'features',
        label: 'Product anatomy bento',
        hint: 'Real UI controls',
        run: () => jump('features'),
      },
      {
        id: 'presets',
        label: 'Theme presets gallery',
        hint: 'Apply full palettes',
        run: () => jump('presets'),
      },
      {
        id: 'faq-heading',
        label: 'Frequently asked questions',
        hint: 'Frequently asked',
        run: () => jump('faq-heading'),
      },
      {
        id: 'contact',
        label: 'Contact us',
        hint: 'Send a note',
        run: () => jump('contact'),
      },
      {
        id: 'random-preset',
        label: 'Apply random theme preset to hero phone',
        hint: 'Live preview',
        run: () => {
          const picked =
            STYLING_PRESETS[Math.floor(Math.random() * STYLING_PRESETS.length)] ??
            STYLING_PRESETS[0]!;
          applyStylingPreset(picked.build());
          onOpenChange(false);
        },
      },
      {
        id: 'toggle-theme',
        label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        hint: 'Theme',
        run: () => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
          onOpenChange(false);
        },
      },
    ];
  }, [applyStylingPreset, navigate, onOpenChange, setTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#141414]/60 px-4 pt-24 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)] shadow-[8px_8px_0_var(--shadow-hard)]"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--ink-border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--ink-soft)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCursor((c) => Math.min(filtered.length - 1, c + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setCursor((c) => Math.max(0, c - 1));
                  } else if (e.key === 'Enter' && filtered[cursor]) {
                    e.preventDefault();
                    filtered[cursor]!.run();
                  }
                }}
                placeholder="Jump to section or action..."
                aria-label="Filter sections and commands"
                className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-soft)]"
              />
              <kbd className="border border-[var(--ink-border)] px-1.5 py-0.5 font-mono-label text-[10px] text-[var(--ink-soft)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[var(--ink-border)]/20">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono-label text-xs text-[var(--ink-soft)]">
                  No matching sections
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === cursor;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={item.run}
                      className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm transition-colors ${
                        selected
                          ? 'bg-[#F6D86B] text-[#141414]'
                          : 'bg-[var(--paper-card)] text-[var(--ink)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        {item.id === 'toggle-theme' ? (
                          theme === 'dark' ? (
                            <Sun className="h-3.5 w-3.5" />
                          ) : (
                            <Moon className="h-3.5 w-3.5" />
                          )
                        ) : item.id === 'random-preset' ? (
                          <Shuffle className="h-3.5 w-3.5" />
                        ) : (
                          <Command className="h-3.5 w-3.5 opacity-60" />
                        )}
                        <span>{item.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5 font-mono-label text-[10px] opacity-70 uppercase">
                        <span>{item.hint}</span>
                        <ArrowRight className="h-3 w-3" />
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
