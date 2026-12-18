import clsx from 'clsx';

interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({ label, description, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      {label ? (
        <div className="min-w-0">
          <span className="block text-xs font-medium text-[#171717] dark:text-[#ededed]">
            {label}
          </span>
          {description && (
            <span className="block text-xs text-[#737373] dark:text-[#85858b]">{description}</span>
          )}
        </div>
      ) : null}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label || 'Toggle'}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50',
          checked ? 'bg-[#2563eb] dark:bg-[#3b82f6]' : 'bg-[#d4d4d8] dark:bg-[#27272a]',
        )}
      >
        <span
          className={clsx(
            'inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]',
            checked ? 'translate-x-4' : 'translate-x-0',
          )}
        />
      </button>
    </div>
  );
}
