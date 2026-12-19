import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import StarBorder from './vendor/StarBorder';
import Magnet from '../reactbits/Magnet';
import ClickSpark from '../reactbits/ClickSpark';
import { useSurveyStore } from '../../store/useSurveyStore';
import { useToastStore } from '../../store/useToastStore';
import { track } from '../../utils/analytics';
import { buildBuilderLinkWithConfig, stashHeroConfigForBuilder } from '../../utils/configTransfer';
import { prefetchBuilderRoute } from '../../utils/prefetch';
import {
  AUTHOR_EMAIL,
  AUTHOR_LINKEDIN_URL,
  AUTHOR_NAME,
  BRAND_COPYRIGHT,
  BRAND_GITHUB_URL,
  BRAND_NAME,
} from '../../constants/brand';

const TOPICS = ['Feedback', 'Partnership', 'Bug report'] as const;

export function LandingFooter() {
  const prefersReduced = useReducedMotion();
  const introduction = useSurveyStore((s) => s.introduction);
  const questions = useSurveyStore((s) => s.questions);
  const thankYou = useSurveyStore((s) => s.thankYou);
  const styling = useSurveyStore((s) => s.styling);
  const showToast = useToastStore((s) => s.showToast);

  const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Feedback');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentConfig = { introduction, questions, thankYou, styling };
  const builderHref = buildBuilderLinkWithConfig(currentConfig);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
      showToast(`Copied ${AUTHOR_EMAIL}`, 'info');
    } catch {
      window.location.href = `mailto:${AUTHOR_EMAIL}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) {
      showToast('Please enter your email and a short note', 'warning');
      return;
    }
    setSent(true);
    track('contact_form_submit', { topic });
    showToast(`Message recorded (${topic}) — thank you!`, 'success');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setSent(false), 3000);
  };

  return (
    <footer className="border-t border-[var(--ink-border)] bg-[#141414] text-[#F4EFE6]">
      {/* Top Dark Editorial CTA + Contact Us grid */}
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-4 pt-14 pb-12 sm:gap-12 sm:px-8 sm:pt-24 sm:pb-20 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <p className="font-mono-label text-[11px] font-medium tracking-[0.14em] text-[#F4EFE6]/60 uppercase">
            (05) Start shipping
          </p>

          <h2 className="font-display mt-5 max-w-2xl text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.04] font-normal tracking-[-0.02em] text-[#F4EFE6]">
            Build your first survey in <span className="italic text-[#F6D86B]">two minutes.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F4EFE6]/75 sm:text-lg">
            Zero signup wall. Open the studio, test inside the phone frame, and copy your campaign
            JSON straight into production.
          </p>

          <div className="mt-9">
            <ClickSpark
              sparkColor="#FF4F2B"
              sparkSize={8}
              sparkRadius={22}
              sparkCount={8}
              disabled={Boolean(prefersReduced)}
              className="inline-block"
            >
              <Magnet magnetStrength={0.25} maxOffset={12} disabled={Boolean(prefersReduced)}>
                <StarBorder
                  as="div"
                  theme="dark"
                  color="#FF4F2B"
                  trailColor="#F6D86B"
                  radius={2}
                  thickness={1.5}
                  hover={prefersReduced ? 'none' : 'lap'}
                  backgroundColor="transparent"
                  className="!p-0"
                >
                  <Link
                    to={builderHref}
                    onMouseEnter={prefetchBuilderRoute}
                    onFocus={prefetchBuilderRoute}
                    onClick={() => {
                      stashHeroConfigForBuilder(currentConfig);
                      track('cta_open_builder_footer');
                    }}
                    className="group inline-flex items-center gap-3 border border-[#F4EFE6] bg-[#FF4F2B] px-7 py-4 text-sm font-semibold text-[#FFFDF8] shadow-[6px_6px_0_#F4EFE6] transition-transform duration-150 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6D86B]"
                  >
                    <span>Open the builder</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </StarBorder>
              </Magnet>
            </ClickSpark>
          </div>
        </div>

        {/* Contact Us card with Email, LinkedIn & GitHub */}
        <div
          id="contact"
          className="border border-[#F4EFE6]/25 bg-[#1B1B1E] p-4 shadow-[4px_4px_0_#000000] sm:p-6 sm:shadow-[6px_6px_0_#000000] lg:col-span-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F4EFE6]/15 pb-3">
            <span className="font-mono-label text-[11px] tracking-[0.14em] text-[#F6D86B] uppercase">
              Contact us
            </span>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              title="Copy email address"
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono-label text-[11px] text-[#F4EFE6]/85 transition-colors hover:text-[#FF4F2B]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{AUTHOR_EMAIL}</span>
              {copiedEmail ? (
                <Check className="h-3 w-3 text-[#4CC38A]" />
              ) : (
                <Copy className="h-3 w-3 opacity-65" />
              )}
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className="inline-flex items-center gap-1.5 border border-[#F4EFE6]/25 bg-[#141414] px-2.5 py-1 font-mono-label text-[10px] text-[#F4EFE6]/85 uppercase transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              <Mail className="h-3 w-3" />
              <span>Email</span>
            </a>
            <a
              href={AUTHOR_LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[#F4EFE6]/25 bg-[#141414] px-2.5 py-1 font-mono-label text-[10px] text-[#F4EFE6]/85 uppercase transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={BRAND_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 border border-[#F4EFE6]/25 bg-[#141414] px-2.5 py-1 font-mono-label text-[10px] text-[#F4EFE6]/85 uppercase transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  className={`cursor-pointer border px-2.5 py-1 font-mono-label text-[10px] uppercase transition-colors ${
                    topic === item
                      ? 'border-[#F4EFE6] bg-[#F4EFE6] font-semibold text-[#141414]'
                      : 'border-[#F4EFE6]/25 text-[#F4EFE6]/70 hover:border-[#FF4F2B] hover:text-[#F4EFE6]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Your email address"
              className="h-10 w-full border border-[#F4EFE6]/25 bg-[#141414] px-3 text-sm text-[#F4EFE6] outline-none placeholder:text-[#F4EFE6]/45 focus:border-[#FF4F2B]"
            />

            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Have a feature idea or custom integration note?"
              aria-label="Your message"
              className="w-full resize-none border border-[#F4EFE6]/25 bg-[#141414] p-3 text-sm text-[#F4EFE6] outline-none placeholder:text-[#F4EFE6]/45 focus:border-[#FF4F2B]"
            />

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#F4EFE6]/80 bg-[#F4EFE6] px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#141414] uppercase transition-colors hover:border-[#FF4F2B] hover:bg-[#FF4F2B] hover:text-[#FFFDF8]"
            >
              {sent ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Note sent</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>Send message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Colophon / Built by Isha + Mail, LinkedIn, GitHub */}
      <div className="border-t border-[#F4EFE6]/20 px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F4EFE6]/75">
            <span className="font-display text-lg text-[#F4EFE6]">{BRAND_NAME}</span>
            <span className="font-mono-label text-[11px]">{BRAND_COPYRIGHT}</span>
            <span className="font-mono-label text-[11px] text-[#F6D86B]">
              · Built by {AUTHOR_NAME}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-label text-[11px] tracking-[0.06em] text-[#F4EFE6]/75">
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className="border-b border-[#F4EFE6]/40 pb-0.5 text-[#F4EFE6] transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              {AUTHOR_EMAIL}
            </a>
            <a
              href={AUTHOR_LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="border-b border-[#F4EFE6]/40 pb-0.5 text-[#F4EFE6] transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              LinkedIn
            </a>
            <a
              href={BRAND_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="border-b border-[#F4EFE6]/40 pb-0.5 text-[#F4EFE6] transition-colors hover:border-[#FF4F2B] hover:text-[#FF4F2B]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
