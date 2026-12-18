import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  CheckSquare,
  Heading,
  ListChecks,
  MessageSquare,
  MousePointerClick,
  Palette,
  Search,
  Sparkles,
  Square,
  Type,
  XCircle,
} from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { STYLING_PRESETS } from '../../store/defaults';
import { useToastStore } from '../../store/useToastStore';
import type { StylingSectionKey } from '../../types/survey';
import { Section } from '../ui/Section';
import { AppearanceStyling } from './AppearanceStyling';
import { TextStyling } from './TextStyling';
import { OptionListStyling } from './OptionListStyling';
import { OptionStateStyling } from './OptionStateStyling';
import { CommentStyling } from './CommentStyling';
import { ButtonStyling } from './ButtonStyling';
import { CrossButtonStyling } from './CrossButtonStyling';
import { ThankYouStyling } from './ThankYouStyling';

interface StylingSectionDef {
  key: StylingSectionKey;
  title: string;
  subtitle: string;
  keywords: string;
  targetScreen: 'question' | 'thankyou';
  icon: ReactNode;
  render: () => ReactNode;
}

export function StylingTab() {
  const styling = useSurveyStore((s) => s.styling);
  const questions = useSurveyStore((s) => s.questions);
  const thankYouEnabled = useSurveyStore((s) => s.thankYou.enabled);
  const previewPage = useSurveyStore((s) => s.ui.previewPage);

  const resetSection = useSurveyStore((s) => s.resetSection);
  const applyStylingPreset = useSurveyStore((s) => s.applyStylingPreset);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const showToast = useToastStore((s) => s.showToast);

  const [query, setQuery] = useState('');
  const [openMap, setOpenMap] = useState<Partial<Record<StylingSectionKey, boolean>>>({
    appearance: true,
  });

  const sections: StylingSectionDef[] = useMemo(
    () => [
      {
        key: 'appearance',
        title: 'Appearance',
        subtitle: 'Card background, corner radius, delay and backdrop',
        keywords: 'appearance background color corner radius delay backdrop opacity',
        targetScreen: 'question',
        icon: <Palette className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <AppearanceStyling />,
      },
      {
        key: 'questionTitle',
        title: 'Question title styling',
        subtitle: 'Font, size, weight, style, alignment and margins',
        keywords: 'title heading typography font color align margin',
        targetScreen: 'question',
        icon: <Heading className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <TextStyling basePath="questionTitle" value={styling.questionTitle} />,
      },
      {
        key: 'questionSubtitle',
        title: 'Subtitle styling',
        subtitle: 'Description font, color, spacing and alignment',
        keywords: 'subtitle description typography font color align margin',
        targetScreen: 'question',
        icon: <Type className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <TextStyling basePath="questionSubtitle" value={styling.questionSubtitle} />,
      },
      {
        key: 'optionList',
        title: 'Option list style',
        subtitle: 'Radio, checkbox, filled or 2-column alternative layout',
        keywords: 'option list layout radio checkbox filled alternative height spacing radius',
        targetScreen: 'question',
        icon: <ListChecks className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <OptionListStyling />,
      },
      {
        key: 'selectedOption',
        title: 'Selected option styling',
        subtitle: 'Border, text, fill and typography when chosen',
        keywords: 'selected option active border background text font',
        targetScreen: 'question',
        icon: <CheckSquare className="h-4 w-4" strokeWidth={1.5} />,
        render: () => (
          <OptionStateStyling basePath="selectedOption" value={styling.selectedOption} />
        ),
      },
      {
        key: 'unselectedOption',
        title: 'Unselected option styling',
        subtitle: 'Default option card appearance',
        keywords: 'unselected option default border background text font',
        targetScreen: 'question',
        icon: <Square className="h-4 w-4" strokeWidth={1.5} />,
        render: () => (
          <OptionStateStyling basePath="unselectedOption" value={styling.unselectedOption} />
        ),
      },
      {
        key: 'comment',
        title: 'Additional comment styling',
        subtitle: 'Textarea colors, border and font styling',
        keywords: 'comment textarea feedback input border background font',
        targetScreen: 'question',
        icon: <MessageSquare className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <CommentStyling />,
      },
      {
        key: 'cta',
        title: 'CTA button styling',
        subtitle: 'Full width, colors, dimensions, radius and alignment',
        keywords: 'cta submit next button width height color radius margin',
        targetScreen: 'question',
        icon: <MousePointerClick className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <ButtonStyling basePath="cta" value={styling.cta} />,
      },
      {
        key: 'cross',
        title: 'Cross button styling',
        subtitle: 'Close icon presets, custom SVG/PNG, colors and size',
        keywords: 'cross close dismiss button icon svg png color size margin',
        targetScreen: 'question',
        icon: <XCircle className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <CrossButtonStyling />,
      },
      {
        key: 'thankYou',
        title: 'Thank you page styling',
        subtitle: 'Thank you title, subtitle, media size and button',
        keywords: 'thank you completion title subtitle image media button',
        targetScreen: 'thankyou',
        icon: <Sparkles className="h-4 w-4" strokeWidth={1.5} />,
        render: () => <ThankYouStyling />,
      },
    ],
    [styling],
  );

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(q) ||
        sec.subtitle.toLowerCase().includes(q) ||
        sec.keywords.toLowerCase().includes(q),
    );
  }, [query, sections]);

  const syncPreviewForSection = (targetScreen: 'question' | 'thankyou') => {
    if (targetScreen === 'thankyou') {
      if (thankYouEnabled) {
        setPreviewPage({ kind: 'thankyou' });
      }
      return;
    }
    if (previewPage.kind !== 'question') {
      const firstId = questions[0]?.id;
      if (firstId) {
        setPreviewPage({ kind: 'question', questionId: firstId });
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Presets Row */}
      <div className="rounded-xl border border-black/[0.1] bg-[#faf8f3] p-4 dark:border-white/[0.08] dark:bg-[#19191b]">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-[#1e293b] dark:text-[#ededed]">
            Theme presets
          </span>
          <span className="text-xs text-[#64748b] dark:text-[#85858b]">Applies full palette</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STYLING_PRESETS.map((preset) => (
            <motion.button
              key={preset.id}
              type="button"
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                applyStylingPreset(preset.build());
                showToast(`Applied ${preset.name} preset`, 'success');
              }}
              className="flex h-9 cursor-pointer items-center gap-2.5 rounded-lg border border-black/[0.1] bg-[#f1eee6] px-3 text-left transition-[border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-black/[0.25] hover:bg-[#e8e4da] hover:shadow-xs dark:border-white/[0.08] dark:bg-[#232325] dark:hover:border-white/[0.2] dark:hover:bg-[#2a2a2d]"
            >
              <div className="flex -space-x-1">
                {preset.swatches.map((hex, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: hex }}
                    className="h-3.5 w-3.5 rounded-full border border-black/15 dark:border-white/20"
                  />
                ))}
              </div>
              <span className="truncate text-xs font-medium text-[#1e293b] dark:text-[#ededed]">
                {preset.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Filter Input */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b] dark:text-[#85858b]"
          strokeWidth={1.5}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search styling"
          aria-label="Filter styling sections"
          className="h-10 w-full rounded-xl border border-black/[0.1] bg-[#faf8f3] pl-9 pr-4 text-sm text-[#1e293b] outline-none transition-[border-color] duration-150 placeholder:text-[#64748b] focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#19191b] dark:text-[#ededed] dark:placeholder:text-[#85858b] dark:focus:border-[#3b82f6]"
        />
      </div>

      {/* Accordion Sections */}
      {filteredSections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-black/[0.12] p-8 text-center text-xs text-[#737373] dark:border-white/[0.1] dark:text-[#85858b]">
          No styling sections match &ldquo;{query}&rdquo;
        </div>
      ) : (
        <div className="space-y-3">
          {filteredSections.map((sec) => {
            const isOpen = openMap[sec.key] ?? false;
            return (
              <div key={sec.key} onFocus={() => syncPreviewForSection(sec.targetScreen)}>
                <Section
                  title={sec.title}
                  subtitle={sec.subtitle}
                  icon={sec.icon}
                  isOpen={isOpen}
                  onToggle={() => {
                    const nextOpen = !isOpen;
                    setOpenMap((prev) => ({ ...prev, [sec.key]: nextOpen }));
                    if (nextOpen) {
                      syncPreviewForSection(sec.targetScreen);
                    }
                  }}
                  onReset={() => {
                    resetSection(sec.key);
                    showToast(`${sec.title} reset`, 'info');
                  }}
                  resetLabel={`Reset ${sec.title} to default`}
                >
                  {sec.render()}
                </Section>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
