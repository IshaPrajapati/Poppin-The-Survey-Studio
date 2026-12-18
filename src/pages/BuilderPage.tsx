import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { useSurveyStore } from '../store/useSurveyStore';
import { useToastStore } from '../store/useToastStore';
import { consumePendingBuilderConfig } from '../utils/configTransfer';
import { loadBuilderFonts } from '../utils/loadFonts';
import { AppShell } from '../components/layout/AppShell';
import { ContentTab } from '../components/content/ContentTab';
import { StylingTab } from '../components/styling/StylingTab';
import { SurveyPreview } from '../components/preview/SurveyPreview';
import { ToastContainer } from '../components/ui/ToastContainer';

const ReportsPage = lazy(() =>
  import('../components/reports/ReportsPage').then((m) => ({ default: m.ReportsPage })),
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

export function BuilderPage() {
  const activeTab = useSurveyStore((s) => s.ui.activeTab);
  const importCampaign = useSurveyStore((s) => s.importCampaign);
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    loadBuilderFonts();
  }, []);

  useEffect(() => {
    const pending = consumePendingBuilderConfig();
    if (pending) {
      importCampaign(pending);
      showToast('Loaded your hero preview design into Builder', 'success');
    }
  }, [importCampaign, showToast]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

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
          activeTab === 'styling' ? (
            <motion.div
              key="styling-tab"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <StylingTab />
            </motion.div>
          ) : (
            <motion.div
              key="content-tab"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
            >
              <ContentTab />
            </motion.div>
          )
        }
        rightPanel={<SurveyPreview />}
      />
      <ToastContainer />
    </MotionConfig>
  );
}

export default BuilderPage;
