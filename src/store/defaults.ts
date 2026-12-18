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
      title: 'How was your onboarding experience?',
      description: 'Your feedback helps us shape the next release.',
      options: [
        { id: nanoid(8), label: 'Seamless and intuitive' },
        { id: nanoid(8), label: 'Good, with minor friction' },
        { id: nanoid(8), label: 'Confusing in a few places' },
        { id: nanoid(8), label: 'Not what I expected' },
      ],
      commentsEnabled: true,
      logic: [],
      submitText: isLast ? 'Submit' : 'Next',
    };
  }

  return {
    id: nanoid(8),
    title: `What could we improve in step ${index + 1}?`,
    description: 'Select the option that best describes your view.',
    options: [
      { id: nanoid(8), label: 'Speed and responsiveness' },
      { id: nanoid(8), label: 'Visual design & clarity' },
      { id: nanoid(8), label: 'More customization options' },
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
    title: 'Thank you for your feedback!',
    description:
      'We read every single response. Your input directly helps our product team make things better.',
    ctaText: 'Done',
    redirect: {
      type: 'close',
      url: 'https://example.com/rewards',
    },
  };
}

export function createDefaultStyling(): Styling {
  return {
    appearance: {
      backgroundColor: '#FFFFFF',
      radius: { tl: 24, tr: 24, bl: 20, br: 20 },
      delaySeconds: 0,
      backdropColor: '#0B0D17',
      backdropOpacity: 60,
    },
    questionTitle: {
      color: '#0F172A',
      fontFamily: "'Inter', sans-serif",
      fontSize: 19,
      fontWeight: 700,
      bold: true,
      italic: false,
      underline: false,
      align: 'left',
      margin: { top: 0, right: 0, bottom: 6, left: 0 },
    },
    questionSubtitle: {
      color: '#64748B',
      fontFamily: "'Inter', sans-serif",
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
      height: 46,
      bulletSpacing: 12,
      optionSpacing: 10,
      radius: 12,
    },
    selectedOption: {
      borderColor: '#6D28D9',
      textColor: '#4C1D95',
      backgroundColor: '#F5F3FF',
      borderWidth: 2,
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      fontWeight: 600,
      italic: false,
      align: 'left',
    },
    unselectedOption: {
      borderColor: '#E2E8F0',
      textColor: '#334155',
      backgroundColor: '#FFFFFF',
      borderWidth: 1,
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      fontWeight: 500,
      italic: false,
      align: 'left',
    },
    comment: {
      borderColor: '#E2E8F0',
      textColor: '#1E293B',
      backgroundColor: '#F8FAFC',
      borderWidth: 1,
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      fontWeight: 400,
      italic: false,
      align: 'left',
    },
    cta: {
      fullWidth: true,
      borderColor: '#6D28D9',
      textColor: '#FFFFFF',
      backgroundColor: '#6D28D9',
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      fontWeight: 600,
      italic: false,
      height: 46,
      width: 220,
      borderWidth: 0,
      radius: { tl: 12, tr: 12, bl: 12, br: 12 },
      align: 'center',
      margin: { top: 16, right: 0, bottom: 0, left: 0 },
    },
    cross: {
      enabled: true,
      style: 'circle-filled',
      customIcon: null,
      crossColor: '#475569',
      fillColor: '#F1F5F9',
      strokeColor: '#CBD5E1',
      size: 28,
      margin: { top: 12, right: 12, bottom: 0, left: 0 },
    },
    thankYou: {
      title: {
        color: '#0F172A',
        fontFamily: "'Inter', sans-serif",
        fontSize: 20,
        fontWeight: 700,
        bold: true,
        italic: false,
        underline: false,
        align: 'center',
        margin: { top: 8, right: 0, bottom: 8, left: 0 },
      },
      subtitle: {
        color: '#64748B',
        fontFamily: "'Inter', sans-serif",
        fontSize: 13,
        fontWeight: 400,
        bold: false,
        italic: false,
        underline: false,
        align: 'center',
        margin: { top: 0, right: 0, bottom: 18, left: 0 },
      },
      image: {
        width: 96,
        height: 96,
        margin: { top: 4, right: 0, bottom: 12, left: 0 },
      },
      button: {
        fullWidth: true,
        borderColor: '#6D28D9',
        textColor: '#FFFFFF',
        backgroundColor: '#6D28D9',
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        fontWeight: 600,
        italic: false,
        height: 44,
        width: 180,
        borderWidth: 0,
        radius: { tl: 12, tr: 12, bl: 12, br: 12 },
        align: 'center',
        margin: { top: 4, right: 0, bottom: 0, left: 0 },
      },
    },
  };
}

