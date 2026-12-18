import { nanoid } from 'nanoid';
import type { Question, Styling, SurveyCampaignConfig, ThankYouContent } from '../types/survey';

export const FONT_FAMILIES = [
  { label: 'Inter', value: "'Inter', sans-serif" },
  { label: 'Poppins', value: "'Poppins', sans-serif" },
  { label: 'Roboto', value: "'Roboto', sans-serif" },
  { label: 'Montserrat', value: "'Montserrat', sans-serif" },
  { label: 'Playfair Display', value: "'Playfair Display', serif" },
  { label: 'Lora', value: "'Lora', serif" },
  { label: 'DM Sans', value: "'DM Sans', sans-serif" },
  { label: 'Space Grotesk', value: "'Space Grotesk', sans-serif" },
  { label: 'Nunito', value: "'Nunito', sans-serif" },
  { label: 'Merriweather', value: "'Merriweather', serif" },
  { label: 'Source Code Pro', value: "'Source Code Pro', monospace" },
  { label: 'System UI', value: 'system-ui, -apple-system, sans-serif' },
] as const;

export function createDefaultQuestion(index: number, total: number): Question {
  const isLast = index >= total - 1;
  if (index === 0) {
    return {
      id: nanoid(8),
      title: 'How did the setup flow feel',
      description: 'Your response helps us refine the first-run checklist.',
      options: [
        { id: nanoid(8), label: 'Clear and straightforward' },
        { id: nanoid(8), label: 'Workable, with small snags' },
        { id: nanoid(8), label: 'Confusing in a few places' },
        { id: nanoid(8), label: 'Too slow to finish' },
      ],
      commentsEnabled: true,
      logic: [],
      submitText: isLast ? 'Submit' : 'Next',
    };
  }

  return {
    id: nanoid(8),
    title: `Which area needs work in step ${index + 1}`,
    description: 'Pick the closest match for your team.',
    options: [
      { id: nanoid(8), label: 'Speed and responsiveness' },
      { id: nanoid(8), label: 'Clarity of instructions' },
      { id: nanoid(8), label: 'Configuration options' },
    ],
    commentsEnabled: false,
    logic: [],
    submitText: isLast ? 'Submit' : 'Next',
  };
}

export function createDefaultThankYou(): ThankYouContent {
  return {
    enabled: true,
    media: null,
    title: 'Response recorded',
    description: 'We review every response weekly to guide what gets fixed next.',
    ctaText: 'Done',
    redirect: {
      type: 'close',
      url: 'https://example.com/feedback',
    },
  };
}

export function createDefaultStyling(): Styling {
  return {
    appearance: {
      backgroundColor: '#FFFFFF',
      radius: { tl: 20, tr: 20, bl: 16, br: 16 },
      delaySeconds: 0,
      backdropColor: '#0F0F10',
      backdropOpacity: 52,
    },
    questionTitle: {
      color: '#171717',
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 18,
      fontWeight: 600,
      bold: false,
      italic: false,
      underline: false,
      align: 'left',
      margin: { top: 0, right: 0, bottom: 4, left: 0 },
    },
    questionSubtitle: {
      color: '#525252',
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 13,
      fontWeight: 400,
      bold: false,
      italic: false,
      underline: false,
      align: 'left',
      margin: { top: 0, right: 0, bottom: 16, left: 0 },
    },
    optionList: {
      layout: 'radio',
      height: 44,
      bulletSpacing: 12,
      optionSpacing: 8,
      radius: 10,
    },
    selectedOption: {
      borderColor: '#2563EB',
      textColor: '#1E3A8A',
      backgroundColor: '#EFF6FF',
      borderWidth: 2,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      fontWeight: 500,
      italic: false,
      align: 'left',
    },
    unselectedOption: {
      borderColor: '#E4E4E7',
      textColor: '#27272A',
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      fontWeight: 400,
      italic: false,
      align: 'left',
    },
    comment: {
      borderColor: '#E4E4E7',
      textColor: '#171717',
      backgroundColor: '#FAFAFA',
      borderWidth: 1,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 13,
      fontWeight: 400,
      italic: false,
      align: 'left',
    },
    cta: {
      fullWidth: true,
      borderColor: '#2563EB',
      textColor: '#FFFFFF',
      backgroundColor: '#2563EB',
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 14,
      fontWeight: 500,
      italic: false,
      height: 44,
      width: 220,
      borderWidth: 0,
      radius: { tl: 10, tr: 10, bl: 10, br: 10 },
      align: 'center',
      margin: { top: 16, right: 0, bottom: 0, left: 0 },
    },
    cross: {
      enabled: true,
      style: 'circle-filled',
      customIcon: null,
      crossColor: '#525252',
      fillColor: '#F4F4F5',
      strokeColor: '#E4E4E7',
      size: 28,
      margin: { top: 12, right: 12, bottom: 0, left: 0 },
    },
    thankYou: {
      title: {
        color: '#171717',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 19,
        fontWeight: 600,
        bold: false,
        italic: false,
        underline: false,
        align: 'center',
        margin: { top: 8, right: 0, bottom: 6, left: 0 },
      },
      subtitle: {
        color: '#525252',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        fontWeight: 400,
        bold: false,
        italic: false,
        underline: false,
        align: 'center',
        margin: { top: 0, right: 0, bottom: 16, left: 0 },
      },
      image: {
        width: 72,
        height: 72,
        margin: { top: 4, right: 0, bottom: 12, left: 0 },
      },
      button: {
        fullWidth: true,
        borderColor: '#171717',
        textColor: '#FFFFFF',
        backgroundColor: '#171717',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 14,
        fontWeight: 500,
        italic: false,
        height: 44,
        width: 180,
        borderWidth: 0,
        radius: { tl: 10, tr: 10, bl: 10, br: 10 },
        align: 'center',
        margin: { top: 4, right: 0, bottom: 0, left: 0 },
      },
    },
  };
}

