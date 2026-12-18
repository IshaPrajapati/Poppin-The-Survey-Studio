import { useMemo } from 'react';
import type { BoxStyle } from '../../types/survey';
import { boxStyleToCSS } from '../../utils/styleHelpers';

interface CommentBoxProps {
  value: string;
  onChange: (value: string) => void;
  styleConfig: BoxStyle;
}

export function CommentBox({ value, onChange, styleConfig }: CommentBoxProps) {
  const css = useMemo(() => boxStyleToCSS(styleConfig), [styleConfig]);

  return (
    <div className="mt-3">
      <textarea
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Additional comments"
        style={css}
        className="w-full resize-none rounded-lg px-3 py-2 outline-none transition-[border-color] duration-150 placeholder:opacity-55 focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  );
}