export function createDefaultCampaign(): SurveyCampaignConfig {
  const q1 = createDefaultQuestion(0, 2);
  const q2 = createDefaultQuestion(1, 2);
  // Pre-seed a helpful sample logic rule on Q1's last option ("Not what I expected" -> Thank You)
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
    swatches: ['#FFFFFF', '#111827', '#F3F4F6'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#FFFFFF',
          radius: { tl: 16, tr: 16, bl: 16, br: 16 },
          backdropColor: '#0F172A',
          backdropOpacity: 45,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#111827',
          fontFamily: "'DM Sans', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#6B7280',
          fontFamily: "'DM Sans', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'filled',
          radius: 10,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#111827',
          textColor: '#111827',
          backgroundColor: '#F3F4F6',
          fontFamily: "'DM Sans', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#E5E7EB',
          textColor: '#374151',
          backgroundColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
        },
        cta: {
          ...base.cta,
          backgroundColor: '#111827',
          borderColor: '#111827',
          textColor: '#FFFFFF',
          fontFamily: "'DM Sans', sans-serif",
          radius: { tl: 10, tr: 10, bl: 10, br: 10 },
        },
        thankYou: {
          ...base.thankYou,
          button: {
            ...base.thankYou.button,
            backgroundColor: '#111827',
            borderColor: '#111827',
          },
        },
      };
    },
  },
  {
    id: 'neon-night',
    name: 'Neon Night',
    swatches: ['#121528', '#7C3AED', '#22D3EE'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#121528',
          radius: { tl: 24, tr: 24, bl: 24, br: 24 },
          backdropColor: '#05060D',
          backdropOpacity: 75,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#F8FAFC',
          fontFamily: "'Space Grotesk', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#94A3B8',
          fontFamily: "'Inter', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'radio',
          radius: 14,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#22D3EE',
          textColor: '#ECFEFF',
          backgroundColor: '#164E63',
          fontFamily: "'Inter', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#2D3354',
          textColor: '#CBD5E1',
          backgroundColor: '#1A1F38',
          fontFamily: "'Inter', sans-serif",
        },
        comment: {
          ...base.comment,
          borderColor: '#2D3354',
          textColor: '#F8FAFC',
          backgroundColor: '#1A1F38',
        },
        cta: {
          ...base.cta,
          backgroundColor: '#7C3AED',
          borderColor: '#A78BFA',
          borderWidth: 1,
          textColor: '#FFFFFF',
          fontFamily: "'Space Grotesk', sans-serif",
          radius: { tl: 14, tr: 14, bl: 14, br: 14 },
        },
        cross: {
          ...base.cross,
          style: 'circle-filled',
          crossColor: '#E2E8F0',
          fillColor: '#1E2544',
          strokeColor: '#334155',
        },
        thankYou: {
          ...base.thankYou,
          title: {
            ...base.thankYou.title,
            color: '#F8FAFC',
            fontFamily: "'Space Grotesk', sans-serif",
          },
          subtitle: {
            ...base.thankYou.subtitle,
            color: '#94A3B8',
          },
          button: {
            ...base.thankYou.button,
            backgroundColor: '#7C3AED',
            borderColor: '#7C3AED',
          },
        },
      };
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    swatches: ['#FFFBF7', '#EA580C', '#FDE68A'],
    build: () => {
      const base = createDefaultStyling();
      return {
        ...base,
        appearance: {
          ...base.appearance,
          backgroundColor: '#FFFBF7',
          radius: { tl: 26, tr: 26, bl: 22, br: 22 },
          backdropColor: '#431407',
          backdropOpacity: 50,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#431407',
          fontFamily: "'Poppins', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#9A3412',
          fontFamily: "'Nunito', sans-serif",
        },
        optionList: {
          ...base.optionList,
          layout: 'alternative',
          radius: 99,
          height: 44,
        },
        selectedOption: {
          ...base.selectedOption,
          borderColor: '#EA580C',
          textColor: '#9A3412',
          backgroundColor: '#FFEDD5',
          fontFamily: "'Nunito', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#FED7AA',
          textColor: '#7C2D12',
          backgroundColor: '#FFFFFF',
          fontFamily: "'Nunito', sans-serif",
        },
        comment: {
          ...base.comment,
          borderColor: '#FED7AA',
          textColor: '#431407',
          backgroundColor: '#FFF7ED',
        },
        cta: {
          ...base.cta,
          backgroundColor: '#EA580C',
          borderColor: '#EA580C',
          textColor: '#FFFFFF',
          fontFamily: "'Poppins', sans-serif",
          radius: { tl: 99, tr: 99, bl: 99, br: 99 },
        },
        cross: {
          ...base.cross,
          crossColor: '#9A3412',
          fillColor: '#FFEDD5',
          strokeColor: '#FDBA74',
        },
        thankYou: {
          ...base.thankYou,
          title: { ...base.thankYou.title, color: '#431407', fontFamily: "'Poppins', sans-serif" },
          subtitle: { ...base.thankYou.subtitle, color: '#9A3412' },
          button: {
            ...base.thankYou.button,
            backgroundColor: '#EA580C',
            borderColor: '#EA580C',
            radius: { tl: 99, tr: 99, bl: 99, br: 99 },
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
          backdropColor: '#0F172A',
          backdropOpacity: 55,
        },
        questionTitle: {
          ...base.questionTitle,
          color: '#0F172A',
          fontFamily: "'Roboto', sans-serif",
        },
        questionSubtitle: {
          ...base.questionSubtitle,
          color: '#475569',
          fontFamily: "'Roboto', sans-serif",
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
          fontFamily: "'Roboto', sans-serif",
        },
        unselectedOption: {
          ...base.unselectedOption,
          borderColor: '#CBD5E1',
          textColor: '#334155',
          backgroundColor: '#FFFFFF',
          fontFamily: "'Roboto', sans-serif",
        },
        cta: {
          ...base.cta,
          backgroundColor: '#1D4ED8',
          borderColor: '#1D4ED8',
          textColor: '#FFFFFF',
          fontFamily: "'Roboto', sans-serif",
          radius: { tl: 8, tr: 8, bl: 8, br: 8 },
        },
        cross: {
          ...base.cross,
          style: 'square',
          crossColor: '#334155',
          fillColor: '#F1F5F9',
          strokeColor: '#CBD5E1',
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
