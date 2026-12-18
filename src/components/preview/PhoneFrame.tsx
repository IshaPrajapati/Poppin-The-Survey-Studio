import type { ReactNode } from 'react';
import { Battery, Signal, Wifi } from 'lucide-react';
import type { DeviceSize } from '../../types/survey';

interface PhoneFrameProps {
  deviceSize: DeviceSize;
  fauxAppTheme: 'dark' | 'light';
  compactHeight?: boolean;
  children: ReactNode;
}

const SCALE_MAP: Record<DeviceSize, number> = {
  sm: 0.72,
  md: 0.82,
  lg: 0.92,
};

const LOGICAL_WIDTH = 390;
const LOGICAL_HEIGHT = 844;

export function PhoneFrame({
  deviceSize,
  fauxAppTheme,
  compactHeight = false,
  children,
}: PhoneFrameProps) {
  const scale = SCALE_MAP[deviceSize];
  const logicalHeight = compactHeight ? 720 : LOGICAL_HEIGHT;
  const outerWidth = Math.round(LOGICAL_WIDTH * scale);
  const outerHeight = Math.round(logicalHeight * scale);

  return (
    <div
      className="relative flex items-center justify-center transition-[width,height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ width: `${outerWidth}px`, height: `${outerHeight}px` }}
    >
      <div
        style={{
          width: `${LOGICAL_WIDTH}px`,
          height: `${logicalHeight}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="absolute left-0 top-0 overflow-hidden rounded-[52px] border-[10px] border-[#1c1c1e] bg-[#0f0f10] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/20 dark:ring-white/10"
      >
        {/* Dynamic Island */}
        <div className="pointer-events-none absolute left-1/2 top-3 z-30 flex h-[28px] w-[116px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#18181b] ring-1 ring-[#27272a]" />
          <span className="h-2 w-2 rounded-full bg-[#0c1428] ring-1 ring-white/10" />
        </div>

        {/* Status Bar */}
        <div
          className={
            fauxAppTheme === 'dark'
              ? 'font-mono-spec pointer-events-none relative z-20 flex h-12 items-center justify-between px-7 pt-2 text-[12px] font-medium text-[#ededed]'
              : 'font-mono-spec pointer-events-none relative z-20 flex h-12 items-center justify-between px-7 pt-2 text-[12px] font-medium text-[#171717]'
          }
        >
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <Signal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <Wifi className="h-3.5 w-3.5" strokeWidth={1.5} />
            <Battery className="h-4 w-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Inner Viewport */}
        <div className="relative h-[calc(100%-3rem)] w-full overflow-hidden">{children}</div>

        {/* Home Indicator */}
        <div
          className={
            fauxAppTheme === 'dark'
              ? 'pointer-events-none absolute bottom-2 left-1/2 z-30 h-1 w-32 -translate-x-1/2 rounded-full bg-white/30'
              : 'pointer-events-none absolute bottom-2 left-1/2 z-30 h-1 w-32 -translate-x-1/2 rounded-full bg-black/25'
          }
        />
      </div>
    </div>
  );
}
