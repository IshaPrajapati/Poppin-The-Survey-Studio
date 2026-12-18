import type { ReactNode } from 'react';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import type { Align, TextStyle } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { ColorField } from '../ui/ColorField';
import { FontFamilySelect } from '../ui/FontFamilySelect';
import { SliderField } from '../ui/SliderField';
import { SelectField } from '../ui/SelectField';
import { ToggleButtonGroup } from '../ui/ToggleButtonGroup';
import { SegmentedControl } from '../ui/SegmentedControl';
import { FourSideInput } from '../ui/FourSideInput';

interface TextStylingProps {
  basePath: 'questionTitle' | 'questionSubtitle' | 'thankYou.title' | 'thankYou.subtitle';
  value: TextStyle;
}

const WEIGHT_OPTIONS = [
  { label: 'Light (300)', value: 300 },
  { label: 'Regular (400)', value: 400 },
  { label: 'Medium (500)', value: 500 },
  { label: 'SemiBold (600)', value: 600 },
  { label: 'Bold (700)', value: 700 },
  { label: 'ExtraBold (800)', value: 800 },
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

export function TextStyling({ basePath, value }: TextStylingProps) {
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ColorField
          label="Text color"
          value={value.color}
          onChange={(val) => updateStyling(`${basePath}.color`, val)}
        />
        <FontFamilySelect
          value={value.fontFamily}
          onChange={(val) => updateStyling(`${basePath}.fontFamily`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Font size"
          value={value.fontSize}
          min={10}
          max={36}
          onChange={(val) => updateStyling(`${basePath}.fontSize`, val)}
        />
        <SelectField
          label="Font weight"
          value={value.fontWeight}
          options={WEIGHT_OPTIONS}
          onChange={(val) => updateStyling(`${basePath}.fontWeight`, val)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToggleButtonGroup
          bold={value.bold}
          italic={value.italic}
          underline={value.underline}
          onToggleBold={() => updateStyling(`${basePath}.bold`, !value.bold)}
          onToggleItalic={() => updateStyling(`${basePath}.italic`, !value.italic)}
          onToggleUnderline={() => updateStyling(`${basePath}.underline`, !value.underline)}
        />
        <SegmentedControl
          label="Alignment"
          idPrefix={`${basePath}-align`}
          value={value.align}
          options={ALIGN_OPTIONS}
          onChange={(val) => updateStyling(`${basePath}.align`, val)}
        />
      </div>

      <FourSideInput
        label="Margins"
        mode="spacing"
        min={0}
        max={64}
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
