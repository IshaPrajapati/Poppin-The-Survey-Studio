import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { useSurveyStore } from '../../store/useSurveyStore';

interface ClickWave {
  x: number;
  y: number;
  startedAt: number;
}

const GAP = 26;
const BASE_RADIUS = 1.15;
const MAX_ZOOM_BOOST = 1.55;
const PROXIMITY = 128;
const PROXIMITY_SQ = PROXIMITY * PROXIMITY;
const PUSH_STRENGTH = 2.2;
const WAVE_DURATION = 480;
const WAVE_MAX_RADIUS = 155;

/**
 * Full-page interactive canvas dot grid:
 * renders crisp subtle grey/ink dots across the entire landing canvas and smoothly
 * zooms, magnifies, and warm-tints dots near the cursor with zero idle CPU usage.
 */
export function InteractiveDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const isDark = useSurveyStore((s) => s.ui.theme === 'dark');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Track pointer coords off-screen initially until first visit
    let targetX = -9999;
    let targetY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let pointerActive = false;

    const waves: ClickWave[] = [];
    let rafId: number | null = null;
    let resizeTimer: number | null = null;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const drawFrame = () => {
      rafId = null;
      const now = performance.now();

      // Smooth pointer tracking
      if (pointerActive) {
        if (smoothX < -5000) {
          smoothX = targetX;
          smoothY = targetY;
        } else {
          smoothX += (targetX - smoothX) * 0.24;
          smoothY += (targetY - smoothY) * 0.24;
        }
      } else if (smoothX > -5000) {
        // Ease pointer away gently when cursor leaves window
        smoothX = -9999;
        smoothY = -9999;
      }

      // Prune expired click waves
      while (waves.length > 0 && now - waves[0]!.startedAt > WAVE_DURATION) {
        waves.shift();
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const scrollOffset = window.scrollY % GAP;
      const cols = Math.ceil(width / GAP) + 2;
      const rows = Math.ceil(height / GAP) + 3;

      const baseRgb = isDark ? '244, 239, 230' : '20, 20, 20';
      const baseAlpha = isDark ? 0.085 : 0.08;

      // Single fast batched path for all un-hovered grey dots
      ctx.beginPath();
      const hotDots: Array<{ x: number; y: number; r: number; t: number }> = [];

      const hasPointer = !prefersReduced && smoothX > -5000;
      const hasWaves = !prefersReduced && waves.length > 0;

      for (let row = 0; row < rows; row++) {
        const y = row * GAP - scrollOffset;
        for (let col = 0; col < cols; col++) {
          const x = col * GAP + (GAP >> 1);

          let boost = 0;
          let drawX = x;
          let drawY = y;

          if (hasPointer) {
            const dx = x - smoothX;
            const dy = y - smoothY;
            const distSq = dx * dx + dy * dy;
            if (distSq < PROXIMITY_SQ && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const norm = 1 - dist / PROXIMITY;
              const ease = norm * norm;
              boost = ease;
              const push = (ease * PUSH_STRENGTH) / dist;
              drawX += dx * push;
              drawY += dy * push;
            }
          }

          if (hasWaves) {
            for (let w = 0; w < waves.length; w++) {
              const wave = waves[w]!;
              const elapsed = now - wave.startedAt;
              const progress = elapsed / WAVE_DURATION;
              const ringR = progress * WAVE_MAX_RADIUS;
              const dx = x - wave.x;
              const dy = y - wave.y;
              const dist = Math.hypot(dx, dy);
              const band = Math.max(0, 1 - Math.abs(dist - ringR) / 42);
              const waveEase = band * (1 - progress);
              if (waveEase > 0.01) {
                boost = Math.min(1, boost + waveEase * 0.42);
                if (dist > 0.001) {
                  drawX += (dx / dist) * waveEase * 1.8;
                  drawY += (dy / dist) * waveEase * 1.8;
                }
              }
            }
          }

          if (boost > 0.02) {
            hotDots.push({
              x: drawX,
              y: drawY,
              r: BASE_RADIUS + boost * MAX_ZOOM_BOOST,
              t: boost,
            });
          } else {
            ctx.moveTo(x + BASE_RADIUS, y);
            ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
          }
        }
      }

      ctx.fillStyle = `rgba(${baseRgb}, ${baseAlpha})`;
      ctx.fill();

      // Individual draw only for subtle monochrome grey zoom dots near pointer / click waves
      for (let i = 0; i < hotDots.length; i++) {
        const d = hotDots[i]!;
        const alpha = baseAlpha + d.t * 0.19;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Continue animation only while pointer is easing or a wave is running
      const needsMore =
        !prefersReduced &&
        ((pointerActive &&
          (Math.abs(targetX - smoothX) > 0.25 || Math.abs(targetY - smoothY) > 0.25)) ||
          waves.length > 0);

      if (needsMore) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    let touchFadeTimer: number | null = null;
    const isTouchEnv = window.matchMedia?.('(hover: none), (pointer: coarse)').matches ?? false;
    let lastTouchX = width * 0.5;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;
      schedule();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      schedule();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      if (e.pointerType === 'touch') {
        if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
        lastTouchX = e.clientX;
        targetX = e.clientX;
        targetY = e.clientY;
        pointerActive = true;
        touchFadeTimer = window.setTimeout(() => {
          pointerActive = false;
          schedule();
        }, 850);
      }
      waves.push({ x: e.clientX, y: e.clientY, startedAt: performance.now() });
      if (waves.length > 4) waves.shift();
      schedule();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (prefersReduced) return;
      const touch = e.touches[0];
      if (!touch) return;
      if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
      lastTouchX = touch.clientX;
      targetX = touch.clientX;
      targetY = touch.clientY;
      pointerActive = true;
      schedule();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (prefersReduced) return;
      const touch = e.touches[0];
      if (!touch) return;
      if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
      lastTouchX = touch.clientX;
      targetX = touch.clientX;
      targetY = touch.clientY;
      pointerActive = true;
      waves.push({ x: touch.clientX, y: touch.clientY, startedAt: performance.now() });
      if (waves.length > 4) waves.shift();
      touchFadeTimer = window.setTimeout(() => {
        pointerActive = false;
        schedule();
      }, 850);
      schedule();
    };

    const handleTouchEnd = () => {
      if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
      touchFadeTimer = window.setTimeout(() => {
        pointerActive = false;
        schedule();
      }, 650);
    };

    const handleScroll = () => {
      if (!prefersReduced && isTouchEnv) {
        if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
        // Subtle monochrome grey dot focal glide as mobile user scrolls
        const drift = Math.sin(window.scrollY * 0.008) * (width * 0.16);
        targetX = Math.max(32, Math.min(width - 32, (lastTouchX || width * 0.5) + drift));
        targetY = height * 0.36;
        pointerActive = true;
        touchFadeTimer = window.setTimeout(() => {
          pointerActive = false;
          schedule();
        }, 650);
      }
      schedule();
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
        schedule();
      }, 90);
    };

    resizeCanvas();
    schedule();

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      if (touchFadeTimer !== null) window.clearTimeout(touchFadeTimer);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark, prefersReduced]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />
  );
}
