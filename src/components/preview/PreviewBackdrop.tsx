import { useMemo } from 'react';
import { hexToRgba } from '../../utils/styleHelpers';

interface PreviewBackdropProps {
  fauxAppTheme: 'dark' | 'light';
  backdropColor: string;
  backdropOpacity: number;
  overlayVisible: boolean;
}

const SAMPLE_ITEMS = [
  { title: 'Onboarding checklist', meta: 'Updated 14m ago', tag: 'Setup' },
  { title: 'Q4 NPS cohort export', meta: '1,284 responses', tag: 'Report' },
  { title: 'Billing & seat limits', meta: '12 active seats', tag: 'Team' },
];

export function PreviewBackdrop({
  fauxAppTheme,
  backdropColor,
  backdropOpacity,
  overlayVisible,
}: PreviewBackdropProps) {
  const overlayBg = useMemo(
    () => hexToRgba(backdropColor, backdropOpacity),
    [backdropColor, backdropOpacity],
  );

  const isDark = fauxAppTheme === 'dark';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Plausible host application UI */}
      <div
        className={
          isDark
            ? 'h-full w-full bg-[#141415] p-5 pt-4 text-[#ededed]'
            : 'h-full w-full bg-[#fafafa] p-5 pt-4 text-[#171717]'
        }
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className={isDark ? 'text-xs text-[#85858b]' : 'text-xs text-[#737373]'}>
              Workspace
            </p>
            <p className="text-base font-medium tracking-tight">Northstar Analytics</p>
          </div>
          <div
            className={
              isDark
                ? 'flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-[#232325] text-xs font-medium text-[#a1a1a6]'
                : 'flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-xs font-medium text-[#525252]'
            }
          >
            AP
          </div>
        </div>

        {/* Host app summary card */}
        <div
          className={
            isDark
              ? 'mb-4 rounded-xl border border-white/[0.08] bg-[#19191b] p-4'
              : 'mb-4 rounded-xl border border-black/[0.08] bg-white p-4 shadow-xs'
          }
        >
          <p className={isDark ? 'text-xs text-[#85858b]' : 'text-xs text-[#737373]'}>
            Weekly active workspaces
          </p>
          <div className="mt-1 flex items-baseline justify-between">
            <span className="font-mono-spec text-2xl font-medium">4,812</span>
            <span className="font-mono-spec text-xs text-[#16a34a] dark:text-[#4cc38a]">
              +8.4% vs last wk
            </span>
          </div>
          <div
            className={
              isDark
                ? 'mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#232325]'
                : 'mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#f4f4f5]'
            }
          >
            <div className="h-full w-3/4 rounded-full bg-[#2563eb] dark:bg-[#3b82f6]" />
          </div>
        </div>

        {/* Host app recent rows */}
        <div className="space-y-2.5">
          {SAMPLE_ITEMS.map((item) => (
            <div
              key={item.title}
              className={
                isDark
                  ? 'flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 py-3'
                  : 'flex items-center justify-between rounded-xl border border-black/[0.08] bg-white px-3.5 py-3'
              }
            >
              <div>
                <p className="text-xs font-medium">{item.title}</p>
                <p
                  className={
                    isDark
                      ? 'font-mono-spec mt-0.5 text-[11px] text-[#85858b]'
                      : 'font-mono-spec mt-0.5 text-[11px] text-[#737373]'
                  }
                >
                  {item.meta}
                </p>
              </div>
              <span
                className={
                  isDark
                    ? 'rounded-md border border-white/[0.08] bg-[#232325] px-2 py-0.5 text-[11px] text-[#a1a1a6]'
                    : 'rounded-md border border-black/[0.08] bg-[#f4f4f5] px-2 py-0.5 text-[11px] text-[#525252]'
                }
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dimmed campaign backdrop */}
      {overlayVisible && (
        <div
          className="absolute inset-0 transition-colors duration-150"
          style={{ backgroundColor: overlayBg }}
        />
      )}
    </div>
  );
}
