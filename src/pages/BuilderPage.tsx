import { useEffect } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { useSurveyStore } from '../store/useSurveyStore';
import { useToastStore } from '../store/useToastStore';
import { consumePendingBuilderConfig } from '../utils/configTransfer';
import { loadBuilderFonts } from '../utils/loadFonts';
import { AppShell } from '../components/layout/AppShell';
import { ContentTab } from '../components/content/ContentTab';
import { StylingTab } from '../components/styling/StylingTab';
import { ReportsPage } from '../components/reports/ReportsPage';
import { SurveyPreview } from '../components/preview/SurveyPreview';
import { ToastContainer } from '../components/ui/ToastContainer';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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
            <motion.div
              key="reports-page"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
            >
              <ReportsPage />
            </motion.div>
          ) : undefined
        }
        leftPanel={
          activeTab === 'styling' ? (
            <motion.div
              key="styling-tab"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
            >
              <StylingTab />
            </motion.div>
          ) : (
            <motion.div
              key="content-tab"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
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
