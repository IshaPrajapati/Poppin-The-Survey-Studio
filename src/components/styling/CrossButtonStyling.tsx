import { useState } from 'react';
import { motion } from 'motion/react';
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
          fillOpacity="0.1"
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
      <div className="rounded-lg border border-black/[0.1] bg-[#f3f0e8] px-3 py-2.5 dark:border-white/[0.08] dark:bg-[#141415]">
        <ToggleSwitch
          label="Show close button"
          description="Allow respondents to dismiss the survey"
          checked={cross.enabled}
          onChange={(checked) => updateStyling('cross.enabled', checked)}
        />
      </div>

      {cross.enabled && (
        <>
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">
              Button style
            </span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {PRESET_STYLES.map((preset) => {
                const active = cross.style === preset.id;
                return (
                  <motion.button
                    key={preset.id}
                    type="button"
                    whileTap={{ scale: 0.975 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => updateStyling('cross.style', preset.id)}
                    className={clsx(
                      'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border py-2.5 text-center transition-[border-color,background-color,box-shadow,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      active
                        ? 'border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb] shadow-xs dark:border-[#3b82f6] dark:bg-[#3b82f6]/15 dark:text-[#60a5fa]'
                        : 'border-black/[0.1] bg-[#f1eee6] text-[#475569] hover:border-black/[0.24] hover:bg-[#ebe6db] dark:border-white/[0.08] dark:bg-[#232325] dark:text-[#a1a1a6] dark:hover:border-white/[0.2] dark:hover:bg-[#2a2a2d]',
                    )}
                  >
                    <CrossThumbnail styleId={preset.id} />
                    <span className="text-[11px] font-medium">{preset.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <FileUpload
            label="Custom cross icon (SVG or PNG)"
            accept=".svg,.png,image/svg+xml,image/png"
            helperText="Up to 2 MB"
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
              label="Cross color"
              value={cross.crossColor}
              onChange={(val) => updateStyling('cross.crossColor', val)}
            />
            <ColorField
              label="Fill color"
              value={cross.fillColor}
              onChange={(val) => updateStyling('cross.fillColor', val)}
            />
            <ColorField
              label="Stroke color"
              value={cross.strokeColor}
              onChange={(val) => updateStyling('cross.strokeColor', val)}
            />
          </div>

          <SliderField
            label="Button size"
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
