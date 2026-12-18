import { motion } from 'motion/react';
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
  { id: 'radio', label: 'Radio', description: 'Single choice' },
  { id: 'checkbox', label: 'Checkbox', description: 'Multi choice' },
  { id: 'filled', label: 'Filled', description: 'Full card' },
  { id: 'alternative', label: 'Alternative', description: '2-col grid' },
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
          fillOpacity="0.14"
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
          fillOpacity="0.04"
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
        fillOpacity="0.14"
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
        <span className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
          Option layout
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {LAYOUT_CARDS.map((card) => {
            const active = optionList.layout === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => updateStyling('optionList.layout', card.id)}
                className={clsx(
                  'flex cursor-pointer flex-col items-start rounded-lg border p-2.5 text-left transition-[border-color,background-color,box-shadow,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  active
                    ? 'border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb] shadow-xs dark:border-[#3b82f6] dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]'
                    : 'border-black/[0.1] bg-[#f1eee6] text-[#64748b] hover:border-black/[0.24] hover:bg-[#ebe6db] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#85858b] dark:hover:border-white/[0.2] dark:hover:bg-[#2a2a2d]',
                )}
              >
                <LayoutIllustration layout={card.id} />
                <span className="mt-2 text-xs font-medium text-[#171717] dark:text-[#ededed]">
                  {card.label}
                </span>
                <span className="text-[11px] text-[#737373] dark:text-[#85858b]">
                  {card.description}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Option height"
          value={optionList.height}
          min={32}
          max={80}
          onChange={(val) => updateStyling('optionList.height', val)}
        />
        <SliderField
          label="Corner radius"
          value={optionList.radius}
          min={0}
          max={40}
          onChange={(val) => updateStyling('optionList.radius', val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Bullet spacing"
          value={optionList.bulletSpacing}
          min={0}
          max={28}
          disabled={optionList.layout === 'filled' || optionList.layout === 'alternative'}
          onChange={(val) => updateStyling('optionList.bulletSpacing', val)}
        />
        <SliderField
          label="Option spacing"
          value={optionList.optionSpacing}
          min={4}
          max={24}
          onChange={(val) => updateStyling('optionList.optionSpacing', val)}
        />
      </div>
    </div>
  );
}
