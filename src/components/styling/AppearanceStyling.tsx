import { useSurveyStore } from '../../store/useSurveyStore';
import { ColorField } from '../ui/ColorField';
import { FourSideInput } from '../ui/FourSideInput';
import { SliderField } from '../ui/SliderField';

export function AppearanceStyling() {
  const appearance = useSurveyStore((s) => s.styling.appearance);
  const updateStyling = useSurveyStore((s) => s.updateStyling);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ColorField
          label="Card Background Color"
          value={appearance.backgroundColor}
          onChange={(val) => updateStyling('appearance.backgroundColor', val)}
        />
        <ColorField
          label="Backdrop Overlay Color"
          value={appearance.backdropColor}
          onChange={(val) => updateStyling('appearance.backdropColor', val)}
        />
      </div>

      <SliderField
        label="Backdrop Opacity"
        value={appearance.backdropOpacity}
        min={0}
        max={100}
        unit="%"
        onChange={(val) => updateStyling('appearance.backdropOpacity', val)}
      />

      <FourSideInput
        label="Card Corner Radius"
        mode="corners"
        min={0}
        max={48}
        values={{
          a: appearance.radius.tl,
          b: appearance.radius.tr,
          c: appearance.radius.bl,
          d: appearance.radius.br,
        }}
        onChange={(next) =>
          updateStyling('appearance.radius', {
            tl: next.a,
            tr: next.b,
            bl: next.c,
            br: next.d,
          })
        }
      />

      <SliderField
        label="Display Delay"
        value={appearance.delaySeconds}
        min={0}
        max={15}
        step={1}
        unit="s"
        onChange={(val) => updateStyling('appearance.delaySeconds', val)}
      />
    </div>
  );
}
