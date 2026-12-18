import { useMemo } from 'react';
import type { Question, Styling } from '../../types/survey';
import { buttonStyleToCSS, textStyleToCSS } from '../../utils/styleHelpers';
import { OptionItem } from './OptionItem';
import { CommentBox } from './CommentBox';

interface QuestionScreenProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  styling: Styling;
  selectedIds: string[];
  commentText: string;
  onToggleOption: (optionId: string) => void;
  onChangeComment: (text: string) => void;
  onSubmit: () => void;
}

export function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  styling,
  selectedIds,
  commentText,
  onToggleOption,
  onChangeComment,
  onSubmit,
}: QuestionScreenProps) {
  const titleCSS = useMemo(() => textStyleToCSS(styling.questionTitle), [styling.questionTitle]);
  const subtitleCSS = useMemo(
    () => textStyleToCSS(styling.questionSubtitle),
    [styling.questionSubtitle],
  );
  const ctaCSS = useMemo(() => buttonStyleToCSS(styling.cta), [styling.cta]);

  const canSubmit = selectedIds.length > 0;
  const isAlternative = styling.optionList.layout === 'alternative';

  const ctaWrapperJustify =
    styling.cta.align === 'center'
      ? 'justify-center'
      : styling.cta.align === 'right'
        ? 'justify-end'
        : 'justify-start';

  return (
    <div className="flex flex-col">
      {/* Page indicator */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <span
              key={i}
              style={{
                backgroundColor:
                  i === questionIndex ? styling.cta.backgroundColor : 'rgba(133, 133, 139, 0.3)',
              }}
              className={
                i === questionIndex
                  ? 'h-1.5 w-5 rounded-full transition-[width,background-color] duration-150'
                  : 'h-1.5 w-1.5 rounded-full transition-[width,background-color] duration-150'
              }
            />
          ))}
        </div>
        <span className="font-mono-spec text-[11px] font-medium text-[#737373]">
          {questionIndex + 1} / {totalQuestions}
        </span>
      </div>

      {/* Title & Subtitle */}
      <h4 style={titleCSS}>{question.title.trim() || 'Enter question title'}</h4>

      {(question.description.trim().length > 0 || question.title.trim().length === 0) && (
        <p style={subtitleCSS}>{question.description.trim() || 'Optional question description'}</p>
      )}

      {/* Options */}
      <div
        style={{ gap: `${styling.optionList.optionSpacing}px` }}
        className={isAlternative ? 'grid grid-cols-2' : 'flex flex-col'}
      >
        {question.options.map((opt, idx) => (
          <OptionItem
            key={opt.id}
            option={opt}
            index={idx}
            selected={selectedIds.includes(opt.id)}
            layout={styling.optionList.layout}
            height={styling.optionList.height}
            bulletSpacing={styling.optionList.bulletSpacing}
            radius={styling.optionList.radius}
            selectedStyle={styling.selectedOption}
            unselectedStyle={styling.unselectedOption}
            onSelect={() => onToggleOption(opt.id)}
          />
        ))}
      </div>

      {/* Optional Additional Comments */}
      {question.commentsEnabled && (
        <CommentBox value={commentText} onChange={onChangeComment} styleConfig={styling.comment} />
      )}

      {/* Submit / CTA Button */}
      <div className={`flex w-full ${ctaWrapperJustify}`}>
        <button
          type="button"
          disabled={!canSubmit}
          onClick={onSubmit}
          style={ctaCSS}
          className="cursor-pointer transition-[opacity,filter,transform] duration-150 hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {question.submitText.trim() || (questionIndex === totalQuestions - 1 ? 'Submit' : 'Next')}
        </button>
      </div>

      {!canSubmit && (
        <p className="mt-2 text-center text-[11px] text-[#737373]">Select an option to continue</p>
      )}
    </div>
  );
}
