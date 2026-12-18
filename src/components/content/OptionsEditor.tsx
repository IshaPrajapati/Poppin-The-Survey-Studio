import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GripVertical, Plus, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import type { QuestionOption } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';

interface OptionsEditorProps {
  questionId: string;
  options: QuestionOption[];
}

export function OptionsEditor({ questionId, options }: OptionsEditorProps) {
  const addOption = useSurveyStore((s) => s.addOption);
  const removeOption = useSurveyStore((s) => s.removeOption);
  const updateOption = useSurveyStore((s) => s.updateOption);
  const reorderOptions = useSurveyStore((s) => s.reorderOptions);

  const [focusId, setFocusId] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    if (focusId && inputRefs.current[focusId]) {
      inputRefs.current[focusId]?.focus();
      inputRefs.current[focusId]?.select();
      setFocusId(null);
    }
  }, [focusId, options]);

  const canDelete = options.length > 2;

  const handleAdd = () => {
    const newId = addOption(questionId);
    if (newId) {
      setFocusId(newId);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          Answer Options ({options.length})
        </span>
        <span className="text-[11px] text-slate-400">Min 2 options</span>
      </div>

      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {options.map((opt, idx) => (
            <motion.div
              key={opt.id}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.16 }}
              draggable
              onDragStart={() => setDragIndex(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIndex !== null && dragIndex !== idx) {
                  reorderOptions(questionId, dragIndex, idx);
                }
                setDragIndex(null);
              }}
              onDragEnd={() => setDragIndex(null)}
              className={clsx(
                'group flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-2.5 py-1.5 transition dark:border-white/[0.08] dark:bg-white/[0.03]',
                dragIndex === idx && 'opacity-50 ring-2 ring-violet-500/40',
              )}
            >
              <span
                title="Drag to reorder"
                className="cursor-grab text-slate-400 opacity-60 transition group-hover:opacity-100 active:cursor-grabbing"
              >
                <GripVertical className="h-4 w-4" />
              </span>

              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500 dark:bg-white/[0.08] dark:text-slate-300">
                {idx + 1}
              </span>

              <input
                ref={(el) => {
                  inputRefs.current[opt.id] = el;
                }}
                type="text"
                value={opt.label}
                aria-label={`Option ${idx + 1}`}
                placeholder={`Option ${idx + 1}`}
                onChange={(e) => updateOption(questionId, opt.id, e.target.value)}
                className="w-full min-w-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
              />

              <button
                type="button"
                disabled={!canDelete}
                onClick={() => removeOption(questionId, opt.id)}
                title={canDelete ? `Delete option ${idx + 1}` : 'Minimum 2 options required'}
                aria-label={
                  canDelete
                    ? `Delete option ${idx + 1}`
                    : 'Cannot delete: minimum 2 options required'
                }
                className={clsx(
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition',
                  canDelete
                    ? 'text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 active:scale-95'
                    : 'cursor-not-allowed text-slate-300 opacity-40 dark:text-slate-600',
                )}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-violet-500/40 bg-violet-500/5 py-2 text-xs font-semibold text-violet-600 transition hover:border-violet-500 hover:bg-violet-500/10 dark:text-violet-300 active:scale-[0.99]"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>Add Option</span>
      </button>
    </div>
  );
}
