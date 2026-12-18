import type { ReactNode } from 'react';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import type { Align, ButtonStyle } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { ColorField } from '../ui/ColorField';
import { FontFamilySelect } from '../ui/FontFamilySelect';
import { SliderField } from '../ui/SliderField';
import { SelectField } from '../ui/SelectField';
import { ToggleButtonGroup } from '../ui/ToggleButtonGroup';
import { SegmentedControl } from '../ui/SegmentedControl';
import { FourSideInput } from '../ui/FourSideInput';

interface ButtonStylingProps {
  basePath: 'cta' | 'thankYou.button';
  value: ButtonStyle;
}

const WEIGHT_OPTIONS = [
  { label: 'Regular (400)', value: 400 },
  { label: 'Medium (500)', value: 500 },
  { label: 'SemiBold (600)', value: 600 },
  { label: 'Bold (700)', value: 700 },
];

const ALIGN_OPTIONS: Array<{ value: Align; label: string; icon: ReactNode }> = [
  { value: 'left', label: 'Left', icon: <AlignLeft className="h-3.5 w-3.5" strokeWidth={1.5} /> },
  {
    value: 'center',
    label: 'Center',
    icon: <AlignCenter className="h-3.5 w-3.5" strokeWidth={1.5} />,
  },
  {
    value: 'right',
    label: 'Right',
    icon: <AlignRight className="h-3.5 w-3.5" strokeWidth={1.5} />,
  },
];

export function ButtonStyling({ basePath, value }: ButtonStylingProps) {
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-black/[0.08] bg-[#fafafa] px-3 py-2.5 dark:border-white/[0.08] dark:bg-[#141415]">
        <ToggleSwitch
          label="Occupy full width"
          description="Stretches button across the full card width"
          checked={value.fullWidth}
          onChange={(checked) => updateStyling(`${basePath}.fullWidth`, checked)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ColorField
          label="Border color"
          value={value.borderColor}
          onChange={(val) => updateStyling(`${basePath}.borderColor`, val)}
        />
        <ColorField
          label="Text color"
          value={value.textColor}
          onChange={(val) => updateStyling(`${basePath}.textColor`, val)}
        />
        <ColorField
          label="Background color"
          value={value.backgroundColor}
          onChange={(val) => updateStyling(`${basePath}.backgroundColor`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <FontFamilySelect
          value={value.fontFamily}
          onChange={(val) => updateStyling(`${basePath}.fontFamily`, val)}
        />
        <SelectField
          label="Font weight"
          value={value.fontWeight}
          options={WEIGHT_OPTIONS}
          onChange={(val) => updateStyling(`${basePath}.fontWeight`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Font size"
          value={value.fontSize}
          min={11}
          max={24}
          onChange={(val) => updateStyling(`${basePath}.fontSize`, val)}
        />
        <SliderField
          label="Border width"
          value={value.borderWidth}
          min={0}
          max={6}
          onChange={(val) => updateStyling(`${basePath}.borderWidth`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Button height"
          value={value.height}
          min={32}
          max={72}
          onChange={(val) => updateStyling(`${basePath}.height`, val)}
        />
        <SliderField
          label="Button width"
          value={value.width}
          min={90}
          max={340}
          disabled={value.fullWidth}
          onChange={(val) => updateStyling(`${basePath}.width`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToggleButtonGroup
          showBold={false}
          showUnderline={false}
          italic={value.italic}
          onToggleItalic={() => updateStyling(`${basePath}.italic`, !value.italic)}
        />
        <SegmentedControl
          label="Button alignment"
          idPrefix={`${basePath}-align`}
          value={value.align}
          options={ALIGN_OPTIONS}
          onChange={(val) => updateStyling(`${basePath}.align`, val)}
        />
      </div>

      <FourSideInput
        label="Corner radius"
        mode="corners"
        min={0}
        max={99}
        values={{
          a: value.radius.tl,
          b: value.radius.tr,
          c: value.radius.bl,
          d: value.radius.br,
        }}
        onChange={(next) =>
          updateStyling(`${basePath}.radius`, {
            tl: next.a,
            tr: next.b,
            bl: next.c,
            br: next.d,
          })
        }
      />

      <FourSideInput
        label="Margins"
        mode="spacing"
        min={0}
        max={48}
        values={{
          a: value.margin.top,
          b: value.margin.right,
          c: value.margin.bottom,
          d: value.margin.left,
        }}
        onChange={(next) =>
          updateStyling(`${basePath}.margin`, {
            top: next.a,
            right: next.b,
            bottom: next.c,
            left: next.d,
          })
        }
      />
    </div>
  );
}
