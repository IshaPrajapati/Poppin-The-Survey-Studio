import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Smartphone, X } from 'lucide-react';
import { Header } from './Header';

interface AppShellProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  fullWidthContent?: ReactNode;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function AppShell({ leftPanel, rightPanel, fullWidthContent }: AppShellProps) {
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div className="min-h-screen bg-[#eeeae2] text-[#1e293b] transition-colors duration-300 ease-out dark:bg-[#141415] dark:text-[#ededed]">
      <Header />

      {fullWidthContent ? (
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">{fullWidthContent}</main>
      ) : (
        <>
          {/* Main split layout: 60% editor / 40% specimen */}
          <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-12">
            <section
              aria-label="Survey configuration"
              className="min-w-0 pb-20 lg:col-span-7 lg:pb-8"
            >
              {leftPanel}
            </section>

            {isDesktop && (
              <aside aria-label="Live mobile preview" className="lg:col-span-5">
                <div className="sticky top-20 flex min-h-[calc(100vh-104px)] flex-col items-center justify-center">
                  {rightPanel}
                </div>
              </aside>
            )}
          </main>

          {/* Mobile floating Preview trigger */}
          {!isDesktop && (
            <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
              <button
                type="button"
                onClick={() => setMobilePreviewOpen(true)}
                className="flex h-10 items-center gap-2 rounded-lg bg-[#1e293b] px-4 text-sm font-medium text-[#faf8f3] shadow-md transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98] dark:bg-[#ededed] dark:text-[#141415]"
              >
                <Smartphone className="h-4 w-4" strokeWidth={1.5} />
                <span>Preview</span>
              </button>
            </div>
          )}
        </>
      )}

      {/* Mobile slide-up preview drawer */}
      <AnimatePresence>
        {!isDesktop && mobilePreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 lg:hidden"
            onClick={() => setMobilePreviewOpen(false)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full flex-col items-center overflow-y-auto rounded-t-2xl border-t border-black/[0.1] bg-[#eeeae2] px-3 pt-4 pb-8 dark:border-white/[0.08] dark:bg-[#141415] sm:p-4 sm:pb-8"
            >
              <div className="mb-3 flex w-full max-w-md items-center justify-between">
                <span className="text-sm font-medium text-[#1e293b] dark:text-[#ededed]">
                  Device preview
                </span>
                <button
                  type="button"
                  aria-label="Close preview drawer"
                  onClick={() => setMobilePreviewOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.1] bg-[#f1eee6] text-[#475569] transition-colors hover:text-[#1e293b] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:text-[#ededed]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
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
