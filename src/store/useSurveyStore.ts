import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type {
  BuilderTab,
  DeviceSize,
  LogicRule,
  PreviewPage,
  Question,
  Styling,
  StylingSectionKey,
  SurveyCampaignConfig,
  SurveyResponseEntry,
  SurveyStoreState,
  ThankYouContent,
} from '../types/survey';
import { createDefaultCampaign, createDefaultQuestion, createDefaultStyling } from './defaults';
import { createSeedPreviousCampaigns, generateSyntheticResponses } from './reportSeeds';
import { setByPath } from '../utils/styleHelpers';

const MAX_HISTORY = 40;

function extractConfig(state: SurveyStoreState): SurveyCampaignConfig {
  return {
    introduction: state.introduction,
    questions: state.questions,
    thankYou: state.thankYou,
    styling: state.styling,
  };
}

function cloneConfig(config: SurveyCampaignConfig): SurveyCampaignConfig {
  return JSON.parse(JSON.stringify(config)) as SurveyCampaignConfig;
}

interface SurveyHistoryState {
  past: SurveyCampaignConfig[];
  future: SurveyCampaignConfig[];
}

interface SurveyActions {
  setPageCount: (count: number) => void;
  updateQuestion: (
    questionId: string,
    patch: Partial<Pick<Question, 'title' | 'description' | 'submitText'>>,
  ) => void;
  addOption: (questionId: string) => string | null;
  removeOption: (questionId: string, optionId: string) => boolean;
  updateOption: (questionId: string, optionId: string, label: string) => void;
  reorderOptions: (questionId: string, fromIndex: number, toIndex: number) => void;
  toggleComments: (questionId: string, enabled?: boolean) => void;
  addLogicRule: (questionId: string) => void;
  updateLogicRule: (
    questionId: string,
    ruleId: string,
    patch: Partial<Omit<LogicRule, 'id'>>,
  ) => void;
  removeLogicRule: (questionId: string, ruleId: string) => void;
  updateThankYou: (patch: Partial<ThankYouContent>) => void;
  updateStyling: (path: string, value: unknown) => void;
  applyStylingPreset: (styling: Styling) => void;
  resetSection: (section: StylingSectionKey) => void;
  resetAll: () => void;
  setActiveTab: (tab: BuilderTab) => void;
  setPreviewPage: (page: PreviewPage) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setFauxAppTheme: (theme: 'dark' | 'light') => void;
  setDeviceSize: (size: DeviceSize) => void;
  setActiveQuestionId: (id: string | null) => void;
  setCampaignName: (name: string) => void;
  recordPreviewResponse: (
    entry: Omit<SurveyResponseEntry, 'id' | 'campaignId' | 'submittedAt'>,
  ) => void;
  simulateSampleResponses: (count?: number) => void;
  clearLiveResponses: () => void;
  saveCurrentToArchive: (name?: string) => void;
  loadPreviousCampaign: (campaignId: string) => boolean;
  importCampaign: (config: SurveyCampaignConfig) => void;
  undo: () => void;
  redo: () => void;
}

export type FullSurveyStore = SurveyStoreState & SurveyHistoryState & SurveyActions;

const initialCampaign = createDefaultCampaign();
const initialLiveResponses = generateSyntheticResponses(
  'current-campaign',
  initialCampaign.questions,
  14,
  2,
);
const initialPreviousCampaigns = createSeedPreviousCampaigns();

