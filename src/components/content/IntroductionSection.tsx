import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Layers, Minus, Plus } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { Question } from '../../types/survey';
import { Section } from '../ui/Section';

interface IntroductionSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  onSelectQuestion: (questionId: string) => void;
}

function questionHasUserData(q: Question): boolean {
  const hasCustomLogic = q.logic.length > 0;
  const hasNonGenericTitle =
    q.title.trim().length > 0 && !q.title.startsWith('What could we improve in step');
  const hasNonGenericDesc =
    q.description.trim().length > 0 &&
    q.description !== 'Select the option that best describes your view.';
  return hasCustomLogic || hasNonGenericTitle || hasNonGenericDesc || q.options.length > 3;
}

export function IntroductionSection({
  isOpen,
  onToggle,
  onSelectQuestion,
}: IntroductionSectionProps) {
  const questions = useSurveyStore((s) => s.questions);
  const previewPage = useSurveyStore((s) => s.ui.previewPage);
  const setPageCount = useSurveyStore((s) => s.setPageCount);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const showToast = useToastStore((s) => s.showToast);

  const [pendingDecrease, setPendingDecrease] = useState<number | null>(null);

  const pageCount = questions.length;

  const requestPageCount = (nextCount: number) => {
    const clamped = Math.max(1, Math.min(20, Math.round(nextCount) || 1));
    if (clamped === pageCount) return;

    if (clamped < pageCount) {
      const removed = questions.slice(clamped);
      const hasData = removed.some(questionHasUserData);
      if (hasData) {
        setPendingDecrease(clamped);
        return;
      }
    }
    setPendingDecrease(null);
    setPageCount(clamped);
  };

  return (
    <Section
      title="Introduction Page"
      subtitle="Configure the number of survey question pages"
      icon={<Layers className="h-4 w-4" />}
      badge={`${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`}
      isOpen={isOpen}
      onToggle={onToggle}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <label
              htmlFor="page-count-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Number of Survey Pages
            </label>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Choose between 1 and 20 question pages. Existing data is preserved when resizing.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={pageCount <= 1}
              aria-label="Decrease number of survey pages"
              onClick={() => requestPageCount(pageCount - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1] active:scale-95"
            >
              <Minus className="h-4 w-4" />
            </button>

            <div className="relative flex h-9 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white/90 dark:border-white/[0.1] dark:bg-white/[0.04]">
              <input
                id="page-count-input"
                type="number"
                min={1}
                max={20}
                value={pageCount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isNaN(val)) {
                    requestPageCount(val);
                  }
                }}
                className="w-full bg-transparent text-center text-sm font-bold tabular-nums text-slate-900 outline-none dark:text-white"
              />
            </div>

            <button
              type="button"
              disabled={pageCount >= 20}
              aria-label="Increase number of survey pages"
              onClick={() => requestPageCount(pageCount + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1] active:scale-95"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Confirmation bar if decreasing removes customized questions */}
        <AnimatePresence>
          {pendingDecrease !== null && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs text-amber-800 dark:text-amber-200"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                <span>
                  Reducing to {pendingDecrease} {pendingDecrease === 1 ? 'page' : 'pages'} will
                  remove {pageCount - pendingDecrease} question(s) with edited content.
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPendingDecrease(null)}
                  className="rounded-lg px-2.5 py-1 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = pendingDecrease;
                    setPendingDecrease(null);
                    setPageCount(target);
                    showToast(`Survey resized to ${target} page(s). Press Ctrl+Z to undo.`, 'info');
                  }}
                  className="rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-semibold text-slate-950 transition hover:bg-amber-400 active:scale-95"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Question Chips */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Survey Flow
          </span>
          <div className="flex flex-wrap gap-1.5">
            <AnimatePresence initial={false}>
              {questions.map((q, idx) => {
                const isActive = previewPage.kind === 'question' && previewPage.questionId === q.id;
                return (
                  <motion.button
                    key={q.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => {
                      setPreviewPage({ kind: 'question', questionId: q.id });
                      onSelectQuestion(q.id);
                    }}
                    className={clsx(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition active:scale-95',
                      isActive
                        ? 'border-violet-500/60 bg-violet-500/15 text-violet-700 dark:text-violet-200'
                        : 'border-slate-200 bg-white/80 text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]',
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                    <span>Question {idx + 1}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
