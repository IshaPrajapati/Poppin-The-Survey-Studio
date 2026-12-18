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
      icon={<HelpCircle className="h-4 w-4" />}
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
          label="Question Title"
          value={question.title}
          onChange={(val) => updateQuestion(question.id, { title: val })}
          placeholder="Ask your question..."
          onFocus={syncPreview}
        />

        <TextAreaField
          label="Question Description"
          value={question.description}
          onChange={(val) => updateQuestion(question.id, { description: val })}
          placeholder="Optional helpful context or instructions"
          rows={2}
          onFocus={syncPreview}
        />

        <OptionsEditor questionId={question.id} options={question.options} />

        <div className="rounded-xl border border-slate-200/80 bg-white/60 px-3 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.02]">
          <ToggleSwitch
            label="Additional Comments"
            description="Show an open-ended comments box below the options"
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
          label="Submit Button Text"
          value={question.submitText}
          onChange={(val) => updateQuestion(question.id, { submitText: val })}
          placeholder={index === allQuestions.length - 1 ? 'Submit' : 'Next'}
          onFocus={syncPreview}
        />
      </div>
    </Section>
  );
}
