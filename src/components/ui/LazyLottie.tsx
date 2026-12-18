import { lazy, Suspense } from 'react';

const LottiePlayer = lazy(() => import('lottie-react').then((m) => ({ default: m.Lottie })));

interface LazyLottieProps {
  src: Record<string, unknown>;
  className?: string;
}

export function LazyLottie({ src, className }: LazyLottieProps) {
  return (
    <Suspense fallback={<div className="h-full w-full rounded bg-black/5 dark:bg-white/5" />}>
      <LottiePlayer src={src} autoplay loop className={className} />
    </Suspense>
  );
}
