import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { useSurveyStore } from './store/useSurveyStore';
import { AppShell } from './components/layout/AppShell';
import { ContentTab } from './components/content/ContentTab';
import { StylingTab } from './components/styling/StylingTab';
import { SurveyPreview } from './components/preview/SurveyPreview';
import { ToastContainer } from './components/ui/ToastContainer';

export function App() {
  const activeTab = useSurveyStore((s) => s.ui.activeTab);

  return (
    <MotionConfig reducedMotion="user">
      <AppShell
        leftPanel={
          <AnimatePresence mode="wait">
            {activeTab === 'content' ? (
              <motion.div
                key="content-tab"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <ContentTab />
              </motion.div>
            ) : (
              <motion.div
                key="styling-tab"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <StylingTab />
              </motion.div>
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
