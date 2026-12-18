import { useSurveyStore } from '../../store/useSurveyStore';
import { OptionStateStyling } from './OptionStateStyling';

export function CommentStyling() {
  const commentStyle = useSurveyStore((s) => s.styling.comment);
  return <OptionStateStyling basePath="comment" value={commentStyle} />;
}
