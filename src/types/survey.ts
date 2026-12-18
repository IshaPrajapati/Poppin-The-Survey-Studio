export type Align = 'left' | 'center' | 'right';

export interface MarginBox {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface CornerRadius {
  tl: number;
  tr: number;
  bl: number;
  br: number;
}

export interface TextStyle {
  color: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  align: Align;
  margin: MarginBox;
}

export interface BoxStyle {
  borderColor: string;
  textColor: string;
  backgroundColor: string;
  borderWidth: number;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  align: Align;
}

export interface ButtonStyle {
  fullWidth: boolean;
  borderColor: string;
  textColor: string;
  backgroundColor: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  italic: boolean;
  height: number;
  width: number;
  borderWidth: number;
  radius: CornerRadius;
  align: Align;
  margin: MarginBox;
}

export interface QuestionOption {
  id: string;
  label: string;
}

export interface LogicRule {
  id: string;
  optionId: string;
  action: 'goto' | 'thankyou' | 'end';
  targetQuestionId?: string;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  options: QuestionOption[];
  commentsEnabled: boolean;
  logic: LogicRule[];
  submitText: string;
}

export interface ThankYouMedia {
  kind: 'image' | 'gif' | 'lottie';
  src: string;
  name: string;
}

export interface ThankYouContent {
  enabled: boolean;
  media: ThankYouMedia | null;
  title: string;
  description: string;
  ctaText: string;
  redirect: {
    type: 'url' | 'close' | 'restart' | 'next-survey';
    url: string;
  };
}

export type OptionLayout = 'radio' | 'checkbox' | 'filled' | 'alternative';

export type CrossStyle =
  'classic' | 'rounded' | 'circle-filled' | 'square' | 'thin' | 'bold' | 'custom';

export interface Styling {
  appearance: {
    backgroundColor: string;
    radius: CornerRadius;
    delaySeconds: number;
    backdropColor: string;
    backdropOpacity: number;
  };
  questionTitle: TextStyle;
  questionSubtitle: TextStyle;
  optionList: {
    layout: OptionLayout;
    height: number;
    bulletSpacing: number;
    optionSpacing: number;
    radius: number;
  };
  selectedOption: BoxStyle;
  unselectedOption: BoxStyle;
  comment: BoxStyle;
  cta: ButtonStyle;
  cross: {
    enabled: boolean;
    style: CrossStyle;
    customIcon: string | null;
    crossColor: string;
    fillColor: string;
    strokeColor: string;
    size: number;
    margin: MarginBox;
  };
  thankYou: {
    title: TextStyle;
    subtitle: TextStyle;
    image: {
      width: number;
      height: number;
      margin: MarginBox;
    };
    button: ButtonStyle;
  };
}

export type StylingSectionKey =
  | 'appearance'
  | 'questionTitle'
  | 'questionSubtitle'
  | 'optionList'
  | 'selectedOption'
  | 'unselectedOption'
  | 'comment'
  | 'cta'
  | 'cross'
  | 'thankYou';

export type BuilderTab = 'content' | 'styling' | 'reports';

export type PreviewPage =
  { kind: 'question'; questionId: string } | { kind: 'thankyou' } | { kind: 'ended' };

export type DeviceSize = 'sm' | 'md' | 'lg';

export interface SurveyAnswerRecord {
  questionId: string;
  optionIds: string[];
  comment?: string;
}

export interface SurveyResponseEntry {
  id: string;
  campaignId: string;
  submittedAt: number;
  durationSeconds: number;
  completed: boolean;
  logicTriggered: boolean;
  deviceSize: DeviceSize;
  answers: SurveyAnswerRecord[];
}

export interface SurveyCampaignConfig {
  introduction: {
    pageCount: number;
  };
  questions: Question[];
  thankYou: ThankYouContent;
  styling: Styling;
}

export interface PreviousCampaignRecord {
  id: string;
  name: string;
  status: 'live' | 'archived';
  updatedAt: number;
  completionDelta: string;
  config: SurveyCampaignConfig;
  responses: SurveyResponseEntry[];
}

export interface SurveyUIState {
  activeTab: BuilderTab;
  previewPage: PreviewPage;
  theme: 'dark' | 'light';
  fauxAppTheme: 'dark' | 'light';
  deviceSize: DeviceSize;
  activeQuestionId: string | null;
  lastSavedAt: number | null;
}

export interface SurveyStoreState extends SurveyCampaignConfig {
  campaignName: string;
  liveResponses: SurveyResponseEntry[];
  previousCampaigns: PreviousCampaignRecord[];
  ui: SurveyUIState;
}
