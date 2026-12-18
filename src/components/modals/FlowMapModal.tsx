import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, GitBranch, HelpCircle, OctagonX, X } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';

interface FlowMapModalProps {
  open: boolean;
  onClose: () => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function FlowMapModal({ open, onClose }: FlowMapModalProps) {
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const previewPage = useSurveyStore((s) => s.ui.previewPage);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const setActiveQuestionId = useSurveyStore((s) => s.setActiveQuestionId);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const describeTarget = (action: 'goto' | 'thankyou' | 'end', targetId?: string) => {
    if (action === 'end') return 'End survey';
    if (action === 'thankyou') return thankYou.enabled ? 'Thank you page' : 'End survey';
    const targetIdx = questions.findIndex((q) => q.id === targetId);
    return targetIdx >= 0 ? `Question ${targetIdx + 1}` : 'Next question';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Campaign flow map"
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-black/[0.12] bg-[#faf8f3] shadow-2xl dark:border-white/[0.1] dark:bg-[#19191b]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.1] bg-[#f4f1ea] px-5 py-3.5 dark:border-white/[0.08] dark:bg-transparent">
              <div className="flex items-center gap-2.5">
                <GitBranch
                  className="h-4 w-4 text-[#2563eb] dark:text-[#3b82f6]"
                  strokeWidth={1.5}
                />
                <div>
                  <h2 className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                    Campaign branching map
                  </h2>
                  <p className="text-xs text-[#737373] dark:text-[#85858b]">
                    Click any screen node to jump the live preview
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close flow map"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] text-[#525252] transition-colors hover:bg-[#f4f4f5] hover:text-[#171717] dark:border-white/[0.08] dark:text-[#a1a1a6] dark:hover:bg-[#232325] dark:hover:text-[#ededed]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5">
              <div className="space-y-4">
                {questions.map((q, idx) => {
                  const isActive =
                    previewPage.kind === 'question' && previewPage.questionId === q.id;
                  const nextLabel =
                    idx < questions.length - 1
                      ? `Question ${idx + 2}`
                      : thankYou.enabled
                        ? 'Thank you page'
                        : 'End survey';

                  return (
                    <div key={q.id} className="relative">
                      <div
                        className={clsx(
                          'rounded-xl border p-4 transition-colors duration-150',
                          isActive
                            ? 'border-[#2563eb]/50 bg-[#2563eb]/5 dark:border-[#3b82f6]/50 dark:bg-[#3b82f6]/10'
                            : 'border-black/[0.1] bg-[#f3f0e8] dark:border-white/[0.08] dark:bg-[#141415]',
                        )}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setPreviewPage({ kind: 'question', questionId: q.id });
                              setActiveQuestionId(q.id);
                              onClose();
                            }}
                            className="flex items-start gap-2.5 text-left"
                          >
                            <HelpCircle
                              className={clsx(
                                'mt-0.5 h-4 w-4 shrink-0',
                                isActive
                                  ? 'text-[#2563eb] dark:text-[#3b82f6]'
                                  : 'text-[#737373] dark:text-[#85858b]',
                              )}
                              strokeWidth={1.5}
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono-spec text-xs font-medium text-[#737373] dark:text-[#85858b]">
                                  Q{idx + 1}
                                </span>
                                <span className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                                  {q.title.trim() || 'Untitled question'}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-[#737373] dark:text-[#85858b]">
                                {q.options.length} options
                                {q.commentsEnabled ? ' · Comments enabled' : ''}
                              </p>
                            </div>
                          </button>

                          <span className="font-mono-spec inline-flex items-center gap-1.5 rounded-md border border-black/[0.1] bg-[#faf8f3] px-2.5 py-1 text-xs text-[#475569] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6]">
                            <span>Default</span>
                            <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                            <span className="font-medium text-[#171717] dark:text-[#ededed]">
                              {nextLabel}
                            </span>
                          </span>
                        </div>

                        {/* Branching Rules */}
                        {q.logic.length > 0 && (
                          <div className="mt-3 space-y-1.5 border-t border-black/[0.06] pt-3 dark:border-white/[0.06]">
                            {q.logic.map((rule) => {
                              const opt = q.options.find((o) => o.id === rule.optionId);
                              return (
                                <div
                                  key={rule.id}
                                  className="flex flex-wrap items-center gap-2 text-xs"
                                >
                                  <span className="rounded-md border border-[#2563eb]/30 bg-[#2563eb]/10 px-2 py-0.5 font-medium text-[#2563eb] dark:border-[#3b82f6]/30 dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]">
                                    If &ldquo;{opt?.label.trim() || 'Option'}&rdquo;
                                  </span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 text-[#737373] dark:text-[#85858b]"
                                    strokeWidth={1.5}
                                  />
                                  <span className="font-medium text-[#171717] dark:text-[#ededed]">
                                    {describeTarget(rule.action, rule.targetQuestionId)}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Terminal Node */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    disabled={!thankYou.enabled}
                    onClick={() => {
                      if (!thankYou.enabled) return;
                      setPreviewPage({ kind: 'thankyou' });
                      onClose();
                    }}
                    className={clsx(
                      'flex items-center justify-between rounded-xl border p-4 text-left transition-colors duration-150',
                      !thankYou.enabled
                        ? 'cursor-not-allowed border-dashed border-black/[0.08] opacity-45 dark:border-white/[0.08]'
                        : previewPage.kind === 'thankyou'
                          ? 'border-[#16a34a]/50 bg-[#16a34a]/8 dark:border-[#4cc38a]/50 dark:bg-[#4cc38a]/10'
                          : 'border-black/[0.1] bg-[#f3f0e8] hover:border-black/[0.2] dark:border-white/[0.08] dark:bg-[#141415]',
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-[#16a34a] dark:text-[#4cc38a]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                          Thank you page
                        </p>
                        <p className="text-xs text-[#737373] dark:text-[#85858b]">
                          {thankYou.enabled ? `Redirect: ${thankYou.redirect.type}` : 'Disabled'}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-2.5 rounded-xl border border-black/[0.1] bg-[#f3f0e8] p-4 dark:border-white/[0.08] dark:bg-[#141415]">
                    <OctagonX
                      className="h-4 w-4 text-[#737373] dark:text-[#85858b]"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                        End survey
                      </p>
                      <p className="text-xs text-[#737373] dark:text-[#85858b]">
                        Dismisses modal and logs completion
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
