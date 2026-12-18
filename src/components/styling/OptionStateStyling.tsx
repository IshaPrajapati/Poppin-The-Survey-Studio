import type { ReactNode } from 'react';
import { AlignCenter, AlignLeft, AlignRight } from 'lucide-react';
import type { Align, BoxStyle } from '../../types/survey';
import { useSurveyStore } from '../../store/useSurveyStore';
import { ColorField } from '../ui/ColorField';
import { FontFamilySelect } from '../ui/FontFamilySelect';
import { SliderField } from '../ui/SliderField';
import { SelectField } from '../ui/SelectField';
import { ToggleButtonGroup } from '../ui/ToggleButtonGroup';
import { SegmentedControl } from '../ui/SegmentedControl';

interface OptionStateStylingProps {
  basePath: 'selectedOption' | 'unselectedOption' | 'comment';
  value: BoxStyle;
}

const WEIGHT_OPTIONS = [
  { label: 'Light (300)', value: 300 },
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

export function OptionStateStyling({ basePath, value }: OptionStateStylingProps) {
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Border width"
          value={value.borderWidth}
          min={0}
          max={6}
          onChange={(val) => updateStyling(`${basePath}.borderWidth`, val)}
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
          max={24}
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
          showBold={false}
          showUnderline={false}
          italic={value.italic}
          onToggleItalic={() => updateStyling(`${basePath}.italic`, !value.italic)}
        />
        <SegmentedControl
          label="Alignment"
          idPrefix={`${basePath}-align`}
          value={value.align}
          options={ALIGN_OPTIONS}
          onChange={(val) => updateStyling(`${basePath}.align`, val)}
        />
      </div>
    </div>
  );
}
