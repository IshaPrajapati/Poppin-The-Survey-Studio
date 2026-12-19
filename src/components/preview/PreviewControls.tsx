import { Moon, RotateCw, Sun } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import type { DeviceSize } from '../../types/survey';
import RubberSegment from '../reactbits/RubberSegment';
import Magnet from '../reactbits/Magnet';

interface PreviewControlsProps {
  onReplay: () => void;
}

const SIZE_ITEMS = [
  { value: 'sm', label: 'S' },
  { value: 'md', label: 'M' },
  { value: 'lg', label: 'L' },
];

export function PreviewControls({ onReplay }: PreviewControlsProps) {
  const questions = useSurveyStore((s) => s.questions);
  const thankYouEnabled = useSurveyStore((s) => s.thankYou.enabled);
  const previewPage = useSurveyStore((s) => s.ui.previewPage);
  const deviceSize = useSurveyStore((s) => s.ui.deviceSize);
  const fauxAppTheme = useSurveyStore((s) => s.ui.fauxAppTheme);
  const builderTheme = useSurveyStore((s) => s.ui.theme);

  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const setDeviceSize = useSurveyStore((s) => s.setDeviceSize);
  const setFauxAppTheme = useSurveyStore((s) => s.setFauxAppTheme);

  const selectValue =
    previewPage.kind === 'question'
      ? `q:${previewPage.questionId}`
      : previewPage.kind === 'thankyou'
        ? 'thankyou'
        : 'ended';

  const isDark = builderTheme === 'dark';

  return (
    <div className="mb-3 flex w-full max-w-[390px] flex-wrap items-center justify-between gap-1.5 rounded-xl border border-black/[0.1] bg-[#f3f0e8] p-1.5 dark:border-white/[0.08] dark:bg-[#19191b] sm:mb-4 sm:gap-2 sm:p-2">
      <Magnet padding={28} magnetStrength={6} maxOffset={4}>
        <button
          type="button"
          onClick={onReplay}
          title="Replay survey and delay"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.1] bg-[#faf8f3] px-2.5 text-xs font-medium text-[#1e293b] transition-colors duration-150 hover:bg-[#e8e4da] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:hover:bg-white/[0.1] active:scale-[0.98]"
        >
          <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Replay</span>
        </button>
      </Magnet>

      <select
        aria-label="Jump to preview screen"
        value={selectValue}
        onChange={(e) => {
          const val = e.target.value;
          if (val.startsWith('q:')) {
            setPreviewPage({ kind: 'question', questionId: val.slice(2) });
          } else if (val === 'thankyou') {
            setPreviewPage({ kind: 'thankyou' });
          }
        }}
        className="h-8 min-w-[110px] flex-1 cursor-pointer rounded-lg border border-black/[0.1] bg-[#faf8f3] px-2.5 text-xs font-medium text-[#1e293b] outline-none focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:focus:border-[#3b82f6]"
      >
        {questions.map((q, idx) => (
          <option key={q.id} value={`q:${q.id}`}>
            Question {idx + 1}
          </option>
        ))}
        {thankYouEnabled && <option value="thankyou">Thank you</option>}
        {previewPage.kind === 'ended' && (
          <option value="ended" disabled>
            Ended
          </option>
        )}
      </select>

      <RubberSegment
        aria-label="Device scale"
        items={SIZE_ITEMS}
        value={deviceSize}
        onChange={(val) => setDeviceSize(val as DeviceSize)}
        size="sm"
        radius={8}
        inset={3}
        stretch={45}
        squash={1}
        trackColor={isDark ? '#141415' : '#e8e4da'}
        thumbColor={isDark ? '#232325' : '#faf8f3'}
        textColor={isDark ? '#85858b' : '#64748b'}
        activeTextColor={isDark ? '#ededed' : '#1e293b'}
        className="font-mono-spec"
      />

      <button
        type="button"
        onClick={() => setFauxAppTheme(fauxAppTheme === 'dark' ? 'light' : 'dark')}
        title={`Host app theme: ${fauxAppTheme}`}
        aria-label="Toggle host app light or dark background"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.1] bg-[#faf8f3] text-[#475569] transition-colors duration-150 hover:text-[#1e293b] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
      >
        {fauxAppTheme === 'dark' ? (
          <Moon className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Sun className="h-4 w-4" strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
}
