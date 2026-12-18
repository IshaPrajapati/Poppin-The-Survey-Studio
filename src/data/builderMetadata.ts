import {
  FONT_FAMILIES,
  STYLING_PRESETS,
  createDefaultCampaign,
  createDefaultStyling,
} from '../store/defaults';
import type { CrossStyle, OptionLayout, StylingSectionKey } from '../types/survey';

export const OPTION_LAYOUTS: Array<{
  id: OptionLayout;
  label: string;
  short: string;
  detail: string;
}> = [
  { id: 'radio', label: 'Radio', short: 'Radio', detail: 'Single choice circular selector' },
  { id: 'checkbox', label: 'Checkbox', short: 'Check', detail: 'Multi-select square check' },
  { id: 'filled', label: 'Filled', short: 'Filled', detail: 'Full-width solid option cards' },
  {
    id: 'alternative',
    label: 'Alternative',
    short: 'Alt 2x',
    detail: 'Two-column compact pill grid',
  },
];

export const CROSS_STYLE_DEFS: Array<{
  id: CrossStyle;
  label: string;
  detail: string;
}> = [
  { id: 'classic', label: 'Classic', detail: 'Balanced bare cross icon' },
  { id: 'rounded', label: 'Rounded', detail: 'Soft rounded square frame' },
  { id: 'circle-filled', label: 'Circle', detail: 'Circular background fill' },
  { id: 'square', label: 'Square', detail: 'Crisp sharp square frame' },
  { id: 'thin', label: 'Thin', detail: '1.5px hairline stroke' },
  { id: 'bold', label: 'Bold', detail: '3.2px heavy stroke' },
  { id: 'custom', label: 'Custom', detail: 'Upload SVG/PNG up to 2 MB' },
];

export const REAL_BUILDER_COUNTS = {
  optionLayouts: OPTION_LAYOUTS.length,
  crossStyles: CROSS_STYLE_DEFS.length,
  fontFamilies: FONT_FAMILIES.length,
  presets: STYLING_PRESETS.length,
  maxPages: 20,
  minOptions: 2,
  historyLimit: 40,
  stylingSections: 10,
} as const;

export interface ExplorerGroup {
  key: StylingSectionKey;
  title: string;
  subtitle: string;
  controls: string[];
  previewTag: string;
}

function keysToLabels(obj: Record<string, unknown>, prefix = ''): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const label = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const nested = keysToLabels(v as Record<string, unknown>, label);
      out.push(...nested);
    } else {
      out.push(label);
    }
  }
  return out;
}