function mergeStyling(incoming?: Partial<Styling>): Styling {
  const d = createDefaultStyling();
  if (!incoming) return d;
  return {
    appearance: {
      ...d.appearance,
      ...incoming.appearance,
      radius: { ...d.appearance.radius, ...incoming.appearance?.radius },
    },
    questionTitle: {
      ...d.questionTitle,
      ...incoming.questionTitle,
      margin: { ...d.questionTitle.margin, ...incoming.questionTitle?.margin },
    },
    questionSubtitle: {
      ...d.questionSubtitle,
      ...incoming.questionSubtitle,
      margin: { ...d.questionSubtitle.margin, ...incoming.questionSubtitle?.margin },
    },
    optionList: { ...d.optionList, ...incoming.optionList },
    selectedOption: { ...d.selectedOption, ...incoming.selectedOption },
    unselectedOption: { ...d.unselectedOption, ...incoming.unselectedOption },
    comment: { ...d.comment, ...incoming.comment },
    cta: {
      ...d.cta,
      ...incoming.cta,
      radius: { ...d.cta.radius, ...incoming.cta?.radius },
      margin: { ...d.cta.margin, ...incoming.cta?.margin },
    },
    cross: {
      ...d.cross,
      ...incoming.cross,
      margin: { ...d.cross.margin, ...incoming.cross?.margin },
    },
    thankYou: {
      title: {
        ...d.thankYou.title,
        ...incoming.thankYou?.title,
        margin: { ...d.thankYou.title.margin, ...incoming.thankYou?.title?.margin },
      },
      subtitle: {
        ...d.thankYou.subtitle,
        ...incoming.thankYou?.subtitle,
        margin: { ...d.thankYou.subtitle.margin, ...incoming.thankYou?.subtitle?.margin },
      },
      image: {
        ...d.thankYou.image,
        ...incoming.thankYou?.image,
        margin: { ...d.thankYou.image.margin, ...incoming.thankYou?.image?.margin },
      },
      button: {
        ...d.thankYou.button,
        ...incoming.thankYou?.button,
        radius: { ...d.thankYou.button.radius, ...incoming.thankYou?.button?.radius },
        margin: { ...d.thankYou.button.margin, ...incoming.thankYou?.button?.margin },
      },
    },
  };
}

function pushHistory(state: FullSurveyStore): void {
  const snapshot = cloneConfig(extractConfig(state));
  state.past.push(snapshot);
  if (state.past.length > MAX_HISTORY) {
    state.past.shift();
  }
  state.future = [];
  state.ui.lastSavedAt = Date.now();
}

