import { useState } from 'react';
import clsx from 'clsx';
import type { CrossStyle } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { validateAndReadCrossIcon } from '../../utils/fileHelpers';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { ColorField } from '../ui/ColorField';
import { SliderField } from '../ui/SliderField';
import { FourSideInput } from '../ui/FourSideInput';
import { FileUpload } from '../ui/FileUpload';

const PRESET_STYLES: Array<{ id: Exclude<CrossStyle, 'custom'>; label: string }> = [
  { id: 'classic', label: 'Classic' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'circle-filled', label: 'Circle' },
  { id: 'square', label: 'Square' },
  { id: 'thin', label: 'Thin' },
  { id: 'bold', label: 'Bold' },
];

function CrossThumbnail({ styleId }: { styleId: Exclude<CrossStyle, 'custom'> }) {
  const strokeWidth = styleId === 'thin' ? 1.5 : styleId === 'bold' ? 3.2 : 2.1;
  const showBg = styleId === 'rounded' || styleId === 'circle-filled' || styleId === 'square';
  const rx = styleId === 'circle-filled' ? 14 : styleId === 'rounded' ? 6 : 2;

  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
      {showBg && (
        <rect
          x="3"
          y="3"
          width="26"
          height="26"
          rx={rx}
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />
      )}
      <path
        d="M11 11L21 21M21 11L11 21"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap={styleId === 'square' ? 'square' : 'round'}
      />
    </svg>
  );
}

export function CrossButtonStyling() {
  const cross = useSurveyStore((s) => s.styling.cross);
  const updateStyling = useSurveyStore((s) => s.updateStyling);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUploadCustom = async (file: File) => {
    setUploadError(null);
    const result = await validateAndReadCrossIcon(file);
    if (!result.ok) {
      setUploadError(result.error);
      return;
    }
    updateStyling('cross.customIcon', result.data);
    updateStyling('cross.style', 'custom');
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200/80 bg-white/60 px-3 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.02]">
        <ToggleSwitch
          label="Show Close (Cross) Button"
          description="Allow users to dismiss the survey modal"
          checked={cross.enabled}
          onChange={(checked) => updateStyling('cross.enabled', checked)}
        />
      </div>

      {cross.enabled && (
        <>
          <div className="space-y-2">
            <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">
              Choose Cross Button Style
            </span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {PRESET_STYLES.map((preset) => {
                const active = cross.style === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => updateStyling('cross.style', preset.id)}
                    className={clsx(
                      'flex flex-col items-center justify-center gap-1 rounded-xl border py-2.5 text-center transition active:scale-95',
                      active
                        ? 'border-violet-500 bg-violet-500/15 text-violet-600 ring-2 ring-violet-500/20 dark:text-violet-300'
                        : 'border-slate-200 bg-white/75 text-slate-600 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300',
                    )}
                  >
                    <CrossThumbnail styleId={preset.id} />
                    <span className="text-[10px] font-medium">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <FileUpload
            label="Custom Cross Icon (SVG or PNG)"
            accept=".svg,.png,image/svg+xml,image/png"
            helperText="SVG or PNG up to 2 MB"
            value={
              cross.customIcon
                ? { kind: 'image', src: cross.customIcon, name: 'Custom close icon' }
                : null
            }
            error={uploadError}
            onSelectFile={handleUploadCustom}
            onRemove={() => {
              setUploadError(null);
              updateStyling('cross.customIcon', null);
              if (cross.style === 'custom') {
                updateStyling('cross.style', 'circle-filled');
              }
            }}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ColorField
              label="Cross Color"
              value={cross.crossColor}
              onChange={(val) => updateStyling('cross.crossColor', val)}
            />
            <ColorField
              label="Fill Color"
              value={cross.fillColor}
              onChange={(val) => updateStyling('cross.fillColor', val)}
            />
            <ColorField
              label="Stroke Color"
              value={cross.strokeColor}
              onChange={(val) => updateStyling('cross.strokeColor', val)}
            />
          </div>

          <SliderField
            label="Button Size"
            value={cross.size}
            min={18}
            max={48}
            onChange={(val) => updateStyling('cross.size', val)}
          />

          <FourSideInput
            label="Margins"
            mode="spacing"
            min={0}
            max={40}
            values={{
              a: cross.margin.top,
              b: cross.margin.right,
              c: cross.margin.bottom,
              d: cross.margin.left,
            }}
            onChange={(next) =>
              updateStyling('cross.margin', {
                top: next.a,
                right: next.b,
                bottom: next.c,
                left: next.d,
              })
            }
          />
        </>
      )}
    </div>
  );
}
