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
      particleCount: 45,
      spread: 60,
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
        showToast('Survey restarted from Question 1.', 'info');
        break;
      case 'next-survey':
        showToast('Mock: Launching next survey campaign...', 'info');
        break;
      case 'url': {
        const target = content.redirect.url.trim();
        if (!isValidHttpUrl(target)) {
          showToast('Invalid redirect URL. Please enter a valid http(s):// link.', 'warning');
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

  return (
    <div className="flex flex-col items-center text-center">
      {/* Uploaded Media or Default Celebration Graphic */}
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
          <svg viewBox="0 0 80 80" fill="none" className="h-full w-full" aria-hidden="true">
            <circle cx="40" cy="40" r="36" fill="url(#tyGrad)" fillOpacity="0.14" />
            <circle cx="40" cy="40" r="26" fill="url(#tyGrad)" />
            <path
              d="M29 40.5L36.5 48L52 32.5"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient
                id="tyGrad"
                x1="14"
                y1="14"
                x2="66"
                y2="66"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>
        )}
      </div>

      {/* Title */}
      <h4 style={titleCSS} className="w-full">
        {content.title.trim() || 'Thank you!'}
      </h4>

      {/* Subtitle */}
      {(content.description.trim().length > 0 || content.title.trim().length === 0) && (
        <p style={subtitleCSS} className="w-full">
          {content.description.trim() || 'Your response has been recorded.'}
        </p>
      )}

      {/* CTA Button */}
      <div className={`flex w-full ${buttonWrapperJustify}`}>
        <button
          type="button"
          onClick={handleCtaClick}
          style={buttonCSS}
          className="cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-[0.97]"
        >
          {content.ctaText.trim() || 'Done'}
        </button>
      </div>
    </div>
  );
}
