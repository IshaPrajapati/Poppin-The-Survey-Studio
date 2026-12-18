import type { PreviewPage, Question } from '../types/survey';

export function resolveNextScreen(
  currentQuestion: Question,
  selectedOptionIds: string[],
  allQuestions: Question[],
  thankYouEnabled: boolean,
): PreviewPage {
  // Check matching logic rules in rule order
  const matchingRule = currentQuestion.logic.find((rule) =>
    selectedOptionIds.includes(rule.optionId),
  );

  if (matchingRule) {
    if (matchingRule.action === 'end') {
      return { kind: 'ended' };
    }
    if (matchingRule.action === 'thankyou') {
      return thankYouEnabled ? { kind: 'thankyou' } : { kind: 'ended' };
    }
    if (matchingRule.action === 'goto' && matchingRule.targetQuestionId) {
      const targetExists = allQuestions.some(
        (q) => q.id === matchingRule.targetQuestionId && q.id !== currentQuestion.id,
      );
      if (targetExists) {
        return { kind: 'question', questionId: matchingRule.targetQuestionId };
      }
    }
  }

  // Fallback to sequential next question
  const currentIndex = allQuestions.findIndex((q) => q.id === currentQuestion.id);
  const nextQuestion = currentIndex >= 0 ? allQuestions[currentIndex + 1] : undefined;
  if (nextQuestion) {
    return { kind: 'question', questionId: nextQuestion.id };
  }

  return thankYouEnabled ? { kind: 'thankyou' } : { kind: 'ended' };
}
