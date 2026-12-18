import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSurveyStore } from '../../store/useSurveyStore';
import { IntroductionSection } from './IntroductionSection';
import { QuestionEditor } from './QuestionEditor';
import { ThankYouEditor } from './ThankYouEditor';

export function ContentTab() {
  const questions = useSurveyStore((s) => s.questions);
  const thankYouEnabled = useSurveyStore((s) => s.thankYou.enabled);

  const [introOpen, setIntroOpen] = useState(true);
  const [openQuestionIds, setOpenQuestionIds] = useState<Record<string, boolean>>(() => {
    const firstId = questions[0]?.id;
    return firstId ? { [firstId]: true } : {};
  });
  const [thankYouOpen, setThankYouOpen] = useState(true);

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [id]: !(prev[id] ?? false) }));
  };

  const handleSelectQuestionFromChip = (id: string) => {
    setOpenQuestionIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-4">
      {/* A. Introduction Page */}
      <IntroductionSection
        isOpen={introOpen}
        onToggle={() => setIntroOpen((o) => !o)}
        onSelectQuestion={handleSelectQuestionFromChip}
      />

      {/* B. Question Pages */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Question Pages ({questions.length})
          </h2>
          <button
            type="button"
            onClick={() => {
              const allExpanded = questions.every((q) => openQuestionIds[q.id]);
              const next: Record<string, boolean> = {};
              questions.forEach((q) => {
                next[q.id] = !allExpanded;
              });
              setOpenQuestionIds(next);
            }}
            className="text-xs font-medium text-violet-600 hover:underline dark:text-violet-300"
          >
            {questions.every((q) => openQuestionIds[q.id]) ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {questions.map((question, index) => (
            <motion.div
              key={question.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <QuestionEditor
                question={question}
                index={index}
                allQuestions={questions}
                thankYouEnabled={thankYouEnabled}
                isOpen={openQuestionIds[question.id] ?? false}
                onToggle={() => toggleQuestion(question.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* C. Thank You Page */}
      <ThankYouEditor isOpen={thankYouOpen} onToggle={() => setThankYouOpen((o) => !o)} />
    </div>
  );
}
