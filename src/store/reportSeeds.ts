import { nanoid } from 'nanoid';
import type {
  DeviceSize,
  PreviousCampaignRecord,
  Question,
  SurveyCampaignConfig,
  SurveyResponseEntry,
} from '../types/survey';
import { createDefaultStyling, createDefaultThankYou, STYLING_PRESETS } from './defaults';

const SAMPLE_COMMENTS = [
  'Setup took under two minutes, though step 2 permissions needed clearer hints',
  'The workspace import worked cleanly on the first try',
  'Would love keyboard shortcuts documented inline',
  'Mobile view feels crisp and easy to tap with one hand',
  'Pricing breakdown could be visible before selecting a tier',
  'Dark theme contrast is great during late-night sessions',
  'Redirecting straight to docs after completion saved me a search',
];

export function generateSyntheticResponses(
  campaignId: string,
  questions: Question[],
  count: number,
  seedOffset = 0,
): SurveyResponseEntry[] {
  const now = Date.now();
  const devices: DeviceSize[] = ['sm', 'md', 'lg'];
  const entries: SurveyResponseEntry[] = [];

  for (let i = 0; i < count; i++) {
    const idx = i + seedOffset;
    const completed = idx % 6 !== 5;
    const answers = [];
    let logicTriggered = false;

    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const q = questions[qIdx];
      if (!q || q.options.length === 0) continue;
      if (!completed && qIdx > 0 && idx % 2 === 0) break;

      // Weighted deterministic distribution so bars have clear leaders
      const weightSeed = (idx * 7 + qIdx * 3) % 10;
      let optIndex = 0;
      if (weightSeed < 4) optIndex = 0;
      else if (weightSeed < 7) optIndex = Math.min(1, q.options.length - 1);
      else if (weightSeed < 9) optIndex = Math.min(2, q.options.length - 1);
      else optIndex = q.options.length - 1;

      const picked = q.options[optIndex];
      if (!picked) continue;

      const hasComment = q.commentsEnabled && idx % 3 === 0;
      answers.push({
        questionId: q.id,
        optionIds: [picked.id],
        comment: hasComment ? SAMPLE_COMMENTS[idx % SAMPLE_COMMENTS.length] : undefined,
      });

      const matchedRule = q.logic.find((r) => r.optionId === picked.id);
      if (matchedRule) {
        logicTriggered = true;
        if (matchedRule.action === 'thankyou' || matchedRule.action === 'end') {
          break;
        }
      }
    }

    entries.push({
      id: nanoid(8),
      campaignId,
      submittedAt: now - (idx + 1) * 1000 * 60 * 37,
      durationSeconds: 12 + ((idx * 5) % 28),
      completed,
      logicTriggered,
      deviceSize: devices[idx % devices.length] ?? 'md',
      answers,
    });
  }

  return entries;
}

