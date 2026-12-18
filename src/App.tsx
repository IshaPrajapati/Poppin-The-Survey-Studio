import { lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { useSurveyStore } from './store/useSurveyStore';
import { AppShell } from './components/layout/AppShell';
import { ContentTab } from './components/content/ContentTab';
import { SurveyPreview } from './components/preview/SurveyPreview';
import { ToastContainer } from './components/ui/ToastContainer';

const StylingTab = lazy(() =>
  import('./components/styling/StylingTab').then((m) => ({ default: m.StylingTab })),
);
const ReportsPage = lazy(() =>
  import('./components/reports/ReportsPage').then((m) => ({ default: m.ReportsPage })),
);

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function PanelFallback() {
  return (
    <div className="space-y-3">
      <div className="h-24 rounded-xl border border-black/[0.1] bg-[#faf8f3] dark:border-white/[0.08] dark:bg-[#19191b]" />
      <div className="h-44 rounded-xl border border-black/[0.1] bg-[#faf8f3] dark:border-white/[0.08] dark:bg-[#19191b]" />
    </div>
  );
}

export function App() {
  const activeTab = useSurveyStore((s) => s.ui.activeTab);

  return (
    <MotionConfig reducedMotion="user">
      <AppShell
        fullWidthContent={
          activeTab === 'reports' ? (
            <Suspense fallback={<PanelFallback />}>
              <motion.div
                key="reports-page"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <ReportsPage />
              </motion.div>
            </Suspense>
          ) : undefined
        }
        leftPanel={
          <AnimatePresence mode="wait">
            {activeTab === 'content' ? (
              <motion.div
                key="content-tab"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
              >
                <ContentTab />
              </motion.div>
            ) : (
              <Suspense fallback={<PanelFallback />}>
                <motion.div
                  key="styling-tab"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                >
                  <StylingTab />
                </motion.div>
              </Suspense>
            )}
          </AnimatePresence>
        }
        rightPanel={<SurveyPreview />}
      />
      <ToastContainer />
    </MotionConfig>
  );
}

export default App;
