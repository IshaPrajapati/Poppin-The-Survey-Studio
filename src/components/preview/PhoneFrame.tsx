import type { ReactNode } from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';
import type { DeviceSize } from '../../types/survey';

interface PhoneFrameProps {
  deviceSize: DeviceSize;
  fauxAppTheme: 'dark' | 'light';
  children: ReactNode;
}

const SCALE_MAP: Record<DeviceSize, number> = {
  sm: 0.72,
  md: 0.82,
  lg: 0.92,
};

const LOGICAL_WIDTH = 390;
const LOGICAL_HEIGHT = 844;

export function PhoneFrame({ deviceSize, fauxAppTheme, children }: PhoneFrameProps) {
  const scale = SCALE_MAP[deviceSize];
  const outerWidth = Math.round(LOGICAL_WIDTH * scale);
  const outerHeight = Math.round(LOGICAL_HEIGHT * scale);

  return (
    <div
      className="relative flex items-center justify-center transition-all duration-300"
      style={{ width: `${outerWidth}px`, height: `${outerHeight}px` }}
    >
      {/* Ambient glow behind phone */}
      <div className="pointer-events-none absolute -inset-6 rounded-[64px] bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-cyan-400/20 blur-2xl" />

      <div
        style={{
          width: `${LOGICAL_WIDTH}px`,
          height: `${LOGICAL_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute left-0 top-0 overflow-hidden rounded-[54px] border-[10px] border-slate-900 bg-slate-950 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.65)] ring-1 ring-white/15"
      >
        {/* Dynamic Island */}
        <div className="pointer-events-none absolute left-1/2 top-3 z-30 flex h-[30px] w-[120px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-3 shadow-inner">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-900 ring-1 ring-slate-800" />
          <span className="h-2 w-2 rounded-full bg-indigo-950/90 ring-1 ring-indigo-500/30" />
        </div>

        {/* Status Bar */}
        <div
          className={
            fauxAppTheme === 'dark'
              ? 'pointer-events-none relative z-20 flex h-12 items-center justify-between px-7 pt-2 text-[12px] font-semibold text-white'
              : 'pointer-events-none relative z-20 flex h-12 items-center justify-between px-7 pt-2 text-[12px] font-semibold text-slate-900'
          }
        >
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <Battery className="h-4 w-4" />
          </div>
        </div>

        {/* Inner Viewport */}
        <div className="relative h-[calc(100%-3rem)] w-full overflow-hidden">{children}</div>

        {/* Home Indicator */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-30 h-1.5 w-32 -translate-x-1/2 rounded-full bg-slate-900/35 dark:bg-white/35" />
      </div>
    </div>
  );
}
