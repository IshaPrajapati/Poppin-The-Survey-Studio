import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSurveyStore } from '../../store/useSurveyStore';
import { IntroductionSection } from './IntroductionSection';
import { QuestionEditor } from './QuestionEditor';
import { ThankYouEditor } from './ThankYouEditor';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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
    <div className="space-y-6">
      <IntroductionSection
        isOpen={introOpen}
        onToggle={() => setIntroOpen((o) => !o)}
        onSelectQuestion={handleSelectQuestionFromChip}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-medium text-[#737373] dark:text-[#85858b]">
            Question pages <span className="font-mono-spec">({questions.length})</span>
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
            className="text-xs font-medium text-[#2563eb] transition-colors duration-150 hover:underline dark:text-[#60a5fa]"
          >
            {questions.every((q) => openQuestionIds[q.id]) ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {questions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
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

      <ThankYouEditor isOpen={thankYouOpen} onToggle={() => setThankYouOpen((o) => !o)} />
    </div>
  );
}
