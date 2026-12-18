import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Layers, Minus, Plus } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { Question } from '../../types/survey';
import { Section } from '../ui/Section';
import CountUp from '../reactbits/CountUp';

interface IntroductionSectionProps {
  isOpen: boolean;
  onToggle: () => void;
  onSelectQuestion: (questionId: string) => void;
}

function questionHasUserData(q: Question): boolean {
  const hasCustomLogic = q.logic.length > 0;
  const hasNonGenericTitle =
    q.title.trim().length > 0 && !q.title.startsWith('Which area needs work in step');
  const hasNonGenericDesc =
    q.description.trim().length > 0 && q.description !== 'Pick the closest match for your team.';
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
      title="Introduction page"
      subtitle="Set total question pages"
      icon={<Layers className="h-4 w-4" strokeWidth={1.5} />}
      badge={`${pageCount} ${pageCount === 1 ? 'page' : 'pages'}`}
      isOpen={isOpen}
      onToggle={onToggle}
      headerRight={
        <span className="font-mono-spec hidden items-center gap-1 rounded-md border border-black/[0.1] bg-[#e8e4da] px-2 py-0.5 text-xs text-[#475569] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] sm:inline-flex">
          <CountUp to={pageCount} mode="roll" duration={0.45} trigger="load" />
          <span>{pageCount === 1 ? 'pg' : 'pgs'}</span>
        </span>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <label
              htmlFor="page-count-input"
              className="block text-xs font-medium text-[#171717] dark:text-[#ededed]"
            >
              Number of survey pages
            </label>
            <p className="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
              Range 1 to 20 pages. Remaining questions keep their content.
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={pageCount <= 1}
              aria-label="Decrease number of survey pages"
              onClick={() => requestPageCount(pageCount - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
            >
              <Minus className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="flex h-9 w-16 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f3f0e8] dark:border-white/[0.08] dark:bg-[#232325]">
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
                className="font-mono-spec w-full bg-transparent text-center text-sm font-medium text-[#1e293b] outline-none dark:text-[#ededed]"
              />
            </div>

            <button
              type="button"
              disabled={pageCount >= 20}
              aria-label="Increase number of survey pages"
              onClick={() => requestPageCount(pageCount + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors duration-150 hover:bg-[#e6e2d8] hover:text-[#1e293b] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {pendingDecrease !== null && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" strokeWidth={1.5} />
                <span>
                  Reducing to {pendingDecrease} {pendingDecrease === 1 ? 'page' : 'pages'} removes{' '}
                  {pageCount - pendingDecrease} edited question(s).
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPendingDecrease(null)}
                  className="rounded-md px-2.5 py-1 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = pendingDecrease;
                    setPendingDecrease(null);
                    setPageCount(target);
                    showToast(`Resized to ${target} page(s)`, 'info');
                  }}
                  className="rounded-md bg-amber-500 px-2.5 py-1 text-xs font-medium text-[#141415] transition-opacity duration-150 hover:opacity-90"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          <span className="block text-xs text-[#737373] dark:text-[#85858b]">Survey flow</span>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence initial={false}>
              {questions.map((q, idx) => {
                const isActive = previewPage.kind === 'question' && previewPage.questionId === q.id;
                return (
                  <motion.button
                    key={q.id}
                    type="button"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => {
                      setPreviewPage({ kind: 'question', questionId: q.id });
                      onSelectQuestion(q.id);
                    }}
                    className={clsx(
                      'inline-flex h-7 items-center gap-2 rounded-md border px-2.5 text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
                      isActive
                        ? 'border-[#2563eb]/40 bg-[#2563eb]/10 text-[#2563eb] dark:border-[#3b82f6]/40 dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]'
                        : 'border-black/[0.1] bg-[#f1eee6] text-[#475569] hover:border-black/[0.2] hover:text-[#1e293b] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed]',
                    )}
                  >
                    <span
                      className={clsx(
                        'h-1.5 w-1.5 rounded-full',
                        isActive
                          ? 'bg-[#2563eb] dark:bg-[#3b82f6]'
                          : 'bg-[#737373] dark:bg-[#85858b]',
                      )}
                    />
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
