import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, RotateCcw } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { cornerRadiusToCSS } from '../../utils/styleHelpers';
import { resolveNextScreen } from '../../utils/logic';
import { PhoneFrame } from './PhoneFrame';
import { PreviewBackdrop } from './PreviewBackdrop';
import { CrossButton } from './CrossButton';
import { QuestionScreen } from './QuestionScreen';
import { ThankYouScreen } from './ThankYouScreen';
import { PreviewControls } from './PreviewControls';
import SpotlightCard from '../reactbits/SpotlightCard';
import ClickSpark from '../reactbits/ClickSpark';
import CountUp from '../reactbits/CountUp';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function SurveyPreview() {
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);
  const previewPage = useSurveyStore((s) => s.ui.previewPage);
  const deviceSize = useSurveyStore((s) => s.ui.deviceSize);
  const fauxAppTheme = useSurveyStore((s) => s.ui.fauxAppTheme);
  const builderTheme = useSurveyStore((s) => s.ui.theme);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const recordPreviewResponse = useSurveyStore((s) => s.recordPreviewResponse);

  const delaySeconds = styling.appearance.delaySeconds;

  const [isOpen, setIsOpen] = useState(true);
  const [countdown, setCountdown] = useState(() => delaySeconds);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [comments, setComments] = useState<Record<string, string>>({});
  const [sessionStartMs, setSessionStartMs] = useState(() => Date.now());
  const [sessionRecorded, setSessionRecorded] = useState(false);
  const [usedLogicInSession, setUsedLogicInSession] = useState(false);

  const effectiveCountdown = delaySeconds > 0 ? countdown : 0;

  useEffect(() => {
    if (effectiveCountdown <= 0) return;
    const timer = window.setTimeout(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [effectiveCountdown]);

  const handleReplay = useCallback(() => {
    setAnswers({});
    setComments({});
    setSessionStartMs(Date.now());
    setSessionRecorded(false);
    setUsedLogicInSession(false);
    setIsOpen(true);
    setCountdown(delaySeconds);
    const firstId = questions[0]?.id ?? '';
    setPreviewPage({ kind: 'question', questionId: firstId });
  }, [delaySeconds, questions, setPreviewPage]);

  const handleRestartImmediate = useCallback(() => {
    setAnswers({});
    setComments({});
    setSessionStartMs(Date.now());
    setSessionRecorded(false);
    setUsedLogicInSession(false);
    setCountdown(0);
    setIsOpen(true);
    const firstId = questions[0]?.id ?? '';
    setPreviewPage({ kind: 'question', questionId: firstId });
  }, [questions, setPreviewPage]);

  const commitSessionResponse = useCallback(
    (
      completed: boolean,
      latestAnswers: Record<string, string[]>,
      latestComments: Record<string, string>,
      logicHit: boolean,
    ) => {
      if (sessionRecorded) return;
      const answerRecords = Object.entries(latestAnswers)
        .filter(([, optIds]) => optIds.length > 0)
        .map(([questionId, optionIds]) => ({
          questionId,
          optionIds,
          comment: latestComments[questionId]?.trim() || undefined,
        }));
      if (answerRecords.length === 0 && !completed) return;
      const elapsedSec = Math.max(1, Math.round((Date.now() - sessionStartMs) / 1000));
      recordPreviewResponse({
        durationSeconds: elapsedSec,
        completed,
        logicTriggered: logicHit,
        deviceSize,
        answers: answerRecords,
      });
      setSessionRecorded(true);
    },
    [deviceSize, recordPreviewResponse, sessionRecorded, sessionStartMs],
  );

  const currentQuestionIndex = useMemo(() => {
    if (previewPage.kind !== 'question') return -1;
    return questions.findIndex((q) => q.id === previewPage.questionId);
  }, [previewPage, questions]);

  const activeQuestion = currentQuestionIndex >= 0 ? questions[currentQuestionIndex] : questions[0];

  const cardRadius = useMemo(
    () => cornerRadiusToCSS(styling.appearance.radius),
    [styling.appearance.radius],
  );

  const isMultiSelect = styling.optionList.layout === 'checkbox';

  const handleToggleOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => {
      const existing = prev[questionId] ?? [];
      if (isMultiSelect) {
        const next = existing.includes(optionId)
          ? existing.filter((id) => id !== optionId)
          : [...existing, optionId];
        return { ...prev, [questionId]: next };
      }
      return { ...prev, [questionId]: [optionId] };
    });
  };

  const handleSubmitQuestion = () => {
    if (!activeQuestion) return;
    const selectedIds = answers[activeQuestion.id] ?? [];
    const matchedRule = activeQuestion.logic.some((r) => selectedIds.includes(r.optionId));
    const nextLogicHit = usedLogicInSession || matchedRule;
    if (matchedRule) {
      setUsedLogicInSession(true);
    }
    const nextScreen = resolveNextScreen(activeQuestion, selectedIds, questions, thankYou.enabled);
    if (nextScreen.kind === 'thankyou') {
      commitSessionResponse(true, answers, comments, nextLogicHit);
      setPreviewPage(nextScreen);
    } else if (nextScreen.kind === 'ended') {
      commitSessionResponse(true, answers, comments, nextLogicHit);
      setPreviewPage({ kind: 'ended' });
      setIsOpen(false);
    } else {
      setPreviewPage(nextScreen);
    }
  };

  const handleCloseSurvey = () => {
    if (previewPage.kind === 'question') {
      commitSessionResponse(false, answers, comments, usedLogicInSession);
    }
    setIsOpen(false);
  };

  const showSurveyCard = isOpen && effectiveCountdown === 0 && previewPage.kind !== 'ended';

  const answeredCount = useMemo(
    () => Object.values(answers).filter((list) => list.length > 0).length,
    [answers],
  );

  const liveRouteLabel = useMemo(() => {
    if (previewPage.kind === 'thankyou') return 'Thank you screen';
    if (previewPage.kind === 'ended') return 'Ended';
    if (!activeQuestion) return 'Ready';
    const selectedIds = answers[activeQuestion.id] ?? [];
    if (selectedIds.length === 0) return 'Awaiting choice';
    const matchedRule = activeQuestion.logic.find((r) => selectedIds.includes(r.optionId));
    const resolved = resolveNextScreen(activeQuestion, selectedIds, questions, thankYou.enabled);
    const prefix = matchedRule ? 'Rule' : 'Next';
    if (resolved.kind === 'thankyou') return `${prefix} → Thank you`;
    if (resolved.kind === 'ended') return `${prefix} → End`;
    const nextIdx = questions.findIndex((q) => q.id === resolved.questionId);
    return nextIdx >= 0 ? `${prefix} → Q${nextIdx + 1}` : 'Ready';
  }, [previewPage, activeQuestion, answers, questions, thankYou.enabled]);

  return (
    <SpotlightCard
      theme={builderTheme}
      intensity={0.07}
      borderGlow={0.32}
      spotlightSize={300}
      softness={0.8}
      className="!rounded-2xl !p-4 sm:!p-5 w-full max-w-[440px] flex flex-col items-center"
    >
      <PreviewControls onReplay={handleReplay} />

      <PhoneFrame deviceSize={deviceSize} fauxAppTheme={fauxAppTheme}>
        <PreviewBackdrop
          fauxAppTheme={fauxAppTheme}
          backdropColor={styling.appearance.backdropColor}
          backdropOpacity={styling.appearance.backdropOpacity}
          overlayVisible={showSurveyCard}
        />

        {/* Delay Countdown Chip */}
        <AnimatePresence>
          {effectiveCountdown > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="font-mono-spec absolute left-1/2 top-6 z-30 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#19191b] px-3.5 py-2 text-xs font-medium text-[#ededed] shadow-lg"
            >
              <Clock className="h-3.5 w-3.5 text-[#3b82f6]" strokeWidth={1.5} />
              <span>Appears in {String(effectiveCountdown).padStart(2, '0')}s</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Closed / Ended Re-open Pill */}
        <AnimatePresence>
          {!showSurveyCard && effectiveCountdown === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="absolute inset-x-0 bottom-12 z-30 flex flex-col items-center gap-2 px-6"
            >
              {previewPage.kind === 'ended' && (
                <div className="rounded-lg border border-white/[0.1] bg-[#19191b] px-3 py-1.5 text-xs font-medium text-[#ededed] shadow-md">
                  Survey ended
                </div>
              )}
              <button
                type="button"
                onClick={handleRestartImmediate}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#171717] px-4 text-xs font-medium text-white shadow-md transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Re-open survey</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Survey Modal / Bottom Sheet Card */}
        <div className="relative z-20 flex h-full w-full items-end justify-center p-4 pb-6">
          <AnimatePresence>
            {showSurveyCard && (
              <motion.div
                key="survey-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                style={{
                  backgroundColor: styling.appearance.backgroundColor,
                  borderRadius: cardRadius,
                }}
                className="relative max-h-[86%] w-full overflow-y-auto shadow-[0_16px_40px_rgba(0,0,0,0.3)]"
              >
                <ClickSpark
                  sparkColor={styling.cta.backgroundColor || '#2563EB'}
                  sparkSize={10}
                  sparkRadius={22}
                  sparkCount={7}
                  duration={380}
                >
                  {styling.cross.enabled && (
                    <div className="flex justify-end">
                      <CrossButton config={styling.cross} onClose={handleCloseSurvey} />
                    </div>
                  )}

                  <div className="px-5 pb-5 pt-2">
                    <AnimatePresence mode="wait">
                      {previewPage.kind === 'thankyou' && thankYou.enabled ? (
                        <motion.div
                          key="thankyou-screen"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.16, ease: EASE_OUT }}
                        >
                          <ThankYouScreen
                            content={thankYou}
                            styling={styling}
                            onClose={() => setIsOpen(false)}
                            onRestart={handleRestartImmediate}
                          />
                        </motion.div>
                      ) : (
                        activeQuestion && (
                          <motion.div
                            key={activeQuestion.id}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.16, ease: EASE_OUT }}
                          >
                            <QuestionScreen
                              question={activeQuestion}
                              questionIndex={Math.max(0, currentQuestionIndex)}
                              totalQuestions={questions.length}
                              styling={styling}
                              selectedIds={answers[activeQuestion.id] ?? []}
                              commentText={comments[activeQuestion.id] ?? ''}
                              onToggleOption={(optId) =>
                                handleToggleOption(activeQuestion.id, optId)
                              }
                              onChangeComment={(txt) =>
                                setComments((prev) => ({
                                  ...prev,
                                  [activeQuestion.id]: txt,
                                }))
                              }
                              onSubmit={handleSubmitQuestion}
                            />
                          </motion.div>
                        )
                      )}
                    </AnimatePresence>
                  </div>
                </ClickSpark>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </PhoneFrame>

      {/* Live Session Telemetry Strip */}
      <div className="mt-4 grid w-full max-w-[390px] grid-cols-3 divide-x divide-black/[0.08] rounded-xl border border-black/[0.08] bg-[#fafafa] text-center dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#141415]">
        <div className="px-2 py-2">
          <span className="block text-[11px] text-[#737373] dark:text-[#85858b]">Answered</span>
          <span className="font-mono-spec text-xs font-medium text-[#171717] dark:text-[#ededed]">
            <CountUp to={answeredCount} mode="roll" duration={0.35} trigger="load" /> /{' '}
            {questions.length}
          </span>
        </div>
        <div className="px-2 py-2">
          <span className="block text-[11px] text-[#737373] dark:text-[#85858b]">Next route</span>
          <span className="font-mono-spec block truncate text-xs font-medium text-[#2563eb] dark:text-[#60a5fa]">
            {liveRouteLabel}
          </span>
        </div>
        <div className="px-2 py-2">
          <span className="block text-[11px] text-[#737373] dark:text-[#85858b]">Delay</span>
          <span className="font-mono-spec text-xs font-medium text-[#171717] dark:text-[#ededed]">
            {String(delaySeconds).padStart(2, '0')}s
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}