export function createSeedPreviousCampaigns(): PreviousCampaignRecord[] {
  const now = Date.now();

  // 1. Onboarding Flow v2.4
  const c1Q1Id = 'prev-onb-q1';
  const c1Q2Id = 'prev-onb-q2';
  const c1Config: SurveyCampaignConfig = {
    introduction: { pageCount: 2 },
    questions: [
      {
        id: c1Q1Id,
        title: 'How smoothly did workspace setup go',
        description: 'Rate your experience connecting your first repository.',
        options: [
          { id: 'prev-onb-q1-o1', label: 'Smooth, finished in minutes' },
          { id: 'prev-onb-q1-o2', label: 'Minor friction with permissions' },
          { id: 'prev-onb-q1-o3', label: 'Needed support docs to finish' },
          { id: 'prev-onb-q1-o4', label: 'Could not complete setup' },
        ],
        commentsEnabled: true,
        logic: [{ id: 'prev-onb-r1', optionId: 'prev-onb-q1-o4', action: 'thankyou' }],
        submitText: 'Continue',
      },
      {
        id: c1Q2Id,
        title: 'Which integration should we prioritize next',
        description: 'Select one option to help guide our Q1 roadmap.',
        options: [
          { id: 'prev-onb-q2-o1', label: 'Linear two-way sync' },
          { id: 'prev-onb-q2-o2', label: 'Slack digest alerts' },
          { id: 'prev-onb-q2-o3', label: 'CSV automated exports' },
        ],
        commentsEnabled: false,
        logic: [],
        submitText: 'Submit',
      },
    ],
    thankYou: {
      ...createDefaultThankYou(),
      title: 'Feedback logged',
      description: 'Your input helps prioritize our next onboarding release.',
    },
    styling: STYLING_PRESETS[0]?.build() ?? createDefaultStyling(),
  };

  // 2. Checkout Exit Pulse
  const c2Config: SurveyCampaignConfig = {
    introduction: { pageCount: 2 },
    questions: [
      {
        id: 'prev-chk-q1',
        title: 'What stopped you from completing checkout',
        description: 'Your answer helps us fix billing friction.',
        options: [
          { id: 'prev-chk-q1-o1', label: 'Needed annual invoice billing' },
          { id: 'prev-chk-q1-o2', label: 'Unclear seat pricing' },
          { id: 'prev-chk-q1-o3', label: 'Comparing plans with my team' },
        ],
        commentsEnabled: true,
        logic: [{ id: 'prev-chk-r1', optionId: 'prev-chk-q1-o3', action: 'thankyou' }],
        submitText: 'Next',
      },
      {
        id: 'prev-chk-q2',
        title: 'Would a 14-day guided trial help',
        description: 'We can share a sandbox workspace with your team.',
        options: [
          { id: 'prev-chk-q2-o1', label: 'Yes, send trial link' },
          { id: 'prev-chk-q2-o2', label: 'No, just browsing' },
        ],
        commentsEnabled: false,
        logic: [],
        submitText: 'Finish',
      },
    ],
    thankYou: {
      ...createDefaultThankYou(),
      title: 'Thanks for letting us know',
      description: 'Reach out anytime if your team needs custom billing.',
      ctaText: 'Return to app',
    },
    styling: STYLING_PRESETS[2]?.build() ?? createDefaultStyling(),
  };

  // 3. Feature Discovery Q3
  const c3Config: SurveyCampaignConfig = {
    introduction: { pageCount: 2 },
    questions: [
      {
        id: 'prev-feat-q1',
        title: 'Which reporting view do you check most',
        description: 'Helps us simplify the Monday digest.',
        options: [
          { id: 'prev-feat-q1-o1', label: 'Completion & drop-off funnel' },
          { id: 'prev-feat-q1-o2', label: 'Logic rule triggers' },
          { id: 'prev-feat-q1-o3', label: 'Open-ended comments feed' },
        ],
        commentsEnabled: true,
        logic: [],
        submitText: 'Next',
      },
      {
        id: 'prev-feat-q2',
        title: 'How often do you export campaign metrics',
        description: 'Used to plan scheduled report delivery.',
        options: [
          { id: 'prev-feat-q2-o1', label: 'Weekly team review' },
          { id: 'prev-feat-q2-o2', label: 'Monthly executive deck' },
          { id: 'prev-feat-q2-o3', label: 'Ad-hoc when testing' },
        ],
        commentsEnabled: false,
        logic: [],
        submitText: 'Submit',
      },
    ],
    thankYou: {
      ...createDefaultThankYou(),
      title: 'Saved to Q3 roadmap',
      description: 'Thank you for helping shape Survey Studio reporting.',
    },
    styling: STYLING_PRESETS[1]?.build() ?? createDefaultStyling(),
  };

  return [
    {
      id: 'prev-onboarding-v24',
      name: 'Onboarding Flow v2.4',
      status: 'archived',
      updatedAt: now - 1000 * 60 * 60 * 24 * 3,
      completionDelta: '+6.4% vs v2.3',
      config: c1Config,
      responses: generateSyntheticResponses('prev-onboarding-v24', c1Config.questions, 34, 1),
    },
    {
      id: 'prev-checkout-pulse',
      name: 'Checkout Exit Pulse',
      status: 'archived',
      updatedAt: now - 1000 * 60 * 60 * 24 * 9,
      completionDelta: '+3.1% vs Aug',
      config: c2Config,
      responses: generateSyntheticResponses('prev-checkout-pulse', c2Config.questions, 26, 4),
    },
    {
      id: 'prev-feature-q3',
      name: 'Feature Discovery Q3',
      status: 'archived',
      updatedAt: now - 1000 * 60 * 60 * 24 * 18,
      completionDelta: '+9.2% vs Q2',
      config: c3Config,
      responses: generateSyntheticResponses('prev-feature-q3', c3Config.questions, 45, 7),
    },
  ];
}
