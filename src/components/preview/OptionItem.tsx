import { useMemo } from 'react';
import { Check } from 'lucide-react';
import type { BoxStyle, OptionLayout, QuestionOption } from '../../types/survey';
import { boxStyleToCSS } from '../../utils/styleHelpers';

interface OptionItemProps {
  option: QuestionOption;
  index: number;
  selected: boolean;
  layout: OptionLayout;
  height: number;
  bulletSpacing: number;
  radius: number;
  selectedStyle: BoxStyle;
  unselectedStyle: BoxStyle;
  onSelect: () => void;
}

export function OptionItem({
  option,
  index,
  selected,
  layout,
  height,
  bulletSpacing,
  radius,
  selectedStyle,
  unselectedStyle,
  onSelect,
}: OptionItemProps) {
  const activeStyle = selected ? selectedStyle : unselectedStyle;
  const css = useMemo(() => boxStyleToCSS(activeStyle), [activeStyle]);

  const justifyContent =
    activeStyle.align === 'center'
      ? 'center'
      : activeStyle.align === 'right'
        ? 'flex-end'
        : 'flex-start';

  const renderIndicator = () => {
    if (layout === 'radio') {
      return (
        <span
          style={{
            borderColor: selected ? selectedStyle.borderColor : unselectedStyle.borderColor,
            marginRight: `${bulletSpacing}px`,
          }}
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150"
        >
          {selected && (
            <span
              style={{ backgroundColor: selectedStyle.borderColor }}
              className="h-2 w-2 rounded-full"
            />
          )}
        </span>
      );
    }

    if (layout === 'checkbox') {
      return (
        <span
          style={{
            borderColor: selected ? selectedStyle.borderColor : unselectedStyle.borderColor,
            backgroundColor: selected ? selectedStyle.borderColor : 'transparent',
            marginRight: `${bulletSpacing}px`,
          }}
          className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-2 transition-colors duration-150"
        >
          {selected && <Check className="h-3 w-3 text-white" strokeWidth={2.5} />}
        </span>
      );
    }

    return null;
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      style={{
        ...css,
        minHeight: `${height}px`,
        borderRadius: `${radius}px`,
        justifyContent,
      }}
      className="flex w-full cursor-pointer items-center px-3.5 py-2 transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-95 active:scale-[0.985]"
    >
      {renderIndicator()}
      <span
        style={{ textAlign: activeStyle.align }}
        className="min-w-0 flex-1 break-words leading-snug"
      >
        {option.label.trim() || `Option ${index + 1}`}
      </span>
    </button>
  );
}
