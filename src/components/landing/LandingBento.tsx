import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus, Trash2, X, ArrowRight, Sparkles } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { REAL_BUILDER_COUNTS } from '../../data/builderMetadata';
import SpotlightCard from '../reactbits/SpotlightCard';

export function LandingBento() {
  const prefersReduced = useReducedMotion();
  const isDark = useSurveyStore((s) => s.ui.theme === 'dark');

  const [options, setOptions] = useState(['Too many fields', 'Unclear pricing', 'Missing feature']);
  const [logicTarget, setLogicTarget] = useState<'thankyou' | 'followup' | 'end'>('thankyou');
  const [radiusHover, setRadiusHover] = useState(false);
  const [thankMedia, setThankMedia] = useState<'Lottie' | 'GIF' | 'Image'>('Lottie');

  const canDeleteOption = options.length > REAL_BUILDER_COUNTS.minOptions;

  const handleAddOption = () => {
    setOptions((prev) =>
      prev.length >= 4
        ? ['Too many fields', 'Unclear pricing']
        : [...prev, `Option ${prev.length + 1}`],
    );
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-b border-[var(--ink-border)] bg-transparent px-4 py-12 transition-colors duration-300 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col items-center justify-between gap-3 text-center sm:mb-12 md:flex-row md:items-end md:gap-4 md:text-left"
        >
          <div>
            <p className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[var(--ink-soft)] uppercase">
              (02) Product Anatomy
            </p>
            <h2
              id="features-heading"
              className="font-display mt-3 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)] sm:text-6xl"
            >
              Real controls, <span className="italic">not mockups.</span>
            </h2>
          </div>
          <p className="font-mono-label text-xs text-[var(--ink-soft)] uppercase">
            Interactive previews
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-12">
          {/* Tile 1: Dynamic Options (7 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor="#FF4F2B"
              intensity={0.11}
              borderGlow={0.75}
              grain={0}
              className="h-full !rounded-none !border !border-[var(--ink-border)] !bg-[var(--paper-card)] !p-4 !shadow-[4px_4px_0_var(--shadow-hard)] transition-[border-color,box-shadow] duration-200 sm:!p-6 sm:!shadow-[6px_6px_0_var(--shadow-hard)]"
            >
              <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:items-start sm:gap-4 sm:text-left">
                <div>
                  <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
                    Dynamic options
                  </span>
                  <p className="mt-1 text-base font-medium text-[var(--ink)]">
                    Add, reorder, or remove answer rows right inside the flow.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 border border-[var(--ink-border)] bg-[var(--paper-subtle)] px-3 py-1.5 font-mono-label text-[10px] font-semibold text-[var(--ink)] uppercase transition-colors hover:bg-[#F6D86B] hover:text-[#141414]"
                >
                  <Plus className="h-3 w-3" />
                  {options.length >= 4 ? 'Reset' : 'Add row'}
                </button>
              </div>

              <div className="mt-5 space-y-2">
                {options.map((opt, idx) => (
                  <div
                    key={`${opt}-${idx}`}
                    className="flex items-center justify-between border border-[var(--ink-border)] bg-[var(--paper-subtle)]/70 px-3 py-2 text-sm text-[var(--ink)] transition-all duration-150 hover:translate-x-0.5 hover:border-[#FF4F2B]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono-label text-[10px] text-[var(--ink-soft)]">
                        0{idx + 1}
                      </span>
                      <span>{opt}</span>
                    </span>
                    <button
                      type="button"
                      disabled={!canDeleteOption}
                      aria-label={
                        canDeleteOption
                          ? `Remove ${opt}`
                          : `Minimum ${REAL_BUILDER_COUNTS.minOptions} options required`
                      }
                      onClick={() =>
                        canDeleteOption && setOptions((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className={`transition-colors ${
                        canDeleteOption
                          ? 'cursor-pointer text-[var(--ink-soft)] hover:text-[#FF4F2B]'
                          : 'cursor-not-allowed text-[var(--ink-soft)] opacity-35'
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 2: Answer-based Logic (5 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor="#FF4F2B"
              intensity={0.11}
              borderGlow={0.75}
              grain={0}
              className="h-full !rounded-none !border !border-[var(--ink-border)] !bg-[var(--paper-card)] !p-4 !shadow-[4px_4px_0_var(--shadow-hard)] transition-[border-color,box-shadow] duration-200 sm:!p-6 sm:!shadow-[6px_6px_0_var(--shadow-hard)]"
            >
              <div className="text-center sm:text-left">
                <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
                  Answer-based logic
                </span>
                <p className="mt-1 text-base font-medium text-[var(--ink)]">
                  Branch any answer to another question, Thank You, or close.
                </p>
              </div>

              <div className="mt-5 border border-[var(--ink-border)] bg-[var(--paper-subtle)]/70 p-4 text-center sm:mt-6 sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[var(--ink)] sm:justify-start">
                  <span className="font-mono-label text-[10px] text-[var(--ink-soft)] uppercase">
                    If
                  </span>
                  <span className="border border-[var(--ink-border)] bg-[var(--paper-card)] px-2 py-1 font-medium">
                    Answer = &quot;No&quot;
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() =>
                      setLogicTarget((t) =>
                        t === 'thankyou' ? 'followup' : t === 'followup' ? 'end' : 'thankyou',
                      )
                    }
                    className="cursor-pointer border border-[var(--ink-border)] bg-[#FF4F2B] px-2.5 py-1 font-mono-label text-[10px] font-semibold text-[#FFFDF8] uppercase shadow-[2px_2px_0_var(--shadow-hard)] transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    {logicTarget === 'thankyou'
                      ? 'Go -> Thank You'
                      : logicTarget === 'followup'
                        ? 'Go -> Question 2'
                        : 'End survey'}
                  </button>
                </div>
                <p className="mt-3 font-mono-label text-[10px] text-[var(--ink-soft)]">
                  Tap red target chip to test routing.
                </p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 3: Per-Corner Radius (5 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor="#FF4F2B"
              intensity={0.11}
              borderGlow={0.75}
              grain={0}
              className="h-full !rounded-none !border !border-[var(--ink-border)] !bg-[var(--paper-card)] !p-4 !shadow-[4px_4px_0_var(--shadow-hard)] transition-[border-color,box-shadow] duration-200 sm:!p-6 sm:!shadow-[6px_6px_0_var(--shadow-hard)]"
            >
              <div className="text-center sm:text-left">
                <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
                  Per-corner radius
                </span>
                <p className="mt-1 text-base font-medium text-[var(--ink)]">
                  Shape every popup corner cleanly with display delay &amp; backdrop tint.
                </p>
              </div>

              <div
                onMouseEnter={() => setRadiusHover(true)}
                onMouseLeave={() => setRadiusHover(false)}
                onClick={() => setRadiusHover((v) => !v)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setRadiusHover((v) => !v);
                  }
                }}
                aria-label="Toggle asymmetric corner radius preview"
                className="mt-5 flex cursor-pointer flex-col items-center justify-between gap-3 border border-[var(--ink-border)] bg-[var(--paper-subtle)]/75 p-4 text-center transition-all duration-300 hover:border-[#FF4F2B] sm:flex-row sm:gap-4 sm:text-left"
                style={{
                  borderTopLeftRadius: radiusHover ? 24 : 4,
                  borderTopRightRadius: radiusHover ? 4 : 20,
                  borderBottomRightRadius: radiusHover ? 24 : 4,
                  borderBottomLeftRadius: radiusHover ? 4 : 20,
                }}
              >
                <div>
                  <div className="font-mono-label text-[11px] font-semibold text-[var(--ink)]">
                    {radiusHover ? '24 · 4 · 24 · 4 px' : '4 · 20 · 4 · 20 px'}
                  </div>
                  <div className="mt-1 text-xs text-[var(--ink-muted)]">
                    Hover or tap card to morph corners
                  </div>
                </div>
                <span className="h-7 w-7 shrink-0 border border-[#141414] bg-[#F6D86B]" />
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Tile 4: Thank You Media & Custom Close (7 cols) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.99 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <SpotlightCard
              theme={isDark ? 'dark' : 'light'}
              spotlightColor="#FF4F2B"
              intensity={0.11}
              borderGlow={0.75}
              grain={0}
              className="h-full !rounded-none !border !border-[var(--ink-border)] !bg-[var(--paper-card)] !p-4 !shadow-[4px_4px_0_var(--shadow-hard)] transition-[border-color,box-shadow] duration-200 sm:!p-6 sm:!shadow-[6px_6px_0_var(--shadow-hard)]"
            >
              <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:items-start sm:text-left">
                <div>
                  <span className="font-mono-label text-[10px] tracking-[0.12em] text-[var(--ink-soft)] uppercase">
                    Thank you screen &amp; close styles
                  </span>
                  <p className="mt-1 text-base font-medium text-[var(--ink)]">
                    Attach Lottie, GIF, or image media, custom SVG close buttons, and redirect
                    actions.
                  </p>
                </div>
                <div className="flex shrink-0 border border-[var(--ink-border)]">
                  {(['Lottie', 'GIF', 'Image'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setThankMedia(mode)}
                      className={`cursor-pointer px-2.5 py-1 font-mono-label text-[10px] uppercase transition-colors ${
                        thankMedia === mode
                          ? 'bg-[var(--ink)] text-[var(--paper-card)]'
                          : 'bg-[var(--paper-card)] text-[var(--ink)] hover:text-[#FF4F2B]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative mt-5 flex flex-col items-center gap-3 border border-[var(--ink-border)] bg-[var(--paper-subtle)]/75 p-4 text-center sm:flex-row sm:gap-4 sm:text-left">
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--ink-border)] bg-[var(--paper-card)] text-[var(--ink)]"
                  title="Custom close button"
                >
                  <X className="h-3 w-3" />
                </span>
                <motion.div
                  animate={
                    prefersReduced || thankMedia !== 'Lottie'
                      ? undefined
                      : { scale: [1, 1.08, 1], rotate: [0, 6, -6, 0] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#141414] bg-[#2F5D3A] text-[#FFFDF8]"
                  aria-hidden="true"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>
                <div className="sm:pr-8">
                  <p className="font-display text-xl leading-[1.15] text-[var(--ink)]">
                    Response recorded
                  </p>
                  <p className="font-mono-label mt-0.5 text-[10px] text-[var(--ink-soft)] uppercase">
                    {thankMedia} media · Redirect via Close, URL, or Restart
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
