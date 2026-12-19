import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useSurveyStore } from '../../store/useSurveyStore';
import SpotlightCard from '../reactbits/SpotlightCard';

interface StepData {
  number: string;
  label: string;
  title: string;
  body: string;
  shotSrc: string;
  shotAlt: string;
  tag: string;
  surfaceVar: string;
  stickyTop: string;
}

const STEPS: StepData[] = [
  {
    number: '01',
    label: '(01) Content',
    title: 'Write questions & branch answers.',
    body: 'Build multi-question flows with dynamic radio lists, optional free-text comment boxes, simple answer-based routing, and a Thank You card loaded with an image, GIF, or Lottie animation.',
    shotSrc: '/shots/step-content.svg',
    shotAlt:
      'Content tab showing survey question cards, dynamic options, and Thank You configuration',
    tag: 'Questions · Branching · Media',
    surfaceVar: 'var(--paper-card)',
    stickyTop: 'lg:sticky lg:top-24',
  },
  {
    number: '02',
    label: '(02) Styling',
    title: 'Dial every pixel without CSS.',
    body: 'Set independent top-left, top-right, bottom-right, and bottom-left radii, trigger delays, backdrop tint, 7 cross-button styles, and separate typography weights across titles, subtitles, options, and buttons.',
    shotSrc: '/shots/step-styling.svg',
    shotAlt:
      'Styling tab showing per-corner radius controls, typography settings, and cross button options',
    tag: 'Per-corner radius · Type · Backdrop',
    surfaceVar: 'var(--paper-butter)',
    stickyTop: 'lg:sticky lg:top-28',
  },
  {
    number: '03',
    label: '(03) Preview & Ship',
    title: 'Test on mobile, copy JSON.',
    body: 'Every change renders inside the live phone mockup with zero save clicks. Flip through screens, verify skip logic on real taps, and export the exact campaign JSON schema for your app.',
    shotSrc: '/shots/step-preview.svg',
    shotAlt: 'Live interactive mobile phone preview alongside exported campaign JSON',
    tag: 'Instant phone preview · JSON',
    surfaceVar: 'var(--paper-card)',
    stickyTop: 'lg:sticky lg:top-32',
  },
];

export function LandingSteps() {
  const prefersReduced = useReducedMotion();
  const isDark = useSurveyStore((s) => s.ui.theme === 'dark');

  useEffect(() => {
    // Eagerly decode step preview SVG images in browser cache without blocking layout
    STEPS.forEach((s) => {
      const img = new Image();
      img.src = s.shotSrc;
    });
  }, []);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[var(--ink-border)] bg-transparent px-4 py-12 transition-colors duration-300 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[var(--ink-border)] pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[var(--ink-soft)] uppercase">
              (01) Workflow
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display mt-3 text-4xl leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)] sm:text-6xl"
            >
              Two tabs. <span className="italic">Zero guesswork.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Most survey tools bury styling three modals deep. We split authoring and craft right
            beside the phone screen.
          </p>
        </motion.div>

        {/* Native CSS sticky stacked cards with cursor spotlight borders */}
        <div className="space-y-8 pb-4">
          {STEPS.map((step) => (
            <SpotlightCard
              key={step.number}
              theme={isDark ? 'dark' : 'light'}
              spotlightColor="#FF4F2B"
              intensity={isDark ? 0.16 : 0.1}
              borderGlow={0.85}
              proximity={110}
              spotlightSize={320}
              grain={0}
              className={`${step.stickyTop} !rounded-none !border !border-[var(--ink-border)] !p-4 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:!border-[#FF4F2B] sm:!p-9`}
              style={
                {
                  '--spotlight-card-surface': step.surfaceVar,
                  backgroundColor: step.surfaceVar,
                  boxShadow: '6px 6px 0 var(--shadow-hard)',
                  color: 'var(--ink)',
                } as React.CSSProperties
              }
            >
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl leading-none text-[var(--ink)] sm:text-6xl">
                      {step.number}
                    </span>
                    <span className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[var(--ink-soft)] uppercase">
                      {step.label}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-3xl leading-[1.1] text-[var(--ink)] sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {step.body}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden border border-[var(--ink-border)] bg-[var(--paper)] shadow-[4px_4px_0_var(--shadow-hard)]">
                    <div className="flex items-center justify-between border-b border-[var(--ink-border)] bg-[var(--paper-card)] px-3 py-1.5">
                      <span className="font-mono-label text-[10px] tracking-[0.08em] text-[var(--ink-soft)] uppercase">
                        {step.tag}
                      </span>
                      <span className="flex items-center gap-1" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full border border-[var(--ink-border)]" />
                        <span className="h-2 w-2 rounded-full border border-[var(--ink-border)] bg-[#FF4F2B]" />
                      </span>
                    </div>
                    <img
                      src={step.shotSrc}
                      alt={step.shotAlt}
                      loading="lazy"
                      className="h-44 w-full object-cover object-top sm:h-64"
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
