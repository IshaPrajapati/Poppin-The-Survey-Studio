import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { BRAND_NAME } from '../../constants/brand';
import { useSurveyStore } from '../../store/useSurveyStore';
import { track } from '../../utils/analytics';
import { buildBuilderLinkWithConfig, stashHeroConfigForBuilder } from '../../utils/configTransfer';
import { prefetchBuilderRoute } from '../../utils/prefetch';
import ClickSpark from '../reactbits/ClickSpark';

interface LandingNavbarProps {
  onOpenQuickNav?: () => void;
}

const NAV_LINKS = [
  { href: '#hero-preview', id: 'hero-preview', label: 'Preview' },
  { href: '#how-it-works', id: 'how-it-works', label: 'How it works' },
  { href: '#features', id: 'features', label: 'Features' },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function LandingNavbar({ onOpenQuickNav }: LandingNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('hero-preview');

  const theme = useSurveyStore((s) => s.ui.theme);
  const introduction = useSurveyStore((s) => s.introduction);
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);
  const setTheme = useSurveyStore((s) => s.setTheme);
  const isDark = theme === 'dark';

  const currentConfig = { introduction, questions, thankYou, styling };
  const builderHref = buildBuilderLinkWithConfig(currentConfig);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      if (window.scrollY < 160) {
        setActiveId('hero-preview');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--ink-border)] bg-[var(--paper)]/95 backdrop-blur-sm transition-colors duration-300">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between px-4 sm:h-16 sm:px-8">
          {/* Wordmark */}
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 text-[var(--ink)] transition-opacity duration-200 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4F2B]"
          >
            <span className="font-display text-2xl leading-none tracking-tight sm:text-3xl">
              {BRAND_NAME}
            </span>
            <span className="font-mono-label hidden text-[10px] tracking-[0.18em] text-[var(--ink-soft)] uppercase sm:inline">
              Survey Studio
            </span>
          </a>

          {/* Desktop nav links with active-section indicator */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#FF4F2B] after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4F2B] ${
                    active
                      ? 'text-[var(--ink)] after:w-full'
                      : 'text-[var(--ink-muted)] after:w-0 hover:text-[var(--ink)] hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Quick-nav + Theme toggle + Primary CTA + Mobile Burger */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {onOpenQuickNav && (
              <button
                type="button"
                onClick={onOpenQuickNav}
                title="Quick section search (/ or Ctrl+K)"
                aria-label="Open quick navigation palette"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[var(--ink-border)] bg-[var(--paper-card)] font-mono-label text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[#FF4F2B] hover:text-[var(--ink)] sm:h-10 sm:w-auto sm:px-2.5"
              >
                <Command className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">/</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setTheme(isDark ? 'light' : 'dark');
                track('theme_toggle_landing', { next: isDark ? 'light' : 'dark' });
              }}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)] shadow-[2px_2px_0_var(--shadow-hard)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#FF4F2B] hover:text-[#FF4F2B] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F2B] sm:h-10 sm:w-10"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <ClickSpark sparkColor="#FF4F2B" sparkCount={6} sparkRadius={20} duration={360}>
              <Link
                to={builderHref}
                onMouseEnter={prefetchBuilderRoute}
                onFocus={prefetchBuilderRoute}
                onClick={() => {
                  stashHeroConfigForBuilder(currentConfig);
                  track('cta_open_builder_navbar');
                }}
                className="group inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-[var(--ink-border)] bg-[#FF4F2B] px-2.5 text-xs font-medium text-[#FFFDF8] shadow-[2px_2px_0_var(--shadow-hard)] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:h-10 sm:gap-2 sm:px-4 sm:text-sm sm:shadow-[3px_3px_0_var(--shadow-hard)]"
              >
                <span className="sm:hidden">Builder</span>
                <span className="hidden sm:inline">Open the builder</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </ClickSpark>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)] md:hidden sm:h-10 sm:w-10"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Thin Vermilion scroll-progress bar */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#FF4F2B] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--paper)] p-6 text-[var(--ink)] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--ink-border)] pb-4">
              <span className="font-display text-3xl text-[var(--ink)]">{BRAND_NAME}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  onClick={() => setTheme(isDark ? 'light' : 'dark')}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)]"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <nav className="flex flex-col gap-6 py-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-4xl text-[var(--ink)] transition-colors hover:text-[#FF4F2B]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <Link
              to={builderHref}
              onClick={() => {
                stashHeroConfigForBuilder(currentConfig);
                setMenuOpen(false);
                track('cta_open_builder_mobile_menu');
              }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-md border border-[var(--ink-border)] bg-[#FF4F2B] text-base font-medium text-[#FFFDF8] shadow-[4px_4px_0_var(--shadow-hard)]"
            >
              <span>Open the builder</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
