import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { BRAND_NAME } from '../../constants/brand';
import { track } from '../../utils/analytics';

const FAQ_ITEMS = [
  {
    q: 'Why is there no save button in the builder?',
    a: 'Every edit—copy, options, colors, and logic—updates the live phone immediately and autosaves to localStorage with Undo/Redo support.',
  },
  {
    q: 'How does answer-based branching logic work?',
    a: 'Attach rules to any option to jump to a specific question, skip to the Thank You screen, or close the survey right away.',
  },
  {
    q: 'What media formats can I upload to the Thank You screen?',
    a: `PNG, JPG, JPEG, GIF, and Lottie (.json) files up to 5 MB. ${BRAND_NAME} validates Lottie files and loops them inside the phone preview.`,
  },
  {
    q: 'How do I ship a survey I designed into my own app?',
    a: 'Export or import your full campaign JSON anytime, or open the Embed modal in /app to copy a ready React TSX or HTML/JS snippet.',
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function LandingFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
        <div className="text-center lg:col-span-4 lg:text-left">
          <p className="font-mono-label text-xs tracking-[0.16em] text-[var(--ink-soft)] uppercase">
            (04) Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-3 text-4xl leading-[1.06] text-[var(--ink)] sm:text-5xl"
          >
            Straight answers, <em className="italic">no pitch</em>.
          </h2>
        </div>

        <div className="border-t border-[var(--ink-border)] lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="border-b border-[var(--ink-border)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpenIdx(isOpen ? null : idx);
                    track('faq_toggle', { question: item.q, open: !isOpen });
                  }}
                  className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#FF4F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4F2B]"
                >
                  <span className="text-base font-medium text-[var(--ink)] transition-colors group-hover:text-[#FF4F2B] sm:text-lg">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--ink-border)] text-[var(--ink)] transition-colors duration-200 group-hover:border-[#FF4F2B] group-hover:bg-[#FF4F2B] group-hover:text-[#FFFDF8]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="pb-5 pr-10 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
