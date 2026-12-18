export interface AnalyticsEvent {
  name: string;
  props?: Record<string, unknown>;
  ts: number;
}

declare global {
  interface Window {
    __poppinTrack?: (event: AnalyticsEvent) => void;
  }
}

/**
 * Lightweight analytics-ready hook. No-op unless a host page registers window.__poppinTrack.
 */
export function track(eventName: string, props?: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const payload: AnalyticsEvent = { name: eventName, props, ts: Date.now() };
  try {
    window.__poppinTrack?.(payload);
  } catch {
    // Ignore third-party tracker errors so UI interactions stay unblocked.
  }
}
