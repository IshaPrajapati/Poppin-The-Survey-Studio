import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ChevronDown, Copy, RotateCw, RotateCcw, Shuffle } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { FONT_FAMILIES } from '../../store/defaults';
import { useToastStore } from '../../store/useToastStore';
import { OPTION_LAYOUTS } from '../../data/builderMetadata';
import { track } from '../../utils/analytics';
import { loadBuilderFonts } from '../../utils/loadFonts';
import { SurveyPreview } from '../preview/SurveyPreview';
import SpotlightCard from '../reactbits/SpotlightCard';

const ACCENT_SWATCHES = [
  { label: 'Vermilion', hex: '#FF4F2B', soft: '#FFF1ED', text: '#7C1D0B' },
  { label: 'Moss', hex: '#2F5D3A', soft: '#EDF5EF', text: '#1A3821' },
  { label: 'Ink', hex: '#141414', soft: '#F4EFE6', text: '#141414' },
  { label: 'Cobalt', hex: '#2563EB', soft: '#EFF6FF', text: '#1E3A8A' },
];

export interface LandingHeroPhoneProps {
  onReplayReady?: (fn: () => void) => void;
}

export function LandingHeroPhone({ onReplayReady }: LandingHeroPhoneProps) {
  const bezelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof SurveyPreview !== 'function') {
      console.error(
        'Assertion failed: Hero must render the shared builder SurveyPreview component.',
      );
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = bezelRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--phone-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--phone-my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--phone-hover', '1');
  };

  const handlePointerLeave = () => {
    const el = bezelRef.current;
    if (!el) return;
    el.style.setProperty('--phone-hover', '0');
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Real interactive SurveyPreview phone — same component code path as /app */}
      <div
        ref={bezelRef}
        data-preview-engine="shared-survey-preview"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          {
            '--phone-mx': '50%',
            '--phone-my': '50%',
            '--phone-hover': '0',
          } as React.CSSProperties
        }
        className="group/phone relative max-[360px]:-mb-24 max-[360px]:origin-top max-[360px]:scale-[0.76] max-sm:-mb-14 max-sm:origin-top max-sm:scale-[0.86] rounded-[46px] p-[3px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
      >
        {/* Subtle animated conic border-beam orbiting the phone bezel */}
        <span
          aria-hidden="true"
          className="phone-border-beam pointer-events-none absolute inset-0 rounded-[46px] p-[2px] opacity-75 transition-opacity duration-300 group-hover/phone:opacity-100"
        />

        {/* Cursor-tracking Vermilion radial highlight ring around the phone border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[46px] p-[2px] transition-opacity duration-300"
          style={{
            opacity: 'var(--phone-hover, 0)',
            background:
              'radial-gradient(210px circle at var(--phone-mx, 50%) var(--phone-my, 50%), rgba(255,79,43,0.95), rgba(246,216,107,0.55) 42%, transparent 72%)',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* Soft ambient Vermilion halo when hovering the phone */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 -z-10 rounded-[52px] bg-[#FF4F2B]/12 opacity-0 blur-xl transition-opacity duration-300 group-hover/phone:opacity-100"
        />

        <div className="relative rounded-[44px]">
          <SurveyPreview compact onReplayReady={onReplayReady} />
        </div>
      </div>
    </div>
  );
}

export interface HeroLiveControlsProps {
  onReplay?: () => void;
}

