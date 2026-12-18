import { AnimatePresence, motion } from 'framer-motion';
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
    <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <GitBranch className="h-3.5 w-3.5 text-violet-500" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Conditional Logic
          </span>
        </div>
        <button
          type="button"
          onClick={() => addLogicRule(question.id)}
          className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2.5 py-1 text-[11px] font-semibold text-violet-600 transition hover:bg-violet-500/25 dark:text-violet-300 active:scale-95"
        >
          <Plus className="h-3 w-3" />
          <span>Add Condition</span>
        </button>
      </div>

      {question.logic.length === 0 ? (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          No branching rules yet. By default, clicking submit proceeds sequentially.
        </p>
      ) : (
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {question.logic.map((rule) => (
              <motion.div
                key={rule.id}
                layout
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white/90 p-2 text-xs dark:border-white/[0.08] dark:bg-[#14192B]"
              >
                <span className="font-medium text-slate-500 dark:text-slate-400">If answer is</span>

                <select
                  aria-label="Condition answer option"
                  value={rule.optionId}
                  onChange={(e) =>
                    updateLogicRule(question.id, rule.id, { optionId: e.target.value })
                  }
                  className="max-w-[160px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-800 outline-none focus:border-violet-500 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-100"
                >
                  {question.options.map((opt, idx) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label.trim() || `Option ${idx + 1}`}
                    </option>
                  ))}
                </select>

                <span className="font-medium text-slate-500 dark:text-slate-400">→</span>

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
                  className="flex-1 min-w-[140px] rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-800 outline-none focus:border-violet-500 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-100"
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
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-500 active:scale-95"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
