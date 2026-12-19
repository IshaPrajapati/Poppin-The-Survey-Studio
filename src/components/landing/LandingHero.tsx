import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { track } from '../../utils/analytics';
import { buildBuilderLinkWithConfig, stashHeroConfigForBuilder } from '../../utils/configTransfer';
import { prefetchBuilderRoute } from '../../utils/prefetch';
import Magnet from '../reactbits/Magnet';
import ClickSpark from '../reactbits/ClickSpark';
import { HeroLiveControls, LandingHeroPhone } from './LandingHeroPhone';

const HERO_LINE_WORDS = ['Survey', 'popups,', 'designed'];

export function LandingHero() {
  const prefersReduced = useReducedMotion();
  const introduction = useSurveyStore((s) => s.introduction);
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);

  const replayFnRef = useRef<(() => void) | null>(null);

  const currentConfig = { introduction, questions, thankYou, styling };
  const builderHref = buildBuilderLinkWithConfig(currentConfig);

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden border-b border-[var(--ink-border)] bg-transparent transition-colors duration-300"
    >
      <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 gap-6 px-4 pt-5 pb-8 sm:gap-8 sm:px-8 sm:pt-9 sm:pb-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-12">
        {/* Left 7 Columns — Editorial headline, CTAs, and live interactive store controls */}
        <div className="relative lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-mono-label border border-[var(--ink-border)] bg-[var(--paper-card)] px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[var(--ink)] uppercase">
              (00) In-app survey studio
            </span>
          </div>

          <h1
            className="font-display text-left font-normal tracking-[-0.02em] text-[var(--ink)]"
            style={{ fontSize: 'clamp(2.35rem, 6.2vw, 5.75rem)', lineHeight: 1.05 }}
          >
            <span className="flex flex-wrap gap-x-[0.26em] pb-2">
              {HERO_LINE_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={prefersReduced ? undefined : { y: -4, color: '#FF4F2B' }}
                  whileTap={prefersReduced ? undefined : { y: -2, scale: 0.98, color: '#FF4F2B' }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block cursor-default transition-colors duration-150"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={prefersReduced ? undefined : { x: 4, color: '#FF4F2B' }}
              whileTap={prefersReduced ? undefined : { scale: 0.985, color: '#FF4F2B' }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="block cursor-default pb-1 italic text-[var(--ink)] transition-colors duration-200 hover:text-[#FF4F2B]"
            >
              while you watch.
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-[17px]"
          >
            Edit Content and Styling beside a live mobile preview while Reports, Flow map, and Embed
            code stay one click away—with branching logic, per-corner radius, and JSON export.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6 sm:gap-6"
          >
            <ClickSpark
              sparkColor="#FF4F2B"
              sparkSize={8}
              sparkRadius={20}
              sparkCount={7}
              disabled={Boolean(prefersReduced)}
              className="inline-block"
            >
              <Magnet magnetStrength={0.25} maxOffset={10} disabled={Boolean(prefersReduced)}>
                <Link
                  to={builderHref}
                  onMouseEnter={prefetchBuilderRoute}
                  onFocus={prefetchBuilderRoute}
                  onClick={() => {
                    stashHeroConfigForBuilder(currentConfig);
                    track('cta_open_builder_hero');
                  }}
                  className="group inline-flex items-center gap-2.5 border border-[var(--ink-border)] bg-[#FF4F2B] px-5 py-3 text-sm font-semibold text-[#FFFDF8] shadow-[4px_4px_0_var(--shadow-hard)] transition-transform duration-150 ease-out active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_var(--shadow-hard)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4F2B] sm:gap-3 sm:px-6 sm:py-3.5 sm:shadow-[6px_6px_0_var(--shadow-hard)]"
                >
                  <span>Open the builder</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Magnet>
            </ClickSpark>

            <a
              href="#how-it-works"
              className="font-mono-label border-b border-[var(--ink-border)] pb-1 text-xs font-medium tracking-[0.1em] text-[var(--ink)] uppercase transition-colors duration-200 hover:border-[#FF4F2B] hover:text-[#FF4F2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4F2B]"
            >
              See how it works
            </a>
          </motion.div>

          {/* Live interactive builder controls replacing previous static loop */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <HeroLiveControls onReplay={() => replayFnRef.current?.()} />
          </motion.div>
        </div>

        {/* Right 5 Columns — Real interactive SurveyPreview phone */}
        <motion.div
          id="hero-preview"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 lg:col-span-5"
        >
          <LandingHeroPhone
            onReplayReady={(fn) => {
              replayFnRef.current = fn;
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
