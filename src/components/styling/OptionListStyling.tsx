import clsx from 'clsx';
import type { OptionLayout } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { SliderField } from '../ui/SliderField';

interface LayoutCardDef {
  id: OptionLayout;
  label: string;
  description: string;
}

const LAYOUT_CARDS: LayoutCardDef[] = [
  { id: 'radio', label: 'Radio Style', description: 'Single-select circles' },
  { id: 'checkbox', label: 'Checkbox Style', description: 'Multi-select checks' },
  { id: 'filled', label: 'Filled Option', description: 'Clean full cards' },
  { id: 'alternative', label: 'Alternative', description: '2-column pill grid' },
];

function LayoutIllustration({ layout }: { layout: OptionLayout }) {
  if (layout === 'radio') {
    return (
      <svg viewBox="0 0 80 44" fill="none" className="h-10 w-full">
        <rect
          x="4"
          y="5"
          width="72"
          height="14"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.45"
        />
        <circle cx="13" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13" cy="12" r="1.5" fill="currentColor" />
        <rect
          x="21"
          y="10.5"
          width="38"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <rect
          x="4"
          y="24"
          width="72"
          height="14"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.25"
        />
        <circle
          cx="13"
          cy="31"
          r="3.5"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <rect
          x="21"
          y="29.5"
          width="30"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>
    );
  }
  if (layout === 'checkbox') {
    return (
      <svg viewBox="0 0 80 44" fill="none" className="h-10 w-full">
        <rect
          x="4"
          y="5"
          width="72"
          height="14"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.45"
        />
        <rect x="9.5" y="8.5" width="7" height="7" rx="1.5" fill="currentColor" />
        <rect
          x="21"
          y="10.5"
          width="38"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.6"
        />
        <rect
          x="4"
          y="24"
          width="72"
          height="14"
          rx="4"
          stroke="currentColor"
          strokeOpacity="0.25"
        />
        <rect
          x="9.5"
          y="27.5"
          width="7"
          height="7"
          rx="1.5"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <rect
          x="21"
          y="29.5"
          width="30"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>
    );
  }
  if (layout === 'filled') {
    return (
      <svg viewBox="0 0 80 44" fill="none" className="h-10 w-full">
        <rect
          x="4"
          y="5"
          width="72"
          height="14"
          rx="4"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeOpacity="0.55"
        />
        <rect
          x="12"
          y="10.5"
          width="44"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.7"
        />
        <rect
          x="4"
          y="24"
          width="72"
          height="14"
          rx="4"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.25"
        />
        <rect
          x="12"
          y="29.5"
          width="36"
          height="3"
          rx="1.5"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 44" fill="none" className="h-10 w-full">
      <rect
        x="4"
        y="6"
        width="33"
        height="13"
        rx="6.5"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeOpacity="0.6"
      />
      <rect
        x="43"
        y="6"
        width="33"
        height="13"
        rx="6.5"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      <rect
        x="4"
        y="24"
        width="33"
        height="13"
        rx="6.5"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      <rect
        x="43"
        y="24"
        width="33"
        height="13"
        rx="6.5"
        stroke="currentColor"
        strokeOpacity="0.3"
      />
    </svg>
  );
}

export function OptionListStyling() {
  const optionList = useSurveyStore((s) => s.styling.optionList);
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">
          Option Layout
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {LAYOUT_CARDS.map((card) => {
            const active = optionList.layout === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => updateStyling('optionList.layout', card.id)}
                className={clsx(
                  'flex flex-col items-start rounded-xl border p-2.5 text-left transition active:scale-[0.98]',
                  active
                    ? 'border-violet-500 bg-violet-500/10 text-violet-600 ring-2 ring-violet-500/20 dark:text-violet-300'
                    : 'border-slate-200 bg-white/70 text-slate-500 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400',
                )}
              >
                <LayoutIllustration layout={card.id} />
                <span className="mt-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {card.label}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {card.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SliderField
          label="Option Height"
          value={optionList.height}
          min={32}
          max={80}
          onChange={(val) => updateStyling('optionList.height', val)}
        />
        <SliderField
          label="Corner Radius"
          value={optionList.radius}
          min={0}
          max={40}
          onChange={(val) => updateStyling('optionList.radius', val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SliderField
          label="Bullet Spacing"
          value={optionList.bulletSpacing}
          min={0}
          max={28}
          disabled={optionList.layout === 'filled' || optionList.layout === 'alternative'}
          onChange={(val) => updateStyling('optionList.bulletSpacing', val)}
        />
        <SliderField
          label="Option Spacing"
          value={optionList.optionSpacing}
          min={4}
          max={24}
          onChange={(val) => updateStyling('optionList.optionSpacing', val)}
        />
      </div>
    </div>
  );
}
