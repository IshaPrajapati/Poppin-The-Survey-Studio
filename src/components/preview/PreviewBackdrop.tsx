import { useMemo } from 'react';
import { hexToRgba } from '../../utils/styleHelpers';

interface PreviewBackdropProps {
  fauxAppTheme: 'dark' | 'light';
  backdropColor: string;
  backdropOpacity: number;
  overlayVisible: boolean;
}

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
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Faux host app UI */}
      <div
        className={
          isDark
            ? 'h-full w-full bg-gradient-to-b from-[#0E1324] via-[#131932] to-[#0B0F1E] p-5 pt-4 text-slate-100'
            : 'h-full w-full bg-gradient-to-b from-slate-50 via-indigo-50/50 to-slate-100 p-5 pt-4 text-slate-900'
        }
      >
        {/* Top faux navbar */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 opacity-85" />
            <div className="space-y-1.5">
              <div
                className={
                  isDark
                    ? 'h-2.5 w-24 rounded-full bg-white/15'
                    : 'h-2.5 w-24 rounded-full bg-slate-300/80'
                }
              />
              <div
                className={
                  isDark
                    ? 'h-2 w-16 rounded-full bg-white/10'
                    : 'h-2 w-16 rounded-full bg-slate-200'
                }
              />
            </div>
          </div>
          <div
            className={
              isDark ? 'h-8 w-8 rounded-full bg-white/10' : 'h-8 w-8 rounded-full bg-slate-200/90'
            }
          />
        </div>

        {/* Faux hero card */}
        <div
          className={
            isDark
              ? 'mb-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4'
              : 'mb-4 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm'
          }
        >
          <div className="mb-3 h-24 rounded-xl bg-gradient-to-r from-violet-500/25 via-indigo-500/20 to-cyan-400/25" />
          <div
            className={
              isDark
                ? 'mb-2 h-3 w-2/3 rounded-full bg-white/15'
                : 'mb-2 h-3 w-2/3 rounded-full bg-slate-200'
            }
          />
          <div
            className={
              isDark
                ? 'h-2.5 w-1/2 rounded-full bg-white/10'
                : 'h-2.5 w-1/2 rounded-full bg-slate-200/70'
            }
          />
        </div>

        {/* Faux list items */}
        <div className="space-y-3">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className={
                isDark
                  ? 'flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.04] p-3'
                  : 'flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/80 p-3'
              }
            >
              <div
                className={
                  isDark
                    ? 'h-10 w-10 rounded-xl bg-white/10'
                    : 'h-10 w-10 rounded-xl bg-slate-200/80'
                }
              />
              <div className="flex-1 space-y-1.5">
                <div
                  className={
                    isDark
                      ? 'h-2.5 w-3/4 rounded-full bg-white/15'
                      : 'h-2.5 w-3/4 rounded-full bg-slate-300/70'
                  }
                />
                <div
                  className={
                    isDark
                      ? 'h-2 w-1/2 rounded-full bg-white/10'
                      : 'h-2 w-1/2 rounded-full bg-slate-200'
                  }
                />
              </div>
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