export function buildStylingExplorerGroups(): ExplorerGroup[] {
  const s = createDefaultStyling();
  return [
    {
      key: 'appearance',
      title: 'Appearance',
      subtitle:
        'Surface color, independent 4-corner radius (0-48px) with link lock, display delay (0-15s), and backdrop.',
      controls: keysToLabels(s.appearance as unknown as Record<string, unknown>),
      previewTag: `bg ${s.appearance.backgroundColor} · delay ${s.appearance.delaySeconds}s · backdrop ${s.appearance.backdropOpacity}%`,
    },
    {
      key: 'questionTitle',
      title: 'Question title',
      subtitle:
        'Font family across 12 typefaces, pixel size, weight, Bold/Italic/Underline, alignment, and 4-side margins.',
      controls: keysToLabels(s.questionTitle as unknown as Record<string, unknown>),
      previewTag: `${s.questionTitle.fontSize}px · w${s.questionTitle.fontWeight} · ${s.questionTitle.align}`,
    },
    {
      key: 'questionSubtitle',
      title: 'Subtitle',
      subtitle:
        'Independent description color, typeface, size, decoration toggles, alignment, and margins.',
      controls: keysToLabels(s.questionSubtitle as unknown as Record<string, unknown>),
      previewTag: `${s.questionSubtitle.fontSize}px · w${s.questionSubtitle.fontWeight} · mb ${s.questionSubtitle.margin.bottom}px`,
    },
    {
      key: 'optionList',
      title: 'Option list',
      subtitle:
        'All 4 layouts (radio, checkbox, filled, 2-col alternative), row height, bullet spacing, gap, and radius.',
      controls: keysToLabels(s.optionList as unknown as Record<string, unknown>),
      previewTag: `${s.optionList.layout} · h ${s.optionList.height}px · gap ${s.optionList.optionSpacing}px`,
    },
    {
      key: 'selectedOption',
      title: 'Selected option',
      subtitle:
        'Border, text & fill colors, stroke width, font family, size, weight, italic, and text alignment.',
      controls: keysToLabels(s.selectedOption as unknown as Record<string, unknown>),
      previewTag: `border ${s.selectedOption.borderWidth}px ${s.selectedOption.borderColor}`,
    },
    {
      key: 'unselectedOption',
      title: 'Unselected option',
      subtitle:
        'Independent resting option border, fill, text color, border width, and typography.',
      controls: keysToLabels(s.unselectedOption as unknown as Record<string, unknown>),
      previewTag: `bg ${s.unselectedOption.backgroundColor} · border ${s.unselectedOption.borderColor}`,
    },
    {
      key: 'comment',
      title: 'Comment box',
      subtitle: 'Full box styling for the optional open-ended feedback textarea below options.',
      controls: keysToLabels(s.comment as unknown as Record<string, unknown>),
      previewTag: `${s.comment.fontSize}px · border ${s.comment.borderWidth}px`,
    },
    {
      key: 'cta',
      title: 'CTA button',
      subtitle:
        'Full-width toggle, custom width/height, border/fill colors, typography, per-corner radius, align, and margins.',
      controls: keysToLabels(s.cta as unknown as Record<string, unknown>),
      previewTag: `${s.cta.fullWidth ? 'fullWidth' : `${s.cta.width}px`} · h ${s.cta.height}px`,
    },
    {
      key: 'cross',
      title: 'Cross button',
      subtitle:
        'Show/hide close button, 6 SVG presets + custom SVG/PNG upload, cross/fill/stroke colors, size, and margins.',
      controls: keysToLabels(s.cross as unknown as Record<string, unknown>),
      previewTag: `${s.cross.style} · ${s.cross.size}px`,
    },
    {
      key: 'thankYou',
      title: 'Thank You screen',
      subtitle:
        'Dedicated Thank You title, subtitle, media width/height/margins, and completion CTA button.',
      controls: keysToLabels(s.thankYou as unknown as Record<string, unknown>),
      previewTag: `media ${s.thankYou.image.width}x${s.thankYou.image.height}px · cta ${s.thankYou.button.height}px`,
    },
  ];
}

export const DEFAULT_EXPORT_SNIPPET = (() => {
  const sample = createDefaultCampaign();
  const lines = JSON.stringify(
    {
      introduction: sample.introduction,
      questionsCount: sample.questions.length,
      firstQuestion: {
        title: sample.questions[0]?.title,
        options: sample.questions[0]?.options.map((o) => o.label),
        logicCount: sample.questions[0]?.logic.length ?? 0,
      },
      thankYou: {
        enabled: sample.thankYou.enabled,
        redirect: sample.thankYou.redirect.type,
      },
      styling: {
        appearance: sample.styling.appearance,
        optionLayout: sample.styling.optionList.layout,
        crossStyle: sample.styling.cross.style,
      },
    },
    null,
    2,
  ).split('\n');
  return lines.slice(0, 22).join('\n') + '\n  ...\n}';
})();

export const BUILDER_SHORTCUTS = [
  { keys: ['Ctrl / Cmd', 'Z'], action: 'Undo campaign edit (up to 40 steps)', scope: 'Builder' },
  { keys: ['Ctrl / Cmd', 'Shift', 'Z'], action: 'Redo campaign edit', scope: 'Builder' },
  { keys: ['Ctrl / Cmd', 'K'], action: 'Open quick Command Palette', scope: 'Builder & Landing' },
  { keys: ['/'], action: 'Jump quickly to any landing section', scope: 'Landing page' },
  { keys: ['Esc'], action: 'Close open palette, drawer, or modal', scope: 'Global' },
] as const;

export const HONEST_LIMITATIONS = [
  'No backend database or user accounts yet: campaigns and preview reports persist locally in browser localStorage.',
  'Redirect URL and "Next survey" Thank You actions simulate inside the preview via toast prompts rather than embedding live native SDK WebViews.',
  'Uploaded Thank You media (up to 5 MB) and custom cross icons (up to 2 MB) encode into base64 strings, sharing your browser localStorage quota (~5-10 MB total).',
  'Single active campaign in the editor at one time; use JSON Export/Import or Reports > "Open in builder" to switch campaigns.',
  'Analytics in the Reports tab combine real preview submissions from your current session with three local seeded example campaigns for demonstration.',
] as const;
