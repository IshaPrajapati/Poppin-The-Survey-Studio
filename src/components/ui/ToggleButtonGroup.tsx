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
  label = 'Font Style',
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
      'flex h-9 flex-1 items-center justify-center rounded-lg border text-xs font-medium transition active:scale-95',
      active
        ? 'border-violet-500/60 bg-violet-500/15 text-violet-700 dark:text-violet-300'
        : 'border-slate-200 bg-white/80 text-slate-600 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]',
    );

  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
      <div className="flex items-center gap-1.5">
        {showBold && onToggleBold && (
          <button
            type="button"
            aria-pressed={bold}
            aria-label="Bold"
            onClick={onToggleBold}
            className={btnClass(bold)}
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
        )}
        <button
          type="button"
          aria-pressed={italic}
          aria-label="Italic"
          onClick={onToggleItalic}
          className={btnClass(italic)}
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        {showUnderline && onToggleUnderline && (
          <button
            type="button"
            aria-pressed={underline}
            aria-label="Underline"
            onClick={onToggleUnderline}
            className={btnClass(underline)}
          >
            <Underline className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
