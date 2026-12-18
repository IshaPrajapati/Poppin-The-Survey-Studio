import { useState } from 'react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { TextStyling } from './TextStyling';
import { ImageStyling } from './ImageStyling';
import { ButtonStyling } from './ButtonStyling';

type ThankYouSubTab = 'title' | 'subtitle' | 'image' | 'button';

const SUB_TABS: Array<{ id: ThankYouSubTab; label: string }> = [
  { id: 'title', label: 'Title' },
  { id: 'subtitle', label: 'Subtitle' },
  { id: 'image', label: 'Media' },
  { id: 'button', label: 'Button' },
];

export function ThankYouStyling() {
  const thankYouStyling = useSurveyStore((s) => s.styling.thankYou);
  const [activeSub, setActiveSub] = useState<ThankYouSubTab>('title');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1 rounded-lg border border-black/[0.08] bg-[#f4f4f5] p-0.5 dark:border-white/[0.08] dark:bg-[#141415]">
        {SUB_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSub(tab.id)}
            className={clsx(
              'h-7 flex-1 rounded-md px-3 text-xs font-medium transition-colors duration-150',
              activeSub === tab.id
                ? 'border border-black/[0.06] bg-white text-[#171717] shadow-xs dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeSub === 'title' && (
        <TextStyling basePath="thankYou.title" value={thankYouStyling.title} />
      )}
      {activeSub === 'subtitle' && (
        <TextStyling basePath="thankYou.subtitle" value={thankYouStyling.subtitle} />
      )}
      {activeSub === 'image' && <ImageStyling />}
      {activeSub === 'button' && (
        <ButtonStyling basePath="thankYou.button" value={thankYouStyling.button} />
      )}
    </div>
  );
}
