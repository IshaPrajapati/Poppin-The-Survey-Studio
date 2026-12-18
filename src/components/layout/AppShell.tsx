import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Smartphone, X } from 'lucide-react';
import { Header } from './Header';

interface AppShellProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
}

export function AppShell({ leftPanel, rightPanel }: AppShellProps) {
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B0D17] dark:text-slate-100">
      {/* Animated mesh gradient backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-blob-1 absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[130px] dark:bg-violet-600/25" />
        <div className="animate-blob-2 absolute right-[-120px] top-[15%] h-[460px] w-[460px] rounded-full bg-indigo-600/15 blur-[130px] dark:bg-indigo-500/20" />
        <div className="animate-blob-1 absolute bottom-[-140px] left-[25%] h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-[130px] dark:bg-cyan-500/15" />
        <div className="animate-blob-2 absolute bottom-[10%] right-[10%] h-[340px] w-[340px] rounded-full bg-pink-500/10 blur-[120px] dark:bg-pink-500/15" />
        <div className="bg-noise absolute inset-0" />
      </div>

      <Header />

      {/* Main split layout */}
      <main className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left: Configuration Panel (~60% -> 7 cols) */}
        <section aria-label="Survey configuration" className="min-w-0 pb-20 lg:col-span-7 lg:pb-8">
          {leftPanel}
        </section>

        {/* Right: Sticky Live Mobile Preview (~40% -> 5 cols) */}
        <aside aria-label="Live mobile preview" className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[74px] flex min-h-[calc(100vh-96px)] flex-col items-center justify-center">
            {rightPanel}
          </div>
        </aside>
      </main>

      {/* Mobile floating Preview button */}
      <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePreviewOpen(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/35 transition hover:brightness-110 active:scale-95"
        >
          <Smartphone className="h-4 w-4" />
          <span>Preview</span>
        </button>
      </div>

      {/* Mobile slide-up preview drawer */}
      <AnimatePresence>
        {mobilePreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobilePreviewOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[94vh] w-full flex-col items-center overflow-y-auto rounded-t-3xl border-t border-white/10 bg-slate-100 p-4 pb-8 dark:bg-[#0F1322]"
            >
              <div className="mb-3 flex w-full max-w-md items-center justify-between">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  Live Mobile Preview
                </span>
                <button
                  type="button"
                  aria-label="Close preview drawer"
                  onClick={() => setMobilePreviewOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {rightPanel}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
