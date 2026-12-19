import { useEffect, useRef, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { AnimatePresence, motion } from 'motion/react';
import clsx from 'clsx';

const PRESET_SWATCHES = [
  '#FFFFFF',
  '#F4F4F5',
  '#171717',
  '#0F172A',
  '#2563EB',
  '#1D4ED8',
  '#0891B2',
  '#16A34A',
  '#C2410C',
  '#DC2626',
  '#E4E4E7',
  '#737373',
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
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <label className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
        {label}
      </label>
      <div
        className={clsx(
          'flex h-9 items-center gap-2 rounded-lg border px-2 transition-[border-color] duration-150',
          'bg-[#f3f0e8] dark:bg-[#232325]',
          open
            ? 'border-[#2563eb] dark:border-[#3b82f6]'
            : 'border-black/[0.1] hover:border-black/[0.18] dark:border-white/[0.08] dark:hover:border-white/[0.16]',
        )}
      >
        <button
          type="button"
          aria-label={`Open color picker for ${label}`}
          onClick={() => setOpen((o) => !o)}
          className="bg-checkerboard relative h-5 w-5 shrink-0 overflow-hidden rounded-[5px] border border-black/15 dark:border-white/15"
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
          className="font-mono-spec w-full min-w-0 bg-transparent text-xs font-medium uppercase text-[#1e293b] outline-none dark:text-[#ededed]"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-50 mt-2 w-56 max-w-[calc(100vw-3rem)] rounded-xl border border-black/[0.12] bg-[#faf8f3] p-3 shadow-xl dark:border-white/[0.12] dark:bg-[#19191b]"
          >
            <HexColorPicker color={value} onChange={onChange} className="!h-36 !w-full" />
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              {PRESET_SWATCHES.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  title={swatch}
                  aria-label={`Choose color ${swatch}`}
                  onClick={() => onChange(swatch)}
                  className={clsx(
                    'h-6 w-full rounded-[5px] border transition-transform duration-150 active:scale-[0.96]',
                    value.toUpperCase() === swatch
                      ? 'border-[#2563eb] ring-2 ring-[#2563eb]/30'
                      : 'border-black/15 dark:border-white/15',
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
