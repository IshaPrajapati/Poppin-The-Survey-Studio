import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Code2, Copy, X } from 'lucide-react';
import clsx from 'clsx';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import type { SurveyCampaignConfig } from '../../types/survey';

interface EmbedCodeModalProps {
  open: boolean;
  onClose: () => void;
}

type CodeTab = 'react' | 'vanilla' | 'json';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function EmbedCodeModal({ open, onClose }: EmbedCodeModalProps) {
  const introduction = useSurveyStore((s) => s.introduction);
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);
  const showToast = useToastStore((s) => s.showToast);

  const [tab, setTab] = useState<CodeTab>('react');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const configObject: SurveyCampaignConfig = useMemo(
    () => ({
      introduction,
      questions,
      thankYou: {
        ...thankYou,
        media: thankYou.media
          ? {
              kind: thankYou.media.kind,
              name: thankYou.media.name,
              src:
                thankYou.media.src.length > 120
                  ? `${thankYou.media.src.slice(0, 64)}... /* base64 media */`
                  : thankYou.media.src,
            }
          : null,
      },
      styling,
    }),
    [introduction, questions, thankYou, styling],
  );

  const codeString = useMemo(() => {
    const json = JSON.stringify(configObject, null, 2);
    if (tab === 'json') return json;
    if (tab === 'vanilla') {
      return `<script src="https://cdn.surveystudio.example/sdk.js" defer></script>
<script>
  window.addEventListener('DOMContentLoaded', () => {
    window.SurveyStudio.mount({
      delaySeconds: ${styling.appearance.delaySeconds},
      campaign: ${json.replace(/\n/g, '\n      ')}
    });
  });
</script>`;
    }
    return `import { SurveyModal } from '@survey-studio/react';

const campaignConfig = ${json};

export function AppSurvey() {
  return (
    <SurveyModal
      config={campaignConfig}
      onComplete={(responses) => {
        console.info('Survey completed:', responses);
      }}
    />
  );
}`;
  }, [configObject, styling.appearance.delaySeconds, tab]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopied(true);
      showToast('Code copied to clipboard', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Clipboard access unavailable', 'warning');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Embed and SDK code"
            className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-black/[0.12] bg-[#faf8f3] shadow-2xl dark:border-white/[0.1] dark:bg-[#19191b]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/[0.1] bg-[#f4f1ea] px-5 py-3.5 dark:border-white/[0.08] dark:bg-transparent">
              <div className="flex items-center gap-2.5">
                <Code2 className="h-4 w-4 text-[#2563eb] dark:text-[#3b82f6]" strokeWidth={1.5} />
                <div>
                  <h2 className="text-sm font-medium text-[#171717] dark:text-[#ededed]">
                    Embed & SDK snippet
                  </h2>
                  <p className="text-xs text-[#737373] dark:text-[#85858b]">
                    Live configuration generated from your current campaign state
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close embed modal"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/[0.08] text-[#525252] transition-colors hover:bg-[#f4f4f5] hover:text-[#171717] dark:border-white/[0.08] dark:text-[#a1a1a6] dark:hover:bg-[#232325] dark:hover:text-[#ededed]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Sub-tabs + Copy */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] bg-[#f3f0e8] px-5 py-2.5 dark:border-white/[0.06] dark:bg-[#141415]">
              <div className="flex items-center gap-1 rounded-lg border border-black/[0.1] bg-[#e8e4da] p-0.5 dark:border-white/[0.08] dark:bg-[#19191b]">
                {(
                  [
                    { id: 'react', label: 'React TSX' },
                    { id: 'vanilla', label: 'HTML / JS' },
                    { id: 'json', label: 'JSON Config' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={clsx(
                      'h-7 rounded-md px-3 text-xs font-medium transition-colors duration-150',
                      tab === t.id
                        ? 'bg-[#faf8f3] text-[#1e293b] shadow-xs dark:bg-[#232325] dark:text-[#ededed]'
                        : 'text-[#64748b] hover:text-[#1e293b] dark:text-[#85858b] dark:hover:text-[#ededed]',
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#171717] px-3 text-xs font-medium text-white transition-opacity duration-150 hover:opacity-90 dark:bg-[#ededed] dark:text-[#141415] active:scale-[0.98]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                ) : (
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                )}
                <span>{copied ? 'Copied' : 'Copy snippet'}</span>
              </button>
            </div>

            {/* Code Preview */}
            <div className="overflow-auto bg-[#0f0f10] p-5">
              <pre className="font-mono-spec text-xs leading-relaxed text-[#ededed]">
                <code>{codeString}</code>
              </pre>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
