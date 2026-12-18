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
        <span className="text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
          Answer options <span className="font-mono-spec">({options.length})</span>
        </span>
        <span className="text-xs text-[#737373] dark:text-[#85858b]">Min 2</span>
      </div>

      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {options.map((opt, idx) => (
            <motion.div
              key={opt.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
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
                'group flex h-9 items-center gap-2 rounded-lg border border-black/[0.1] bg-[#f3f0e8] px-2.5 transition-[border-color,opacity,background-color] duration-150 hover:bg-[#faf8f3] dark:border-white/[0.08] dark:bg-[#232325] dark:hover:bg-[#232325]',
                dragIndex === idx && 'opacity-50 ring-1 ring-[#3b82f6]',
              )}
            >
              <span
                title="Drag to reorder"
                className="cursor-grab text-[#737373] opacity-60 transition-opacity duration-150 group-hover:opacity-100 active:cursor-grabbing dark:text-[#85858b]"
              >
                <GripVertical className="h-4 w-4" strokeWidth={1.5} />
              </span>

              <span className="font-mono-spec w-5 shrink-0 text-center text-xs text-[#737373] dark:text-[#85858b]">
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
                className="w-full min-w-0 bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#737373] dark:text-[#ededed] dark:placeholder:text-[#85858b]"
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
                  'flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150',
                  canDelete
                    ? 'text-[#737373] hover:text-[#dc2626] dark:text-[#85858b] dark:hover:text-[#e5484d] active:scale-[0.97]'
                    : 'cursor-not-allowed text-[#a1a1aa] opacity-35 dark:text-[#52525b]',
                )}
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-black/[0.14] bg-transparent text-xs font-medium text-[#525252] transition-colors duration-150 hover:border-[#2563eb]/50 hover:text-[#2563eb] dark:border-white/[0.12] dark:text-[#a1a1a6] dark:hover:border-[#3b82f6]/50 dark:hover:text-[#60a5fa] active:scale-[0.99]"
      >
        <Plus className="h-4 w-4" strokeWidth={1.5} />
        <span>Add option</span>
      </button>
    </div>
  );
}
