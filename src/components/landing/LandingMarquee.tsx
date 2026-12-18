import { REAL_BUILDER_COUNTS } from '../../data/builderMetadata';
import { Marquee } from './vendor/Marquee';

const FEATURE_PHRASES = [
  'Per-corner radius',
  'Lottie thank-you pages',
  'Answer-based logic',
  'Custom cross icons',
  'JSON export & import',
  'Delay timer countdown',
  `${REAL_BUILDER_COUNTS.fontFamilies} font families`,
  `${REAL_BUILDER_COUNTS.presets} theme presets`,
  'Reports & CSV archive',
  'Embed TSX & JS snippets',
  'Live mobile preview',
];

export function LandingMarquee() {
  return (
    <section
      aria-label="Product capabilities"
      className="border-y border-[var(--ink-border)] bg-[var(--paper-card)] py-3 transition-colors duration-300"
    >
      <Marquee pauseOnHover className="[--duration:34s] [--gap:2.5rem]">
        {FEATURE_PHRASES.map((phrase) => (
          <span
            key={phrase}
            className="font-mono-label flex cursor-default items-center gap-6 text-xs tracking-[0.16em] text-[var(--ink)] uppercase transition-colors duration-150 hover:text-[#FF4F2B]"
          >
            <span>{phrase}</span>
            <span aria-hidden="true" className="text-[#FF4F2B]">
              ·
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
