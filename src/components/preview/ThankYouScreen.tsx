import { useEffect, useMemo } from 'react';
import { Lottie } from 'lottie-react';
import confetti from 'canvas-confetti';
import type { Styling, ThankYouContent } from '../../types/survey';
import { buttonStyleToCSS, marginToCSS, textStyleToCSS } from '../../utils/styleHelpers';
import { decodeLottieFromSrc, isValidHttpUrl } from '../../utils/fileHelpers';
import { useToastStore } from '../../store/useToastStore';

interface ThankYouScreenProps {
  content: ThankYouContent;
  styling: Styling;
  onClose: () => void;
  onRestart: () => void;
}

export function ThankYouScreen({ content, styling, onClose, onRestart }: ThankYouScreenProps) {
  const showToast = useToastStore((s) => s.showToast);

  const titleCSS = useMemo(() => textStyleToCSS(styling.thankYou.title), [styling.thankYou.title]);
  const subtitleCSS = useMemo(
    () => textStyleToCSS(styling.thankYou.subtitle),
    [styling.thankYou.subtitle],
  );
  const buttonCSS = useMemo(
    () => buttonStyleToCSS(styling.thankYou.button),
    [styling.thankYou.button],
  );

  const lottieData = useMemo(() => {
    if (content.media?.kind !== 'lottie') return null;
    return decodeLottieFromSrc(content.media.src);
  }, [content.media]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    confetti({
      particleCount: 36,
      spread: 52,
      origin: { x: 0.75, y: 0.55 },
      disableForReducedMotion: true,
    });
  }, []);

  const handleCtaClick = () => {
    switch (content.redirect.type) {
      case 'close':
        onClose();
        break;
      case 'restart':
        onRestart();
        showToast('Survey restarted from Question 1', 'info');
        break;
      case 'next-survey':
        showToast('Mock: launching next survey campaign', 'info');
        break;
      case 'url': {
        const target = content.redirect.url.trim();
        if (!isValidHttpUrl(target)) {
          showToast('Enter a valid http:// or https:// redirect URL', 'warning');
          return;
        }
        showToast(`Would redirect to ${target}`, 'success', {
          durationMs: 5000,
          actionLabel: 'Open tab',
          onAction: () => {
            window.open(target, '_blank', 'noopener,noreferrer');
          },
        });
        break;
      }
    }
  };

  const buttonWrapperJustify =
    styling.thankYou.button.align === 'center'
      ? 'justify-center'
      : styling.thankYou.button.align === 'right'
        ? 'justify-end'
        : 'justify-start';

  const mediaStyle = {
    width: `${styling.thankYou.image.width}px`,
    height: `${styling.thankYou.image.height}px`,
    margin: marginToCSS(styling.thankYou.image.margin),
  };

  const emblemAccent = styling.cta.backgroundColor || '#2563EB';

  return (
    <div className="flex flex-col items-center text-center">
      <div style={mediaStyle} className="flex shrink-0 items-center justify-center overflow-hidden">
        {content.media ? (
          content.media.kind === 'lottie' && lottieData ? (
            <Lottie src={lottieData} autoplay loop className="h-full w-full" />
          ) : (
            <img
              src={content.media.src}
              alt={content.media.name}
              className="h-full w-full object-contain"
            />
          )
        ) : (
          <svg viewBox="0 0 64 64" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="32" cy="32" r="28" fill={emblemAccent} fillOpacity="0.12" />
            <circle cx="32" cy="32" r="20" fill={emblemAccent} />
            <path
              d="M23.5 32.5L29 38L41 26"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <h4 style={titleCSS} className="w-full">
        {content.title.trim() || 'Response recorded'}
      </h4>

      {(content.description.trim().length > 0 || content.title.trim().length === 0) && (
        <p style={subtitleCSS} className="w-full">
          {content.description.trim() || 'Your feedback has been saved.'}
        </p>
      )}

      <div className={`flex w-full ${buttonWrapperJustify}`}>
        <button
          type="button"
          onClick={handleCtaClick}
          style={buttonCSS}
          className="cursor-pointer transition-[opacity,filter,transform] duration-150 hover:brightness-105 active:scale-[0.98]"
        >
          {content.ctaText.trim() || 'Done'}
        </button>
      </div>
    </div>
  );
}
