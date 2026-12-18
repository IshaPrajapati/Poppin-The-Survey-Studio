import { useSurveyStore } from '../../store/useSurveyStore';
import { SliderField } from '../ui/SliderField';
import { FourSideInput } from '../ui/FourSideInput';

export function ImageStyling() {
  const image = useSurveyStore((s) => s.styling.thankYou.image);
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SliderField
          label="Media width"
          value={image.width}
          min={32}
          max={240}
          onChange={(val) => updateStyling('thankYou.image.width', val)}
        />
        <SliderField
          label="Media height"
          value={image.height}
          min={32}
          max={240}
          onChange={(val) => updateStyling('thankYou.image.height', val)}
        />
      </div>

      <FourSideInput
        label="Media margins"
        mode="spacing"
        min={0}
        max={48}
        values={{
          a: image.margin.top,
          b: image.margin.right,
          c: image.margin.bottom,
          d: image.margin.left,
        }}
        onChange={(next) =>
          updateStyling('thankYou.image.margin', {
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
