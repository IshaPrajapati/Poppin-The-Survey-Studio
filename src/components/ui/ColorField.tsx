import { useEffect, useRef, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';

const PRESET_SWATCHES = [
  '#FFFFFF',
  '#F8FAFC',
  '#0F172A',
  '#1E293B',
  '#6D28D9',
  '#4F46E5',
  '#22D3EE',
  '#EC4899',
  '#EA580C',
  '#10B981',
  '#E2E8F0',
  '#64748B',
];

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
        {label}
      </label>
      <div
        className={clsx(
          'flex items-center gap-2 rounded-xl border px-2.5 py-1.5 transition-all',
          'bg-white/80 dark:bg-white/[0.04]',
          open
            ? 'border-violet-500 ring-2 ring-violet-500/25'
            : 'border-slate-200 hover:border-slate-300 dark:border-white/[0.1] dark:hover:border-white/[0.18]',
        )}
      >
        <button
          type="button"
          aria-label={`Open color picker for ${label}`}
          onClick={() => setOpen((o) => !o)}
          className="bg-checkerboard relative h-6 w-6 shrink-0 overflow-hidden rounded-lg border border-slate-300/60 shadow-inner dark:border-white/15"
        >
          <span className="absolute inset-0" style={{ backgroundColor: value }} />
        </button>
        <input
          type="text"
          value={value.toUpperCase()}
          aria-label={`${label} hex value`}
          onChange={(e) => {
            const raw = e.target.value;
            onChange(raw.startsWith('#') ? raw : `#${raw}`);
          }}
          className="w-full min-w-0 bg-transparent font-mono text-xs font-medium uppercase text-slate-800 outline-none dark:text-slate-200"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/15 dark:bg-[#171B2E]"
          >
            <HexColorPicker color={value} onChange={onChange} className="!w-full !h-36" />
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              {PRESET_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  title={swatch}
                  aria-label={`Choose color ${swatch}`}
                  onClick={() => onChange(swatch)}
                  className={clsx(
                    'h-6 w-full rounded-md border transition hover:scale-105',
                    value.toUpperCase() === swatch
                      ? 'border-violet-500 ring-2 ring-violet-500/30'
                      : 'border-slate-300/60 dark:border-white/15',
                  )}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
