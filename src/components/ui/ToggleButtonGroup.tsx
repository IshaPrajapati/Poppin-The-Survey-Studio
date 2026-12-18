import { Bold, Italic, Underline } from 'lucide-react';
import clsx from 'clsx';

interface ToggleButtonGroupProps {
  label?: string;
  bold?: boolean;
  italic: boolean;
  underline?: boolean;
  onToggleBold?: () => void;
  onToggleItalic: () => void;
  onToggleUnderline?: () => void;
  showBold?: boolean;
  showUnderline?: boolean;
}

export function ToggleButtonGroup({
  label = 'Font style',
  bold = false,
  italic,
  underline = false,
  onToggleBold,
  onToggleItalic,
  onToggleUnderline,
  showBold = true,
  showUnderline = true,
}: ToggleButtonGroupProps) {
  const btnClass = (active: boolean) =>
    clsx(
      'flex h-9 flex-1 items-center justify-center rounded-lg border text-xs font-medium transition-colors duration-150 active:scale-[0.98]',
      active
        ? 'border-[#2563eb]/50 bg-[#2563eb]/10 text-[#2563eb] dark:border-[#3b82f6]/50 dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]'
        : 'border-black/[0.1] bg-[#f1eee6] text-[#475569] hover:bg-[#e6e2d8] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed]',
    );

  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">{label}</span>
      <div className="flex items-center gap-1.5">
        {showBold && onToggleBold && (
          <button
            type="button"
            aria-pressed={bold}
            aria-label="Bold"
            onClick={onToggleBold}
            className={btnClass(bold)}
          >
            <Bold className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
        <button
          type="button"
          aria-pressed={italic}
          aria-label="Italic"
          onClick={onToggleItalic}
          className={btnClass(italic)}
        >
          <Italic className="h-4 w-4" strokeWidth={1.5} />
        </button>
        {showUnderline && onToggleUnderline && (
          <button
            type="button"
            aria-pressed={underline}
            aria-label="Underline"
            onClick={onToggleUnderline}
            className={btnClass(underline)}
          >
            <Underline className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </div>
  );
}
