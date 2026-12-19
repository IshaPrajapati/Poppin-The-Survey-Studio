import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useSurveyStore } from '../store/useSurveyStore';
import { prefetchBuilderRoute } from '../utils/prefetch';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { InteractiveDotGrid } from '../components/landing/InteractiveDotGrid';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingMarquee } from '../components/landing/LandingMarquee';
import { LandingSteps } from '../components/landing/LandingSteps';
import { LandingBento } from '../components/landing/LandingBento';
import { LandingPresetsGallery } from '../components/landing/LandingPresetsGallery';
import { LandingFaq } from '../components/landing/LandingFaq';
import { LandingFooter } from '../components/landing/LandingFooter';
import { LandingQuickNav } from '../components/landing/LandingQuickNav';
import { ToastContainer } from '../components/ui/ToastContainer';

export function LandingPage() {
  const theme = useSurveyStore((s) => s.ui.theme);
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#111113' : '#F4EFE6');
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) metaScheme.setAttribute('content', isDark ? 'dark' : 'light');
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Preload Builder route early after first paint so tapping Builder on mobile feels instant
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(() => prefetchBuilderRoute(), { timeout: 350 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetchBuilderRoute, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="paper-grain relative min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased transition-colors duration-300 selection:bg-[#FF4F2B] selection:text-[#FFFDF8]"
      >
        <InteractiveDotGrid />

        <LandingNavbar onOpenQuickNav={() => setQuickNavOpen(true)} />

        <main id="main-content" className="relative z-[1]">
          <LandingHero />
          <LandingMarquee />
          <LandingSteps />
          <LandingBento />
          <LandingPresetsGallery />
          <LandingFaq />
        </main>

        <div className="relative z-[1]">
          <LandingFooter />
        </div>

        <LandingQuickNav open={quickNavOpen} onOpenChange={setQuickNavOpen} />
        <ToastContainer />
      </div>
    </MotionConfig>
  );
}

export default LandingPage;
