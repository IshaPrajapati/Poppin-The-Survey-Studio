import { AnimatePresence, motion } from 'motion/react';
import { GitBranch, Plus, Trash2 } from 'lucide-react';
import type { LogicRule, Question } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';

interface LogicEditorProps {
  question: Question;
  allQuestions: Question[];
  thankYouEnabled: boolean;
}

export function LogicEditor({ question, allQuestions, thankYouEnabled }: LogicEditorProps) {
  const addLogicRule = useSurveyStore((s) => s.addLogicRule);
  const updateLogicRule = useSurveyStore((s) => s.updateLogicRule);
  const removeLogicRule = useSurveyStore((s) => s.removeLogicRule);

  const otherQuestions = allQuestions.filter((q) => q.id !== question.id);

  return (
    <div className="space-y-3 rounded-lg border border-black/[0.1] bg-[#f3f0e8] p-3 dark:border-white/[0.08] dark:bg-[#141415]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
          <span className="text-xs font-medium text-[#171717] dark:text-[#ededed]">
            Conditional logic
          </span>
        </div>
        <button
          type="button"
          onClick={() => addLogicRule(question.id)}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-black/[0.1] bg-[#faf8f3] px-2.5 text-xs font-medium text-[#1e293b] transition-colors duration-150 hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:hover:bg-white/[0.08] active:scale-[0.98]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Add condition</span>
        </button>
      </div>

      {question.logic.length === 0 ? (
        <p className="text-xs text-[#737373] dark:text-[#85858b]">
          No rules configured. Submit proceeds to the next page in order.
        </p>
      ) : (
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {question.logic.map((rule) => (
              <motion.div
                key={rule.id}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-black/[0.1] bg-[#faf8f3] p-2 text-xs dark:border-white/[0.08] dark:bg-[#19191b]"
              >
                <span className="text-[#737373] dark:text-[#85858b]">If answer is</span>

                <select
                  aria-label="Condition answer option"
                  value={rule.optionId}
                  onChange={(e) =>
                    updateLogicRule(question.id, rule.id, { optionId: e.target.value })
                  }
                  className="h-8 w-full truncate rounded-md border border-black/[0.1] bg-[#f3f0e8] px-2 text-xs font-medium text-[#1e293b] outline-none focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:focus:border-[#3b82f6] sm:w-auto sm:max-w-[164px]"
                >
                  {question.options.map((opt, idx) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label.trim() || `Option ${idx + 1}`}
                    </option>
                  ))}
                </select>

                <span className="text-[#737373] dark:text-[#85858b]">&rarr;</span>

                <select
                  aria-label="Condition action"
                  value={
                    rule.action === 'goto' && rule.targetQuestionId
                      ? `goto:${rule.targetQuestionId}`
                      : rule.action
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.startsWith('goto:')) {
                      const targetId = val.slice(5);
                      updateLogicRule(question.id, rule.id, {
                        action: 'goto',
                        targetQuestionId: targetId,
                      });
                    } else {
                      updateLogicRule(question.id, rule.id, {
                        action: val as LogicRule['action'],
                        targetQuestionId: undefined,
                      });
                    }
                  }}
                  className="h-8 min-w-[140px] flex-1 rounded-md border border-black/[0.1] bg-[#f3f0e8] px-2 text-xs font-medium text-[#1e293b] outline-none focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:focus:border-[#3b82f6]"
                >
                  {otherQuestions.map((targetQ) => {
                    const idx = allQuestions.findIndex((q) => q.id === targetQ.id);
                    return (
                      <option key={targetQ.id} value={`goto:${targetQ.id}`}>
                        Go to Question {idx + 1}
                      </option>
                    );
                  })}
                  <option value="thankyou" disabled={!thankYouEnabled}>
                    {thankYouEnabled ? 'Go to Thank You' : 'Go to Thank You (disabled)'}
                  </option>
                  <option value="end">End survey</option>
                </select>

                <button
                  type="button"
                  aria-label="Delete condition"
                  onClick={() => removeLogicRule(question.id, rule.id)}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-[#737373] transition-colors duration-150 hover:text-[#dc2626] dark:text-[#85858b] dark:hover:text-[#e5484d] active:scale-[0.97]"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
