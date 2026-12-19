import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { STYLING_PRESETS } from '../../store/defaults';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import { track } from '../../utils/analytics';

export function LandingPresetsGallery() {
  const prefersReduced = useReducedMotion();
  const applyStylingPreset = useSurveyStore((s) => s.applyStylingPreset);
  const currentBg = useSurveyStore((s) => s.styling.appearance.backgroundColor);
  const currentCta = useSurveyStore((s) => s.styling.cta.backgroundColor);
  const showToast = useToastStore((s) => s.showToast);

  return (
    <section
      id="presets"
      aria-labelledby="presets-heading"
      className="border-b border-[var(--ink-border)] bg-[var(--paper-card)] px-4 py-12 transition-colors duration-300 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left">
          <div>
            <p className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[var(--ink-soft)] uppercase">
              (03) One-click theme presets · {STYLING_PRESETS.length} palettes
            </p>
            <h2
              id="presets-heading"
              className="font-display mt-3 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
            >
              Click a preset to restyle the <span className="italic">hero phone live.</span>
            </h2>
          </div>
          <a
            href="#hero-preview"
            className="font-mono-label border-b border-[var(--ink-border)] pb-1 text-xs text-[var(--ink)] uppercase hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
          >
            Jump up to hero phone
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STYLING_PRESETS.map((preset, idx) => {
            const built = preset.build();
            const isActive =
              currentBg.toUpperCase() === built.appearance.backgroundColor.toUpperCase() &&
              currentCta.toUpperCase() === built.cta.backgroundColor.toUpperCase();

            return (
              <motion.button
                key={preset.id}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => {
                  applyStylingPreset(built);
                  track('preset_gallery_apply', { preset: preset.id });
                  showToast(`Applied "${preset.name}" preset to live preview`, 'success');
                }}
                aria-pressed={isActive}
                className={`group mx-auto flex w-full max-w-sm cursor-pointer flex-col justify-between border p-4 text-left transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:max-w-none ${
                  isActive
                    ? 'border-[#FF4F2B] bg-[var(--paper-butter)] shadow-[6px_6px_0_#FF4F2B]'
                    : 'border-[var(--ink-border)] bg-[var(--paper)] shadow-[5px_5px_0_var(--shadow-hard)] hover:border-[#FF4F2B] hover:shadow-[7px_7px_0_#FF4F2B]'
                }`}
              >
                {/* Mini phone survey specimen matching the exact built preset */}
                <div
                  className="mb-4 border p-3.5"
                  style={{
                    backgroundColor: built.appearance.backgroundColor,
                    borderColor: built.unselectedOption.borderColor,
                    borderRadius: `${built.appearance.radius.tl}px`,
                  }}
                >
                  <p
                    className="text-xs font-semibold"
                    style={{
                      color: built.questionTitle.color,
                      fontFamily: built.questionTitle.fontFamily,
                    }}
                  >
                    How did the setup flow feel?
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    <div
                      className="px-2 py-1 text-[10px] font-medium"
                      style={{
                        backgroundColor: built.selectedOption.backgroundColor,
                        border: `1.5px solid ${built.selectedOption.borderColor}`,
                        color: built.selectedOption.textColor,
                        borderRadius: `${built.optionList.radius}px`,
                      }}
                    >
                      Clear &amp; fast
                    </div>
                    <div
                      className="px-2 py-1 text-[10px]"
                      style={{
                        backgroundColor: built.unselectedOption.backgroundColor,
                        border: `1px solid ${built.unselectedOption.borderColor}`,
                        color: built.unselectedOption.textColor,
                        borderRadius: `${built.optionList.radius}px`,
                      }}
                    >
                      Needs polish
                    </div>
                  </div>
                  <div
                    className="mt-3 py-1.5 text-center text-[10px] font-semibold"
                    style={{
                      backgroundColor: built.cta.backgroundColor,
                      color: built.cta.textColor,
                      borderRadius: `${built.cta.radius.tl}px`,
                    }}
                  >
                    Submit
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl text-[var(--ink)]">{preset.name}</span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 bg-[#FF4F2B] px-1.5 py-0.5 font-mono-label text-[9px] font-semibold text-[#FFFDF8] uppercase">
                        <Check className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {preset.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="h-3.5 w-3.5 rounded-full border border-[var(--ink-border)]"
                        />
                      ))}
                    </div>
                    <span className="font-mono-label text-[10px] text-[var(--ink-soft)] uppercase">
                      {built.optionList.layout}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