export const useSurveyStore = create<FullSurveyStore>()(
  persist(
    immer((set, get) => ({
      ...initialCampaign,
      campaignName: 'Onboarding Feedback v2.5',
      liveResponses: initialLiveResponses,
      previousCampaigns: initialPreviousCampaigns,
      ui: {
        activeTab: 'content',
        previewPage: {
          kind: 'question',
          questionId: initialCampaign.questions[0]?.id ?? '',
        },
        theme: 'light',
        fauxAppTheme: 'light',
        deviceSize: 'md',
        activeQuestionId: initialCampaign.questions[0]?.id ?? null,
        lastSavedAt: null,
      },
      past: [],
      future: [],

      setPageCount: (rawCount) => {
        const clamped = Math.max(1, Math.min(20, Math.round(rawCount) || 1));
        set((state) => {
          const current = state.questions.length;
          if (clamped === current) return;
          pushHistory(state);

          if (clamped > current) {
            // Update previous last question's submitText if it was default 'Submit'
            const prevLast = state.questions[current - 1];
            if (prevLast && prevLast.submitText === 'Submit') {
              prevLast.submitText = 'Next';
            }
            for (let i = current; i < clamped; i++) {
              state.questions.push(createDefaultQuestion(i, clamped));
            }
          } else {
            state.questions.splice(clamped);
            const removedIds = new Set(state.questions.map((q) => q.id));
            // Clean up any logic rules pointing to removed questions
            for (const q of state.questions) {
              q.logic = q.logic.filter(
                (rule) =>
                  rule.action !== 'goto' ||
                  (rule.targetQuestionId &&
                    removedIds.has(rule.targetQuestionId) &&
                    rule.targetQuestionId !== q.id),
              );
            }
            const newLast = state.questions[state.questions.length - 1];
            if (newLast && newLast.submitText === 'Next') {
              newLast.submitText = 'Submit';
            }
          }

          state.introduction.pageCount = state.questions.length;

          // Ensure previewPage and activeQuestionId remain valid
          if (
            state.ui.previewPage.kind === 'question' &&
            !state.questions.some(
              (q) =>
                q.id ===
                (state.ui.previewPage as { kind: 'question'; questionId: string }).questionId,
            )
          ) {
            const fallbackId = state.questions[state.questions.length - 1]?.id ?? '';
            state.ui.previewPage = { kind: 'question', questionId: fallbackId };
          }
          if (
            state.ui.activeQuestionId &&
            !state.questions.some((q) => q.id === state.ui.activeQuestionId)
          ) {
            state.ui.activeQuestionId = state.questions[state.questions.length - 1]?.id ?? null;
          }
        });
      },

      updateQuestion: (questionId, patch) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question) return;
          pushHistory(state);
          if (patch.title !== undefined) question.title = patch.title;
          if (patch.description !== undefined) question.description = patch.description;
          if (patch.submitText !== undefined) question.submitText = patch.submitText;
        });
      },

      addOption: (questionId) => {
        const newId = nanoid(8);
        let added = false;
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question) return;
          pushHistory(state);
          question.options.push({
            id: newId,
            label: `Option ${question.options.length + 1}`,
          });
          added = true;
        });
        return added ? newId : null;
      },

      removeOption: (questionId, optionId) => {
        const current = get().questions.find((q) => q.id === questionId);
        if (!current || current.options.length <= 2) {
          return false;
        }
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question || question.options.length <= 2) return;
          pushHistory(state);
          question.options = question.options.filter((o) => o.id !== optionId);
          // Remove orphan logic rules referencing this deleted option
          question.logic = question.logic.filter((r) => r.optionId !== optionId);
        });
        return true;
      },

      updateOption: (questionId, optionId, label) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          const option = question?.options.find((o) => o.id === optionId);
          if (!option) return;
          pushHistory(state);
          option.label = label;
        });
      },

      reorderOptions: (questionId, fromIndex, toIndex) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (
            !question ||
            fromIndex === toIndex ||
            fromIndex < 0 ||
            toIndex < 0 ||
            fromIndex >= question.options.length ||
            toIndex >= question.options.length
          ) {
            return;
          }
          pushHistory(state);
          const [moved] = question.options.splice(fromIndex, 1);
          if (moved) {
            question.options.splice(toIndex, 0, moved);
          }
        });
      },

      toggleComments: (questionId, enabled) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question) return;
          pushHistory(state);
          question.commentsEnabled = enabled ?? !question.commentsEnabled;
        });
      },

      addLogicRule: (questionId) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question || question.options.length === 0) return;
          pushHistory(state);
          const otherQuestion = state.questions.find((q) => q.id !== questionId);
          const defaultOption = question.options[0];
          if (!defaultOption) return;
          question.logic.push({
            id: nanoid(8),
            optionId: defaultOption.id,
            action: otherQuestion ? 'goto' : 'thankyou',
            targetQuestionId: otherQuestion?.id,
          });
        });
      },

      updateLogicRule: (questionId, ruleId, patch) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          const rule = question?.logic.find((r) => r.id === ruleId);
          if (!rule) return;
          if (patch.targetQuestionId === questionId) return; // cannot target self
          pushHistory(state);
          if (patch.optionId !== undefined) rule.optionId = patch.optionId;
          if (patch.action !== undefined) {
            rule.action = patch.action;
            if (patch.action === 'goto' && !rule.targetQuestionId) {
              const other = state.questions.find((q) => q.id !== questionId);
              rule.targetQuestionId = other?.id;
            }
          }
          if (patch.targetQuestionId !== undefined) {
            rule.targetQuestionId = patch.targetQuestionId;
          }
        });
      },

      removeLogicRule: (questionId, ruleId) => {
        set((state) => {
          const question = state.questions.find((q) => q.id === questionId);
          if (!question) return;
          pushHistory(state);
          question.logic = question.logic.filter((r) => r.id !== ruleId);
        });
      },

      updateThankYou: (patch) => {
        set((state) => {
          pushHistory(state);
          if (patch.enabled !== undefined) state.thankYou.enabled = patch.enabled;
          if (patch.media !== undefined) state.thankYou.media = patch.media;
          if (patch.title !== undefined) state.thankYou.title = patch.title;
          if (patch.description !== undefined) state.thankYou.description = patch.description;
          if (patch.ctaText !== undefined) state.thankYou.ctaText = patch.ctaText;
          if (patch.redirect !== undefined) state.thankYou.redirect = patch.redirect;

          if (patch.enabled === false && state.ui.previewPage.kind === 'thankyou') {
            const firstId = state.questions[0]?.id ?? '';
            state.ui.previewPage = { kind: 'question', questionId: firstId };
          }
        });
      },

      updateStyling: (path, value) => {
        set((state) => {
          pushHistory(state);
          setByPath(state.styling as unknown as Record<string, unknown>, path, value);
        });
      },

      applyStylingPreset: (styling) => {
        set((state) => {
          pushHistory(state);
          state.styling = JSON.parse(JSON.stringify(styling)) as Styling;
        });
      },

      resetSection: (section) => {
        const defaults = createDefaultStyling();
        set((state) => {
          pushHistory(state);
          switch (section) {
            case 'appearance':
              state.styling.appearance = defaults.appearance;
              break;
            case 'questionTitle':
              state.styling.questionTitle = defaults.questionTitle;
              break;
            case 'questionSubtitle':
              state.styling.questionSubtitle = defaults.questionSubtitle;
              break;
            case 'optionList':
              state.styling.optionList = defaults.optionList;
              break;
            case 'selectedOption':
              state.styling.selectedOption = defaults.selectedOption;
              break;
            case 'unselectedOption':
              state.styling.unselectedOption = defaults.unselectedOption;
              break;
            case 'comment':
              state.styling.comment = defaults.comment;
              break;
            case 'cta':
              state.styling.cta = defaults.cta;
              break;
            case 'cross':
              state.styling.cross = defaults.cross;
              break;
            case 'thankYou':
              state.styling.thankYou = defaults.thankYou;
              break;
          }
        });
      },

      resetAll: () => {
        const fresh = createDefaultCampaign();
        set((state) => {
          pushHistory(state);
          state.introduction = fresh.introduction;
          state.questions = fresh.questions;
          state.thankYou = fresh.thankYou;
          state.styling = fresh.styling;
          state.ui.previewPage = {
            kind: 'question',
            questionId: fresh.questions[0]?.id ?? '',
          };
          state.ui.activeQuestionId = fresh.questions[0]?.id ?? null;
        });
      },

      setActiveTab: (tab) => {
        set((state) => {
          state.ui.activeTab = tab;
        });
      },

      setPreviewPage: (page) => {
        set((state) => {
          state.ui.previewPage = page;
        });
      },

      setTheme: (theme) => {
        set((state) => {
          state.ui.theme = theme;
        });
      },

      setFauxAppTheme: (theme) => {
        set((state) => {
          state.ui.fauxAppTheme = theme;
        });
      },

      setDeviceSize: (size) => {
        set((state) => {
          state.ui.deviceSize = size;
        });
      },

      setActiveQuestionId: (id) => {
        set((state) => {
          state.ui.activeQuestionId = id;
        });
      },

      setCampaignName: (name) => {
        set((state) => {
          state.campaignName = name;
          state.ui.lastSavedAt = Date.now();
        });
      },

      recordPreviewResponse: (entry) => {
        set((state) => {
          state.liveResponses.unshift({
            ...entry,
            id: nanoid(8),
            campaignId: 'current-campaign',
            submittedAt: Date.now(),
          });
          if (state.liveResponses.length > 200) {
            state.liveResponses.length = 200;
          }
          state.ui.lastSavedAt = Date.now();
        });
      },

      simulateSampleResponses: (count = 5) => {
        set((state) => {
          const offset = state.liveResponses.length + Math.floor(Math.random() * 10);
          const batch = generateSyntheticResponses(
            'current-campaign',
            state.questions,
            count,
            offset,
          ).map((r) => ({ ...r, submittedAt: Date.now() - Math.floor(Math.random() * 120000) }));
          state.liveResponses.unshift(...batch);
          if (state.liveResponses.length > 200) {
            state.liveResponses.length = 200;
          }
          state.ui.lastSavedAt = Date.now();
        });
      },

      clearLiveResponses: () => {
        set((state) => {
          state.liveResponses = [];
          state.ui.lastSavedAt = Date.now();
        });
      },

      saveCurrentToArchive: (name) => {
        set((state) => {
          const title = (name ?? state.campaignName).trim() || 'Untitled Campaign';
          const snapshot = cloneConfig(extractConfig(state));
          const responses = JSON.parse(
            JSON.stringify(state.liveResponses),
          ) as SurveyResponseEntry[];
          state.previousCampaigns.unshift({
            id: `camp-${nanoid(6)}`,
            name: title,
            status: 'archived',
            updatedAt: Date.now(),
            completionDelta: 'Snapshot',
            config: snapshot,
            responses,
          });
          state.ui.lastSavedAt = Date.now();
        });
      },

      loadPreviousCampaign: (campaignId) => {
        const target = get().previousCampaigns.find((c) => c.id === campaignId);
        if (!target) return false;
        set((state) => {
          pushHistory(state);
          const cloned = cloneConfig(target.config);
          state.campaignName = `${target.name} (Copy)`;
          state.introduction = { pageCount: cloned.questions.length };
          state.questions = cloned.questions;
          state.thankYou = cloned.thankYou;
          state.styling = cloned.styling;
          state.liveResponses = JSON.parse(
            JSON.stringify(target.responses),
          ) as SurveyResponseEntry[];
          state.ui.activeTab = 'content';
          state.ui.previewPage = {
            kind: 'question',
            questionId: cloned.questions[0]?.id ?? '',
          };
          state.ui.activeQuestionId = cloned.questions[0]?.id ?? null;
        });
        return true;
      },

      importCampaign: (config) => {
        set((state) => {
          pushHistory(state);
          state.introduction = { pageCount: config.questions.length };
          state.questions = config.questions;
          state.thankYou = {
            ...state.thankYou,
            ...config.thankYou,
            redirect: { ...state.thankYou.redirect, ...config.thankYou?.redirect },
          };
          state.styling = mergeStyling(config.styling);
          state.ui.previewPage = {
            kind: 'question',
            questionId: config.questions[0]?.id ?? '',
          };
          state.ui.activeQuestionId = config.questions[0]?.id ?? null;
        });
      },

      undo: () => {
        set((state) => {
          const previous = state.past.pop();
          if (!previous) return;
          const current = cloneConfig(extractConfig(state));
          state.future.push(current);
          state.introduction = previous.introduction;
          state.questions = previous.questions;
          state.thankYou = previous.thankYou;
          state.styling = previous.styling;
          state.ui.lastSavedAt = Date.now();
          if (
            state.ui.previewPage.kind === 'question' &&
            !state.questions.some(
              (q) =>
                q.id ===
                (state.ui.previewPage as { kind: 'question'; questionId: string }).questionId,
            )
          ) {
            state.ui.previewPage = {
              kind: 'question',
              questionId: state.questions[0]?.id ?? '',
            };
          }
        });
      },

      redo: () => {
        set((state) => {
          const next = state.future.pop();
          if (!next) return;
          const current = cloneConfig(extractConfig(state));
          state.past.push(current);
          state.introduction = next.introduction;
          state.questions = next.questions;
          state.thankYou = next.thankYou;
          state.styling = next.styling;
          state.ui.lastSavedAt = Date.now();
          if (
            state.ui.previewPage.kind === 'question' &&
            !state.questions.some(
              (q) =>
                q.id ===
                (state.ui.previewPage as { kind: 'question'; questionId: string }).questionId,
            )
          ) {
            state.ui.previewPage = {
              kind: 'question',
              questionId: state.questions[0]?.id ?? '',
            };
          }
        });
      },
    })),
    {
      name: 'survey-studio-campaign-v1',
      version: 2,
      migrate: (persisted, version) => {
        if (!persisted || typeof persisted !== 'object') return persisted;
        const state = persisted as Partial<FullSurveyStore>;
        if (version < 2 && state.ui) {
          return {
            ...state,
            ui: {
              ...state.ui,
              theme: 'light',
            },
          };
        }
        return state;
      },
      partialize: (state) => ({
        campaignName: state.campaignName,
        introduction: state.introduction,
        questions: state.questions,
        thankYou: state.thankYou,
        styling: state.styling,
        liveResponses: state.liveResponses,
        previousCampaigns: state.previousCampaigns,
        ui: {
          theme: state.ui.theme,
          fauxAppTheme: state.ui.fauxAppTheme,
          deviceSize: state.ui.deviceSize,
        },
      }),
      merge: (persisted, current) => {
        const p = persisted as Partial<FullSurveyStore> | undefined;
        if (!p) return current;
        const questions =
          Array.isArray(p.questions) && p.questions.length > 0 ? p.questions : current.questions;
        return {
          ...current,
          campaignName: p.campaignName ?? current.campaignName,
          introduction: p.introduction ?? current.introduction,
          questions,
          thankYou: p.thankYou
            ? {
                ...current.thankYou,
                ...p.thankYou,
                redirect: { ...current.thankYou.redirect, ...p.thankYou.redirect },
              }
            : current.thankYou,
          styling: mergeStyling(p.styling),
          liveResponses: Array.isArray(p.liveResponses) ? p.liveResponses : current.liveResponses,
          previousCampaigns:
            Array.isArray(p.previousCampaigns) && p.previousCampaigns.length > 0
              ? p.previousCampaigns
              : current.previousCampaigns,
          ui: {
            ...current.ui,
            theme: p.ui?.theme ?? current.ui.theme,
            fauxAppTheme: p.ui?.fauxAppTheme ?? current.ui.fauxAppTheme,
            deviceSize: p.ui?.deviceSize ?? current.ui.deviceSize,
            previewPage: {
              kind: 'question',
              questionId: questions[0]?.id ?? '',
            },
            activeQuestionId: questions[0]?.id ?? null,
          },
        };
      },
    },
  ),
);
