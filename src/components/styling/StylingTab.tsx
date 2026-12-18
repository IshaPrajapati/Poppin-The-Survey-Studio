import { useMemo, useState, type ReactNode } from 'react';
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
  Wand2,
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
        subtitle: 'Card background, corner radius, delay & backdrop',
        keywords: 'appearance background color corner radius delay backdrop opacity',
        targetScreen: 'question',
        icon: <Palette className="h-4 w-4" />,
        render: () => <AppearanceStyling />,
      },
      {
        key: 'questionTitle',
        title: 'Question Title Styling',
        subtitle: 'Font, size, weight, style, alignment & margins',
        keywords: 'title heading typography font color align margin',
        targetScreen: 'question',
        icon: <Heading className="h-4 w-4" />,
        render: () => <TextStyling basePath="questionTitle" value={styling.questionTitle} />,
      },
      {
        key: 'questionSubtitle',
        title: 'Subtitle Styling',
        subtitle: 'Description font, color, spacing & alignment',
        keywords: 'subtitle description typography font color align margin',
        targetScreen: 'question',
        icon: <Type className="h-4 w-4" />,
        render: () => <TextStyling basePath="questionSubtitle" value={styling.questionSubtitle} />,
      },
      {
        key: 'optionList',
        title: 'Option List Style',
        subtitle: 'Radio, checkbox, filled or 2-col alternative layout',
        keywords: 'option list layout radio checkbox filled alternative height spacing radius',
        targetScreen: 'question',
        icon: <ListChecks className="h-4 w-4" />,
        render: () => <OptionListStyling />,
      },
      {
        key: 'selectedOption',
        title: 'Selected Option Styling',
        subtitle: 'Border, text, fill & typography when chosen',
        keywords: 'selected option active border background text font',
        targetScreen: 'question',
        icon: <CheckSquare className="h-4 w-4" />,
        render: () => (
          <OptionStateStyling basePath="selectedOption" value={styling.selectedOption} />
        ),
      },
      {
        key: 'unselectedOption',
        title: 'Unselected Option Styling',
        subtitle: 'Default option card appearance',
        keywords: 'unselected option default border background text font',
        targetScreen: 'question',
        icon: <Square className="h-4 w-4" />,
        render: () => (
          <OptionStateStyling basePath="unselectedOption" value={styling.unselectedOption} />
        ),
      },
      {
        key: 'comment',
        title: 'Additional Comment Styling',
        subtitle: 'Textarea colors, border & font styling',
        keywords: 'comment textarea feedback input border background font',
        targetScreen: 'question',
        icon: <MessageSquare className="h-4 w-4" />,
        render: () => <CommentStyling />,
      },
      {
        key: 'cta',
        title: 'CTA Button Styling',
        subtitle: 'Full width, colors, dimensions, radius & alignment',
        keywords: 'cta submit next button width height color radius margin',
        targetScreen: 'question',
        icon: <MousePointerClick className="h-4 w-4" />,
        render: () => <ButtonStyling basePath="cta" value={styling.cta} />,
      },
      {
        key: 'cross',
        title: 'Cross Button Styling',
        subtitle: 'Close icon presets, custom SVG/PNG, colors & size',
        keywords: 'cross close dismiss button icon svg png color size margin',
        targetScreen: 'question',
        icon: <XCircle className="h-4 w-4" />,
        render: () => <CrossButtonStyling />,
      },
      {
        key: 'thankYou',
        title: 'Thank You Page Styling',
        subtitle: 'Thank you title, subtitle, media size & CTA button',
        keywords: 'thank you completion title subtitle image media button',
        targetScreen: 'thankyou',
        icon: <Sparkles className="h-4 w-4" />,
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
      {/* Quick Theme Presets */}
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-3.5 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#111524]/80">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Wand2 className="h-3.5 w-3.5 text-violet-500" />
            <span>Quick Presets</span>
          </div>
          <span className="text-[11px] text-slate-400">One-click theme</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STYLING_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                applyStylingPreset(preset.build());
                showToast(`Applied "${preset.name}" preset.`, 'success');
              }}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 px-3 py-2 text-left transition hover:border-violet-400 hover:shadow-sm dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-violet-500/50 active:scale-[0.98]"
            >
              <div className="flex -space-x-1">
                {preset.swatches.map((hex, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: hex }}
                    className="h-4 w-4 rounded-full border border-slate-300/70 dark:border-white/20"
                  />
                ))}
              </div>
              <span className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                {preset.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter Input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search styling sections (e.g. font, backdrop, radius, cross)..."
          aria-label="Filter styling sections"
          className="w-full rounded-2xl border border-slate-200/80 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none backdrop-blur-xl transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25 dark:border-white/[0.08] dark:bg-[#111524]/80 dark:text-slate-100"
        />
      </div>

      {/* Accordion Sections */}
      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500 dark:border-white/[0.1] dark:text-slate-400">
          No styling sections match &ldquo;{query}&rdquo;.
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
                    showToast(`${sec.title} reset to default.`, 'info');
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
