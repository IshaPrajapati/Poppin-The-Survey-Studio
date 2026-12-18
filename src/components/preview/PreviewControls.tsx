import { Moon, RotateCw, Sun } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import type { DeviceSize } from '../../types/survey';

interface PreviewControlsProps {
  onReplay: () => void;
}

const SIZES: Array<{ value: DeviceSize; label: string }> = [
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

  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);
  const setDeviceSize = useSurveyStore((s) => s.setDeviceSize);
  const setFauxAppTheme = useSurveyStore((s) => s.setFauxAppTheme);

  const selectValue =
    previewPage.kind === 'question'
      ? `q:${previewPage.questionId}`
      : previewPage.kind === 'thankyou'
        ? 'thankyou'
        : 'ended';

  return (
    <div className="mb-4 flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-white p-2 dark:border-white/[0.08] dark:bg-[#19191b]">
      <button
        type="button"
        onClick={onReplay}
        title="Replay survey and delay"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-black/[0.08] bg-[#f4f4f5] px-2.5 text-xs font-medium text-[#171717] transition-colors duration-150 hover:bg-[#e4e4e7] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:hover:bg-white/[0.1] active:scale-[0.98]"
      >
        <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>Replay</span>
      </button>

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
        className="h-8 min-w-[115px] flex-1 cursor-pointer rounded-lg border border-black/[0.08] bg-[#fafafa] px-2.5 text-xs font-medium text-[#171717] outline-none focus:border-[#2563eb] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#ededed] dark:focus:border-[#3b82f6]"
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

      <div className="flex h-8 items-center rounded-lg border border-black/[0.08] bg-[#f4f4f5] p-0.5 dark:border-white/[0.08] dark:bg-[#141415]">
        {SIZES.map((sz) => (
          <button
            key={sz.value}
            type="button"
            title={`Device scale: ${sz.label}`}
            onClick={() => setDeviceSize(sz.value)}
            className={clsx(
              'font-mono-spec h-6.5 rounded-md px-2 text-xs font-medium transition-colors duration-150',
              deviceSize === sz.value
                ? 'bg-white text-[#171717] shadow-xs dark:bg-[#232325] dark:text-[#ededed]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]',
            )}
          >
            {sz.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setFauxAppTheme(fauxAppTheme === 'dark' ? 'light' : 'dark')}
        title={`Host app theme: ${fauxAppTheme}`}
        aria-label="Toggle host app light or dark background"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] bg-[#fafafa] text-[#525252] transition-colors duration-150 hover:text-[#171717] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed] active:scale-[0.98]"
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
