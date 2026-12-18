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
  corners: { a: 'TL', b: 'TR', c: 'BL', d: 'BR' },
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
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
        <button
          type="button"
          onClick={toggleLink}
          aria-pressed={linked}
          title={linked ? 'Unlink sides' : 'Link all sides'}
          className={clsx(
            'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium transition',
            linked
              ? 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/[0.08]',
          )}
        >
          {linked ? <Link2 className="h-3 w-3" /> : <Unlink2 className="h-3 w-3" />}
          <span>{linked ? 'Linked' : 'Individual'}</span>
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {items.map((item) => (
          <div
            key={item.key}
            className="flex flex-col rounded-xl border border-slate-200 bg-white/80 px-2 py-1.5 focus-within:border-violet-500 focus-within:ring-2 focus-within:ring-violet-500/20 dark:border-white/[0.1] dark:bg-white/[0.04]"
          >
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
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
                className="w-full min-w-0 bg-transparent text-xs font-semibold tabular-nums text-slate-900 outline-none dark:text-slate-100"
              />
              <span className="text-[10px] text-slate-400">{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