export function createDefaultCampaign(): SurveyCampaignConfig {
  const q1 = createDefaultQuestion(0, 2);
  const q2 = createDefaultQuestion(1, 2);
  const lastOpt = q1.options[q1.options.length - 1];
  if (lastOpt) {
    q1.logic = [
      {
        id: nanoid(8),
        optionId: lastOpt.id,
        action: 'thankyou',
      },
    ];
  }

  return {
    introduction: { pageCount: 2 },
    questions: [q1, q2],
    thankYou: createDefaultThankYou(),
    styling: createDefaultStyling(),
  };
}

export interface StylingPreset {
  id: string;
  name: string;
  swatches: [string, string, string];
  build: () => Styling;
}

export const STYLING_PRESETS: StylingPreset[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    swatches: ['#FFFFFF', '#171717', '#F4F4F5'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#FFFFFF',
          radius: { tl: 16, tr: 16, bl: 16, br: 16 },
          backdropColor: '#0F0F10',
          backdropOpacity: 44,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#171717',
          fontFamily: "'DM Sans', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#525252',
          fontFamily: "'DM Sans', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'filled',
          radius: 8,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#171717',
          textColor: '#171717',
          backgroundColor: '#F4F4F5',
          fontFamily: "'DM Sans', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#E4E4E7',
          textColor: '#3F3F46',
          backgroundColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
        },
        cta: {
          ...base.cta,
          backgroundColor: '#171717',
          borderColor: '#171717',
          textColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
          radius: { tl: 8, tr: 8, bl: 8, br: 8 },
        },
        thankYou: {
          ...base.thankYou,
          button: {
            ...base.thankYou.button,
            backgroundColor: '#171717',
            borderColor: '#171717',
            radius: { tl: 8, tr: 8, bl: 8, br: 8 },
          },
        },
      };
    },
  },
  {
    id: 'neon-night',
    name: 'Midnight Ink',
    swatches: ['#11141C', '#3B82F6', '#A3A9B8'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#11141C',
          radius: { tl: 20, tr: 20, bl: 16, br: 16 },
          backdropColor: '#07080D',
          backdropOpacity: 72,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#EEF0F5',
          fontFamily: "'Space Grotesk', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#A3A9B8',
          fontFamily: "'Inter', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'radio',
          radius: 10,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#3B82F6',
          textColor: '#EFF6FF',
          backgroundColor: '#1E293B',
          fontFamily: "'Inter', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#272B38',
          textColor: '#CBD5E1',
          backgroundColor: '#1A1E28',
          fontFamily: "'Inter', sans-serif",
        },
        comment: {
          ...base.comment,
          borderColor: '#272B38',
          textColor: '#EEF0F5',
          backgroundColor: '#1A1E28',
        },
        cta: {
          ...base.cta,
          backgroundColor: '#EEF0F5',
          borderColor: '#EEF0F5',
          borderWidth: 0,
          textColor: '#0B0D14',
          fontFamily: "'Space Grotesk', sans-serif",
          radius: { tl: 10, tr: 10, bl: 10, br: 10 },
        },
        cross: {
          ...base.cross,
          style: 'circle-filled',
          crossColor: '#A3A9B8',
          fillColor: '#1A1E28',
          strokeColor: '#2A3040',
        },
        thankYou: {
          ...base.thankYou,
          title: {
            ...base.thankYou.title,
            color: '#EEF0F5',
            fontFamily: "'Space Grotesk', sans-serif",
          },
          subtitle: {
            ...base.thankYou.subtitle,
            color: '#A3A9B8',
          },
          button: {
            ...base.thankYou.button,
            backgroundColor: '#EEF0F5',
            borderColor: '#EEF0F5',
            textColor: '#0B0D14',
          },
        },
      };
    },
  },
  {
    id: 'sunset',
    name: 'Warm Paper',
    swatches: ['#FDFBF7', '#C2410C', '#EFE9DF'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#FDFBF7',
          radius: { tl: 20, tr: 20, bl: 16, br: 16 },
          backdropColor: '#1F1B16',
          backdropOpacity: 48,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#1F1B16',
          fontFamily: "'Lora', serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#5E554A',
          fontFamily: "'DM Sans', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'alternative',
          radius: 8,
          height: 44,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#C2410C',
          textColor: '#7C2D12',
          backgroundColor: '#FFEDD5',
          fontFamily: "'DM Sans', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#E5DEC9',
          textColor: '#3F372E',
          backgroundColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
        },
        comment: {
          ...base.comment,
          borderColor: '#E5DEC9',
          textColor: '#1F1B16',
          backgroundColor: '#F7F4EE',
        },
        cta: {
          ...base.cta,
          backgroundColor: '#C2410C',
          borderColor: '#C2410C',
          textColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
          radius: { tl: 8, tr: 8, bl: 8, br: 8 },
        },
        cross: {
          ...base.cross,
          crossColor: '#5E554A',
          fillColor: '#EFE9DF',
          strokeColor: '#DED5C5',
        },
        thankYou: {
          ...base.thankYou,
          title: { ...base.thankYou.title, color: '#1F1B16', fontFamily: "'Lora', serif" },
          subtitle: { ...base.thankYou.subtitle, color: '#5E554A' },
          button: {
            ...base.thankYou.button,
            backgroundColor: '#C2410C',
            borderColor: '#C2410C',
            radius: { tl: 8, tr: 8, bl: 8, br: 8 },
          },
        },
      };
    },
  },
  {
    id: 'corporate',
    name: 'Corporate',
    swatches: ['#FFFFFF', '#1D4ED8', '#EFF6FF'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#FFFFFF',
          radius: { tl: 12, tr: 12, bl: 12, br: 12 },
          backdropColor: '#111827',
          backdropOpacity: 52,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#111827',
          fontFamily: "'Inter', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#4B5565',
          fontFamily: "'Inter', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'checkbox',
          radius: 8,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#1D4ED8',
          textColor: '#1E3A8A',
          backgroundColor: '#EFF6FF',
          fontFamily: "'Inter', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#D1D5DB',
          textColor: '#374151',
          backgroundColor: '#FFFFFF',
          fontFamily: "'Inter', sans-serif",
        },
        cta: {
          ...base.cta,
          backgroundColor: '#1D4ED8',
          borderColor: '#1D4ED8',
          textColor: '#FFFFFF',
          fontFamily: "'Inter', sans-serif",
          radius: { tl: 8, tr: 8, bl: 8, br: 8 },
        },
        cross: {
          ...base.cross,
          style: 'square',
          crossColor: '#4B5565',
          fillColor: '#F3F4F6',
          strokeColor: '#D1D5DB',
        },
        thankYou: {
          ...base.thankYou,
          button: {
            ...base.thankYou.button,
            backgroundColor: '#1D4ED8',
            borderColor: '#1D4ED8',
            radius: { tl: 8, tr: 8, bl: 8, br: 8 },
          },
        },
      };
    },
  },
];
