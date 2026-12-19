import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Command,
  Download,
  GitBranch,
  Moon,
  Redo2,
  RotateCcw,
  Sun,
  Undo2,
  Upload,
} from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { SurveyCampaignConfig } from '../../types/survey';
import { TabSwitcher } from './TabSwitcher';

const FlowMapModal = lazy(() =>
  import('../modals/FlowMapModal').then((m) => ({ default: m.FlowMapModal })),
);
const EmbedCodeModal = lazy(() =>
  import('../modals/EmbedCodeModal').then((m) => ({ default: m.EmbedCodeModal })),
);
const CommandPaletteModal = lazy(() =>
  import('../modals/CommandPaletteModal').then((m) => ({ default: m.CommandPaletteModal })),
);

export function Header() {
  const activeTab = useSurveyStore((s) => s.ui.activeTab);
  const theme = useSurveyStore((s) => s.ui.theme);
  const lastSavedAt = useSurveyStore((s) => s.ui.lastSavedAt);
  const liveResponsesCount = useSurveyStore((s) => s.liveResponses.length);
  const canUndo = useSurveyStore((s) => s.past.length > 0);
  const canRedo = useSurveyStore((s) => s.future.length > 0);

  const setActiveTab = useSurveyStore((s) => s.setActiveTab);
  const setTheme = useSurveyStore((s) => s.setTheme);
  const undo = useSurveyStore((s) => s.undo);
  const redo = useSurveyStore((s) => s.redo);
  const resetAll = useSurveyStore((s) => s.resetAll);
  const importCampaign = useSurveyStore((s) => s.importCampaign);
  const showToast = useToastStore((s) => s.showToast);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [flowOpen, setFlowOpen] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#141415' : '#eeeae2');
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) metaScheme.setAttribute('content', isDark ? 'dark' : 'light');
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (isInput) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [undo, redo]);

  const handleExport = () => {
    const state = useSurveyStore.getState();
    const payload: SurveyCampaignConfig = {
      introduction: state.introduction,
      questions: state.questions,
      thankYou: state.thankYou,
      styling: state.styling,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `survey-campaign-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Campaign exported as JSON', 'success');
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed: unknown = JSON.parse(text);
      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        !Array.isArray((parsed as SurveyCampaignConfig).questions) ||
        (parsed as SurveyCampaignConfig).questions.length === 0 ||
        typeof (parsed as SurveyCampaignConfig).styling !== 'object' ||
        typeof (parsed as SurveyCampaignConfig).thankYou !== 'object'
      ) {
        showToast('Invalid campaign JSON structure', 'error');
        return;
      }
      importCampaign(parsed as SurveyCampaignConfig);
      showToast('Campaign imported', 'success');
    } catch {
      showToast('Could not parse JSON file', 'error');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleResetAll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    resetAll();
    setConfirmReset(false);
    showToast('Reset to defaults (Ctrl+Z to undo)', 'info');
  };

  const iconBtnClass =
    'flex h-7 w-7 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/[0.08] dark:bg-[#19191b] dark:text-[#a1a1a6] dark:hover:bg-[#232325] dark:hover:text-[#ededed] active:scale-[0.98] sm:h-8 sm:w-8';

  const textBtnClass =
    'flex h-7 w-7 items-center justify-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-0 text-xs font-medium text-[#334155] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] dark:border-white/[0.08] dark:bg-[#19191b] dark:text-[#a1a1a6] dark:hover:bg-[#232325] dark:hover:text-[#ededed] active:scale-[0.98] sm:h-8 sm:w-auto sm:px-2.5';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/[0.1] bg-[#f7f5ef] dark:border-white/[0.08] dark:bg-[#141415]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          {/* Flat Wordmark & Product Mark linking back to / */}
          <Link
            to="/"
            title="Back to Poppin landing page"
            className="order-1 group flex items-center gap-1.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] sm:gap-3"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-black/[0.1] bg-[#1e293b] text-[#faf8f3] transition-transform duration-150 group-hover:scale-[1.03] dark:border-white/[0.1] dark:bg-[#232325] sm:h-8 sm:w-8">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <rect
                  x="5"
                  y="3.5"
                  width="14"
                  height="17"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M8.5 9h7M8.5 13h4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="15.5" cy="15.5" r="1.25" fill="#3B82F6" />
              </svg>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-sm font-medium tracking-tight text-[#1e293b] transition-colors group-hover:text-[#2563eb] dark:text-[#ededed] dark:group-hover:text-[#60a5fa] sm:text-base">
                Survey Studio
              </span>
              <span className="hidden items-center gap-1.5 text-xs text-[#64748b] dark:text-[#85858b] md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a] dark:bg-[#4cc38a]" />
                <span>{lastSavedAt ? 'Saved' : 'Autosaved'}</span>
              </span>
            </div>
          </Link>

          {/* Center Tab Switcher */}
          <div className="order-3 flex w-full justify-center md:order-2 md:w-auto">
            <TabSwitcher
              activeTab={activeTab}
              onChange={setActiveTab}
              reportBadge={liveResponsesCount}
            />
          </div>

          {/* Right Actions */}
          <div className="order-2 flex items-center gap-[3px] sm:gap-1.5 md:order-3">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              title="Command palette (Ctrl+K)"
              aria-label="Open command palette"
              className="inline-flex h-7 w-7 items-center justify-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] text-xs text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] dark:border-white/[0.08] dark:bg-[#19191b] dark:text-[#85858b] dark:hover:text-[#ededed] sm:h-8 sm:w-8 md:w-auto md:px-2.5"
            >
              <Command className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="font-mono-spec hidden text-[11px] md:inline">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setFlowOpen(true)}
              title="Campaign branching map"
              aria-label="Open branching flow map"
              className={textBtnClass}
            >
              <GitBranch className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden xl:inline">Flow map</span>
            </button>

            <button
              type="button"
              onClick={() => setEmbedOpen(true)}
              title="Generate embed & SDK code"
              aria-label="Open embed code generator"
              className={textBtnClass}
            >
              <Code2 className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden xl:inline">Embed</span>
            </button>

            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                disabled={!canUndo}
                onClick={undo}
                title="Undo (Ctrl+Z)"
                aria-label="Undo"
                className={iconBtnClass}
              >
                <Undo2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                disabled={!canRedo}
                onClick={redo}
                title="Redo (Ctrl+Shift+Z)"
                aria-label="Redo"
                className={iconBtnClass}
              >
                <Redo2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => handleImportFile(e.target.files?.[0])}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import JSON"
              aria-label="Import campaign JSON"
              className={textBtnClass}
            >
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden lg:inline">Import</span>
            </button>

            <button
              type="button"
              onClick={handleExport}
              title="Export JSON"
              aria-label="Export campaign JSON"
              className={textBtnClass}
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden lg:inline">Export</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              title="Reset all content and styling"
              aria-label="Reset all"
              className={
                confirmReset
                  ? 'flex h-7 items-center gap-1 rounded-lg bg-[#dc2626] px-2 text-xs font-medium text-white transition-colors duration-150 dark:bg-[#e5484d] active:scale-[0.98] sm:h-8 sm:gap-1.5 sm:px-2.5'
                  : 'flex h-7 w-7 items-center justify-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-0 text-xs font-medium text-[#334155] transition-colors duration-150 hover:border-[#dc2626]/40 hover:text-[#dc2626] dark:border-white/[0.08] dark:bg-[#19191b] dark:text-[#a1a1a6] dark:hover:border-[#e5484d]/40 dark:hover:text-[#e5484d] active:scale-[0.98] sm:h-8 sm:w-auto sm:px-2.5'
              }
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden md:inline">{confirmReset ? 'Confirm' : 'Reset all'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={iconBtnClass}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      <Suspense fallback={null}>
        {flowOpen && <FlowMapModal open={flowOpen} onClose={() => setFlowOpen(false)} />}
        {embedOpen && <EmbedCodeModal open={embedOpen} onClose={() => setEmbedOpen(false)} />}
        {cmdOpen && (
          <CommandPaletteModal
            open={cmdOpen}
            onClose={() => setCmdOpen(false)}
            onOpenFlowMap={() => setFlowOpen(true)}
            onOpenEmbed={() => setEmbedOpen(true)}
          />
        )}
      </Suspense>
    </>
  );
}
