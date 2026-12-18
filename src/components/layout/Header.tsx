import { useEffect, useRef, useState } from 'react';
import { Check, Download, Moon, Redo2, RotateCcw, Sun, Undo2, Upload } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { SurveyCampaignConfig } from '../../types/survey';
import { TabSwitcher } from './TabSwitcher';

export function Header() {
  const activeTab = useSurveyStore((s) => s.ui.activeTab);
  const theme = useSurveyStore((s) => s.ui.theme);
  const lastSavedAt = useSurveyStore((s) => s.ui.lastSavedAt);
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

  // Sync html dark class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Global Undo/Redo keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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
    showToast('Campaign exported as JSON.', 'success');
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
        showToast('Invalid campaign JSON structure.', 'error');
        return;
      }
      importCampaign(parsed as SurveyCampaignConfig);
      showToast('Campaign imported successfully.', 'success');
    } catch {
      showToast('Could not parse JSON file.', 'error');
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
    showToast('All content & styling reset to defaults. Press Ctrl+Z to undo.', 'info');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0D17]/80">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 shadow-lg shadow-violet-600/25">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white" aria-hidden="true">
              <rect
                x="4"
                y="3"
                width="16"
                height="18"
                rx="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path d="M8 9h8M8 13h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16.5" cy="15.5" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                Survey Studio
              </span>
              <span className="hidden rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300 sm:inline-flex">
                Live
              </span>
            </div>
            <p className="hidden items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 md:flex">
              <Check className="h-3 w-3 text-emerald-500" />
              <span>{lastSavedAt ? 'Saved just now' : 'Autosaved locally'}</span>
            </p>
          </div>
        </div>

        {/* Center Tab Switcher */}
        <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              disabled={!canUndo}
              onClick={undo}
              title="Undo (Ctrl+Z)"
              aria-label="Undo"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.09] active:scale-95"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={!canRedo}
              onClick={redo}
              title="Redo (Ctrl+Shift+Z)"
              aria-label="Redo"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.09] active:scale-95"
            >
              <Redo2 className="h-3.5 w-3.5" />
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
            className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white/70 px-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.09] active:scale-95"
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Import</span>
          </button>

          <button
            type="button"
            onClick={handleExport}
            title="Export JSON"
            aria-label="Export campaign JSON"
            className="flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white/70 px-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.09] active:scale-95"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            title="Reset all content and styling"
            aria-label="Reset all"
            className={
              confirmReset
                ? 'flex h-8 items-center gap-1 rounded-lg bg-rose-600 px-2.5 text-xs font-semibold text-white transition active:scale-95'
                : 'flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white/70 px-2.5 text-xs font-medium text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300 active:scale-95'
            }
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{confirmReset ? 'Confirm?' : 'Reset all'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/70 text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.09] active:scale-95"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
