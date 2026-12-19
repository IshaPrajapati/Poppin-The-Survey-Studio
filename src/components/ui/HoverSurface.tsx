import { useRef, type HTMLAttributes, type ReactNode } from 'react';
import { motion } from 'motion/react';
import clsx from 'clsx';

interface HoverSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  lift?: boolean;
  className?: string;
}

/**
 * Tactile surface with a subtle GPU-accelerated cursor-tracked radial sheen
 * and optional micro-lift on pointer hover.
 */
export function HoverSurface({
  children,
  lift = false,
  className = '',
  onPointerMove,
  onPointerDown,
  onPointerLeave,
  ...rest
}: HoverSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--hx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--hy', `${e.clientY - rect.top}px`);
      el.style.setProperty('--ho', '1');
    }
    onPointerMove?.(e);
  };

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    handleMove(e);
    onPointerDown?.(e);
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--ho', '0');
    }
    onPointerLeave?.(e);
  };

  return (
    <motion.div
      ref={ref}
      whileHover={lift ? { y: -2 } : undefined}
      whileTap={lift ? { scale: 0.99 } : undefined}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handleMove}
      onPointerDown={handleDown}
      onPointerLeave={handleLeave}
      className={clsx('group/hover relative overflow-hidden', className)}
      {...(rest as Record<string, unknown>)}
    >
      <span
        aria-hidden="true"
        style={{
          opacity: 'var(--ho, 0)',
          background:
            'radial-gradient(240px circle at var(--hx, 50%) var(--hy, 50%), rgba(59, 130, 246, 0.08), transparent 70%)',
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