export function HeroLiveControls({ onReplay }: HeroLiveControlsProps) {
  const isDark = useSurveyStore((s) => s.ui.theme === 'dark');
  const styling = useSurveyStore((s) => s.styling);
  const introduction = useSurveyStore((s) => s.introduction);
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const updateStyling = useSurveyStore((s) => s.updateStyling);
  const resetAll = useSurveyStore((s) => s.resetAll);
  const showToast = useToastStore((s) => s.showToast);

  const [moreOpen, setMoreOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  const currentAccent = styling.cta.backgroundColor;
  const currentRadius = styling.appearance.radius.tl;
  const currentLayout = styling.optionList.layout;
  const currentDelay = styling.appearance.delaySeconds;
  const currentBackdrop = styling.appearance.backdropOpacity;
  const currentTitleFont = styling.questionTitle.fontFamily;

  const radiusPct = `${Math.round((currentRadius / 36) * 100)}%`;
  const backdropPct = `${Math.round(currentBackdrop)}%`;

  const handlePickAccent = (swatch: (typeof ACCENT_SWATCHES)[number]) => {
    updateStyling('cta.backgroundColor', swatch.hex);
    updateStyling('cta.borderColor', swatch.hex);
    updateStyling('thankYou.button.backgroundColor', swatch.hex);
    updateStyling('thankYou.button.borderColor', swatch.hex);
    updateStyling('selectedOption.borderColor', swatch.hex);
    updateStyling('selectedOption.backgroundColor', swatch.soft);
    updateStyling('selectedOption.textColor', swatch.text);
    track('hero_accent_change', { accent: swatch.label });
  };

  const handleRandomize = () => {
    const swatch =
      ACCENT_SWATCHES[Math.floor(Math.random() * ACCENT_SWATCHES.length)] ?? ACCENT_SWATCHES[0]!;
    const layout =
      OPTION_LAYOUTS[Math.floor(Math.random() * OPTION_LAYOUTS.length)] ?? OPTION_LAYOUTS[0]!;
    const font =
      FONT_FAMILIES[Math.floor(Math.random() * FONT_FAMILIES.length)] ?? FONT_FAMILIES[0]!;
    const radiusPool = [8, 12, 18, 24, 28];
    const radius = radiusPool[Math.floor(Math.random() * radiusPool.length)] ?? 18;
    const backdropPool = [32, 48, 60];
    const backdrop = backdropPool[Math.floor(Math.random() * backdropPool.length)] ?? 48;

    handlePickAccent(swatch);
    loadBuilderFonts();
    updateStyling('optionList.layout', layout.id);
    updateStyling('appearance.radius', { tl: radius, tr: radius, bl: radius, br: radius });
    updateStyling('appearance.backdropOpacity', backdrop);
    updateStyling('questionTitle.fontFamily', font.value);
    track('hero_randomize_style', { accent: swatch.label, layout: layout.id, font: font.label });
    showToast(`Randomized: ${swatch.label} · ${layout.label} · ${font.label}`, 'info');
  };

  const handleReset = () => {
    resetAll();
    track('hero_reset_style');
    showToast('Reset campaign design to defaults', 'info');
  };

  const handleCopyJson = async () => {
    const payload = { introduction, questions, thankYou, styling };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
      track('hero_copy_json');
      showToast('Copied live campaign JSON to clipboard', 'success');
    } catch {
      showToast('Clipboard blocked — open Builder to export JSON file', 'warning');
    }
  };

  return (
    <SpotlightCard
      theme={isDark ? 'dark' : 'light'}
      spotlightColor="#FF4F2B"
      intensity={isDark ? 0.2 : 0.14}
      borderGlow={0.95}
      proximity={110}
      spotlightSize={290}
      grain={0}
      className="w-full max-w-xl !rounded-none !border !border-[var(--ink-border)] !bg-[var(--paper-card)] !p-3.5 !shadow-[4px_4px_0_var(--shadow-hard)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[#FF4F2B] sm:!p-5 sm:!shadow-[6px_6px_0_var(--shadow-hard)]"
    >
      <div className="mb-3 flex items-center justify-between border-b border-[var(--ink-border)]/25 pb-2.5">
        <span className="font-mono-label text-[10px] tracking-[0.16em] text-[var(--ink-soft)] uppercase">
          Live controls — try them
        </span>
        <button
          type="button"
          onClick={() => {
            onReplay?.();
            track('hero_replay');
          }}
          className="group inline-flex cursor-pointer items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[#FF4F2B]/10 hover:text-[#FF4F2B]"
        >
          <RotateCw className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
          <span>Replay</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-12">
        {/* 1. Accent color swatches */}
        <div className="sm:col-span-5">
          <span className="font-mono-label mb-1.5 block text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
            Accent
          </span>
          <div className="flex items-center gap-2.5">
            {ACCENT_SWATCHES.map((sw) => {
              const active = currentAccent.toUpperCase() === sw.hex;
              return (
                <button
                  key={sw.label}
                  type="button"
                  aria-label={`Set survey accent to ${sw.label}`}
                  onClick={() => handlePickAccent(sw)}
                  style={{ backgroundColor: sw.hex }}
                  className={clsx(
                    'h-6 w-6 cursor-pointer rounded-full border border-[var(--ink-border)] transition-transform duration-150 hover:scale-120 active:scale-95',
                    active &&
                      'ring-2 ring-[var(--ink)] ring-offset-2 ring-offset-[var(--paper-card)]',
                  )}
                />
              );
            })}
          </div>
        </div>

        {/* 2. Corner radius slider */}
        <div className="sm:col-span-7">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
              Corner radius
            </span>
            <span className="font-mono-label text-[11px] font-medium text-[var(--ink)]">
              {currentRadius}px
            </span>
          </div>
          <input
            type="range"
            aria-label="Card corner radius"
            min={0}
            max={36}
            value={currentRadius}
            onChange={(e) => {
              const r = Number(e.target.value);
              updateStyling('appearance.radius', { tl: r, tr: r, bl: r, br: r });
            }}
            style={{
              background: `linear-gradient(to right, #FF4F2B 0%, #FF4F2B ${radiusPct}, rgba(133, 133, 139, 0.25) ${radiusPct}, rgba(133, 133, 139, 0.25) 100%)`,
            }}
            className="mt-1 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#FF4F2B] transition-all hover:h-2"
          />
        </div>

        {/* 3. Option Layout toggle (all 4 builder layouts) */}
        <div className="sm:col-span-7">
          <span className="font-mono-label mb-1.5 block text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
            Option layout ({OPTION_LAYOUTS.length})
          </span>
          <div className="inline-flex w-full rounded-md border border-[var(--ink-border)] bg-[var(--paper-subtle)] p-0.5">
            {OPTION_LAYOUTS.map((opt) => {
              const active = currentLayout === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    updateStyling('optionList.layout', opt.id);
                    track('hero_layout_change', { layout: opt.id });
                  }}
                  className={clsx(
                    'relative flex-1 cursor-pointer rounded-[4px] py-1 text-[11px] font-medium transition-colors',
                    active
                      ? 'text-[var(--paper-card)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-layout-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[4px] bg-[var(--ink)]"
                    />
                  )}
                  <span className="relative z-10">{opt.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Delay */}
        <div className="sm:col-span-5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
              Delay (0–15s)
            </span>
            <span className="font-mono-label text-[11px] font-medium text-[var(--ink)]">
              {currentDelay}s
            </span>
          </div>
          <div className="inline-flex w-full rounded-md border border-[var(--ink-border)] bg-[var(--paper-subtle)] p-0.5">
            {[0, 2, 4].map((sec) => {
              const active = currentDelay === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    updateStyling('appearance.delaySeconds', sec);
                    setTimeout(() => onReplay?.(), 40);
                    track('hero_delay_change', { delay: sec });
                  }}
                  className={clsx(
                    'relative flex-1 cursor-pointer rounded-[4px] py-1 text-[11px] font-medium transition-colors',
                    active ? 'text-[#FFFDF8]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-delay-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[4px] bg-[#FF4F2B]"
                    />
                  )}
                  <span className="relative z-10">{sec}s</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Collapsible More Controls */}
      <div className="mt-3 border-t border-[var(--ink-border)]/20 pt-2.5">
        <button
          type="button"
          aria-expanded={moreOpen}
          onClick={() => {
            const next = !moreOpen;
            setMoreOpen(next);
            if (next) loadBuilderFonts();
          }}
          className="flex w-full cursor-pointer items-center justify-between font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[#FF4F2B]"
        >
          <span>More controls (backdrop & font)</span>
          <ChevronDown
            className={clsx(
              'h-3.5 w-3.5 transition-transform duration-200',
              moreOpen && 'rotate-180',
            )}
          />
        </button>

        {moreOpen && (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono-label text-[10px] tracking-[0.1em] text-[var(--ink-soft)] uppercase">
                  Backdrop opacity
                </span>
                <span className="font-mono-label text-[11px] text-[var(--ink)]">
                  {currentBackdrop}%
                </span>
              </div>
              <input
                type="range"
                aria-label="Backdrop opacity"
                min={0}
                max={100}
                value={currentBackdrop}
                onChange={(e) =>
                  updateStyling('appearance.backdropOpacity', Number(e.target.value))
                }
                style={{
                  background: `linear-gradient(to right, #FF4F2B 0%, #FF4F2B ${backdropPct}, rgba(133, 133, 139, 0.25) ${backdropPct}, rgba(133, 133, 139, 0.25) 100%)`,
                }}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#FF4F2B] transition-all hover:h-2"
              />
            </div>

            <div>
              <label
                htmlFor="hero-title-font"
                className="font-mono-label mb-1 block text-[10px] tracking-[0.1em] text-[var(--ink-soft)] uppercase"
              >
                Title font family
              </label>
              <select
                id="hero-title-font"
                value={currentTitleFont}
                onChange={(e) => {
                  updateStyling('questionTitle.fontFamily', e.target.value);
                  track('hero_font_change', { font: e.target.value });
                }}
                className="h-8 w-full cursor-pointer rounded-md border border-[var(--ink-border)] bg-[var(--paper-subtle)] px-2 text-xs text-[var(--ink)] transition-colors outline-none hover:border-[#FF4F2B]/70 focus:border-[#FF4F2B]"
              >
                {FONT_FAMILIES.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Action Strip: Randomize / Reset / Copy JSON */}
      <div className="mt-3 grid grid-cols-3 gap-1.5 border-t border-[var(--ink-border)]/20 pt-3 sm:flex sm:items-center sm:gap-2">
        <button
          type="button"
          onClick={handleRandomize}
          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-md border border-[var(--ink-border)] bg-[var(--paper-subtle)] px-1.5 py-2 font-mono-label text-[10px] font-medium text-[var(--ink)] uppercase transition-[transform,border-color,box-shadow,color] duration-150 hover:-translate-y-0.5 hover:border-[#FF4F2B] hover:text-[#FF4F2B] hover:shadow-[3px_3px_0_var(--shadow-hard)] active:translate-y-0 active:shadow-none sm:flex-1 sm:gap-1.5 sm:px-2.5 sm:py-1.5"
        >
          <Shuffle className="h-3 w-3 shrink-0" />
          <span className="truncate">Random</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-md border border-[var(--ink-border)] bg-[var(--paper-subtle)] px-2 py-2 font-mono-label text-[10px] font-medium text-[var(--ink)] uppercase transition-[transform,border-color,box-shadow,color] duration-150 hover:-translate-y-0.5 hover:border-[#FF4F2B] hover:text-[#FF4F2B] hover:shadow-[3px_3px_0_var(--shadow-hard)] active:translate-y-0 active:shadow-none sm:gap-1.5 sm:px-3 sm:py-1.5"
        >
          <RotateCcw className="h-3 w-3 shrink-0" />
          <span>Reset</span>
        </button>
        <button
          type="button"
          onClick={() => void handleCopyJson()}
          className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-md border border-[var(--ink-border)] bg-[var(--ink)] px-1.5 py-2 font-mono-label text-[10px] font-medium text-[var(--paper-card)] uppercase transition-[transform,box-shadow,opacity] duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#FF4F2B] active:translate-y-0 active:shadow-none sm:flex-1 sm:gap-1.5 sm:px-2.5 sm:py-1.5"
        >
          {copiedJson ? (
            <Check className="h-3 w-3 shrink-0" />
          ) : (
            <Copy className="h-3 w-3 shrink-0" />
          )}
          <span className="truncate">{copiedJson ? 'Copied' : 'Copy JSON'}</span>
        </button>
      </div>
    </SpotlightCard>
  );
}
