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
    <div className="mb-3 flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/75 px-3 py-2 shadow-sm backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#111524]/80">
      {/* Replay button */}
      <button
        type="button"
        onClick={onReplay}
        title="Replay survey & delay"
        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500/15 px-2.5 py-1.5 text-xs font-semibold text-violet-600 transition hover:bg-violet-500/25 dark:text-violet-300 active:scale-95"
      >
        <RotateCw className="h-3.5 w-3.5" />
        <span>Replay</span>
      </button>

      {/* Jump-to selector */}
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
        className="min-w-[115px] flex-1 cursor-pointer rounded-xl border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-800 outline-none focus:border-violet-500 dark:border-white/[0.1] dark:bg-[#181D31] dark:text-slate-100"
      >
        {questions.map((q, idx) => (
          <option key={q.id} value={`q:${q.id}`}>
            Question {idx + 1}
          </option>
        ))}
        {thankYouEnabled && <option value="thankyou">Thank You</option>}
        {previewPage.kind === 'ended' && (
          <option value="ended" disabled>
            Ended
          </option>
        )}
      </select>

      {/* Device size toggle */}
      <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.04]">
        {SIZES.map((sz) => (
          <button
            key={sz.value}
            type="button"
            title={`Device scale: ${sz.label}`}
            onClick={() => setDeviceSize(sz.value)}
            className={clsx(
              'rounded-lg px-2 py-1 text-[11px] font-bold transition',
              deviceSize === sz.value
                ? 'bg-white text-slate-900 shadow-sm dark:bg-white/[0.14] dark:text-white'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400',
            )}
          >
            {sz.label}
          </button>
        ))}
      </div>

      {/* Faux app light/dark toggle */}
      <button
        type="button"
        onClick={() => setFauxAppTheme(fauxAppTheme === 'dark' ? 'light' : 'dark')}
        title={`Host app background: ${fauxAppTheme}`}
        aria-label="Toggle faux app light/dark background"
        className="flex h-7 w-7 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-200 active:scale-95"
      >
        {fauxAppTheme === 'dark' ? (
          <Moon className="h-3.5 w-3.5 text-indigo-300" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-amber-500" />
        )}
      </button>
    </div>
  );
}
