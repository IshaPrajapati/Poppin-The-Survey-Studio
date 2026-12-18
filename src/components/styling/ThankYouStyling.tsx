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
  { id: 'image', label: 'Image / Media' },
  { id: 'button', label: 'CTA Button' },
];

export function ThankYouStyling() {
  const thankYouStyling = useSurveyStore((s) => s.styling.thankYou);
  const [activeSub, setActiveSub] = useState<ThankYouSubTab>('title');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
        {SUB_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSub(tab.id)}
            className={clsx(
              'flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition',
              activeSub === tab.id
                ? 'bg-white text-slate-900 shadow-sm dark:bg-white/[0.12] dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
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
