import { HelpCircle } from 'lucide-react';
import type { Question } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { Section } from '../ui/Section';
import { TextField } from '../ui/TextField';
import { TextAreaField } from '../ui/TextAreaField';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { OptionsEditor } from './OptionsEditor';
import { LogicEditor } from './LogicEditor';

interface QuestionEditorProps {
  question: Question;
  index: number;
  allQuestions: Question[];
  thankYouEnabled: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export function QuestionEditor({
  question,
  index,
  allQuestions,
  thankYouEnabled,
  isOpen,
  onToggle,
}: QuestionEditorProps) {
  const activeQuestionId = useSurveyStore((s) => s.ui.activeQuestionId);
  const updateQuestion = useSurveyStore((s) => s.updateQuestion);
  const toggleComments = useSurveyStore((s) => s.toggleComments);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const setActiveQuestionId = useSurveyStore((s) => s.setActiveQuestionId);

  const syncPreview = () => {
    setActiveQuestionId(question.id);
    setPreviewPage({ kind: 'question', questionId: question.id });
  };

  return (
    <Section
      title={`Question ${index + 1}`}
      subtitle={question.title.trim() || 'Untitled question'}
      icon={<HelpCircle className="h-4 w-4" strokeWidth={1.5} />}
      badge={`${question.options.length} opts`}
      isOpen={isOpen}
      active={activeQuestionId === question.id}
      onToggle={() => {
        onToggle();
        syncPreview();
      }}
    >
      <div className="space-y-4" onFocus={syncPreview}>
        <TextField
          label="Question title"
          value={question.title}
          onChange={(val) => updateQuestion(question.id, { title: val })}
          placeholder="Enter question title"
          onFocus={syncPreview}
        />

        <TextAreaField
          label="Question description"
          value={question.description}
          onChange={(val) => updateQuestion(question.id, { description: val })}
          placeholder="Optional context"
          rows={2}
          onFocus={syncPreview}
        />

        <OptionsEditor questionId={question.id} options={question.options} />

        <div className="rounded-lg border border-black/[0.08] bg-[#fafafa] px-3 py-2.5 dark:border-white/[0.08] dark:bg-[#141415]">
          <ToggleSwitch
            label="Additional comments"
            description="Show an open-ended comments field below options"
            checked={question.commentsEnabled}
            onChange={(checked) => toggleComments(question.id, checked)}
          />
        </div>

        <LogicEditor
          question={question}
          allQuestions={allQuestions}
          thankYouEnabled={thankYouEnabled}
        />

        <TextField
          label="Button text"
          value={question.submitText}
          onChange={(val) => updateQuestion(question.id, { submitText: val })}
          placeholder={index === allQuestions.length - 1 ? 'Submit' : 'Next'}
          onFocus={syncPreview}
        />
      </div>
    </Section>
  );
}
