import { useState } from 'react';
import { Link2, Unlink2 } from 'lucide-react';
import clsx from 'clsx';

interface FourSideLabels {
  a: string;
  b: string;
  c: string;
  d: string;
}

interface FourSideValues {
  a: number;
  b: number;
  c: number;
  d: number;
}

interface FourSideInputProps {
  label: string;
  mode: 'corners' | 'spacing';
  values: FourSideValues;
  onChange: (next: FourSideValues) => void;
  min?: number;
  max?: number;
  unit?: string;
}

const LABELS: Record<'corners' | 'spacing', FourSideLabels> = {
  corners: { a: 'Top left', b: 'Top right', c: 'Bottom left', d: 'Bottom right' },
  spacing: { a: 'Top', b: 'Right', c: 'Bottom', d: 'Left' },
};

export function FourSideInput({
  label,
  mode,
  values,
  onChange,
  min = 0,
  max = 120,
  unit = 'px',
}: FourSideInputProps) {
  const allEqual = values.a === values.b && values.b === values.c && values.c === values.d;
  const [linked, setLinked] = useState(allEqual);
  const labels = LABELS[mode];

  const clamp = (v: number) => Math.max(min, Math.min(max, v));

  const updateField = (key: keyof FourSideValues, raw: number) => {
    const val = clamp(Number.isNaN(raw) ? 0 : raw);
    if (linked) {
      onChange({ a: val, b: val, c: val, d: val });
    } else {
      onChange({ ...values, [key]: val });
    }
  };

  const toggleLink = () => {
    const next = !linked;
    setLinked(next);
    if (next) {
      onChange({ a: values.a, b: values.a, c: values.a, d: values.a });
    }
  };

  const items: Array<{ key: keyof FourSideValues; title: string }> = [
    { key: 'a', title: labels.a },
    { key: 'b', title: labels.b },
    { key: 'c', title: labels.c },
    { key: 'd', title: labels.d },
  ];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">{label}</span>
        <button
          type="button"
          onClick={toggleLink}
          aria-pressed={linked}
          title={linked ? 'Unlink sides' : 'Link all sides'}
          className={clsx(
            'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-normal transition-colors duration-150',
            linked
              ? 'text-[#2563eb] dark:text-[#60a5fa]'
              : 'text-[#737373] hover:text-[#171717] dark:text-[#85858b] dark:hover:text-[#ededed]',
          )}
        >
          {linked ? (
            <Link2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          ) : (
            <Unlink2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
          <span>{linked ? 'Linked' : 'Split'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex flex-col rounded-lg border border-black/[0.1] bg-[#f3f0e8] px-2.5 py-1.5 focus-within:border-[#2563eb] focus-within:bg-[#faf8f3] dark:border-white/[0.08] dark:bg-[#232325] dark:focus-within:border-[#3b82f6]"
          >
            <span className="truncate text-[11px] text-[#737373] dark:text-[#85858b]">
              {item.title}
            </span>
            <div className="flex items-center gap-0.5">
              <input
                type="number"
                min={min}
                max={max}
                value={values[item.key]}
                aria-label={`${label} ${item.title}`}
                onChange={(e) => updateField(item.key, Number(e.target.value))}
                className="font-mono-spec w-full min-w-0 bg-transparent text-xs font-medium text-[#1e293b] outline-none dark:text-[#ededed]"
              />
              <span className="font-mono-spec text-[11px] text-[#737373] dark:text-[#85858b]">
                {unit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
