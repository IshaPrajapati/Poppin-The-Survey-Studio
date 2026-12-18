import { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { useSurveyStore } from '../../store/useSurveyStore';
import { isValidHttpUrl, validateAndReadThankYouMedia } from '../../utils/fileHelpers';
import type { ThankYouContent } from '../../types/survey';
import { Section } from '../ui/Section';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { FileUpload } from '../ui/FileUpload';
import { TextField } from '../ui/TextField';
import { TextAreaField } from '../ui/TextAreaField';
import { SelectField } from '../ui/SelectField';

interface ThankYouEditorProps {
  isOpen: boolean;
  onToggle: () => void;
}

const REDIRECT_OPTIONS: Array<{
  label: string;
  value: ThankYouContent['redirect']['type'];
}> = [
  { label: 'Close survey', value: 'close' },
  { label: 'Redirect to URL', value: 'url' },
  { label: 'Restart survey', value: 'restart' },
  { label: 'Next survey (mock)', value: 'next-survey' },
];

export function ThankYouEditor({ isOpen, onToggle }: ThankYouEditorProps) {
  const thankYou = useSurveyStore((s) => s.thankYou);
  const updateThankYou = useSurveyStore((s) => s.updateThankYou);
  const setPreviewPage = useSurveyStore((s) => s.setPreviewPage);

  const [uploadError, setUploadError] = useState<string | null>(null);

  const syncToThankYou = () => {
    if (thankYou.enabled) {
      setPreviewPage({ kind: 'thankyou' });
    }
  };

  const handleFile = async (file: File) => {
    setUploadError(null);
    const result = await validateAndReadThankYouMedia(file);
    if (!result.ok) {
      setUploadError(result.error);
      return;
    }
    updateThankYou({ media: result.data });
    syncToThankYou();
  };

  const urlInvalid = thankYou.redirect.type === 'url' && !isValidHttpUrl(thankYou.redirect.url);

  return (
    <Section
      title="Thank you page"
      subtitle={
        thankYou.enabled ? 'Shown after survey completion' : 'Disabled — closes after last question'
      }
      icon={<CheckSquare className="h-4 w-4" strokeWidth={1.5} />}
      badge={thankYou.enabled ? 'On' : 'Off'}
      isOpen={isOpen}
      onToggle={() => {
        onToggle();
        syncToThankYou();
      }}
      headerRight={
        <div className="mr-1">
          <ToggleSwitch
            label=""
            checked={thankYou.enabled}
            onChange={(checked) => {
              updateThankYou({ enabled: checked });
              if (checked) {
                setPreviewPage({ kind: 'thankyou' });
              }
            }}
          />
        </div>
      }
    >
      {!thankYou.enabled ? (
        <div className="rounded-lg border border-dashed border-black/[0.12] px-4 py-5 text-center text-xs text-[#737373] dark:border-white/[0.1] dark:text-[#85858b]">
          Thank you page is disabled. Enable the switch above to customize completion media and
          redirect behavior.
        </div>
      ) : (
        <div className="space-y-4" onFocus={syncToThankYou}>
          <FileUpload
            label="Media (PNG, JPG, JPEG, GIF, Lottie JSON)"
            accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
            helperText="Up to 5 MB"
            value={thankYou.media}
            error={uploadError}
            onSelectFile={handleFile}
            onRemove={() => {
              setUploadError(null);
              updateThankYou({ media: null });
            }}
          />

          <TextField
            label="Thank you title"
            value={thankYou.title}
            onChange={(val) => updateThankYou({ title: val })}
            placeholder="Response recorded"
            onFocus={syncToThankYou}
          />

          <TextAreaField
            label="Thank you subtitle"
            value={thankYou.description}
            onChange={(val) => updateThankYou({ description: val })}
            placeholder="Optional closing note"
            rows={2}
            onFocus={syncToThankYou}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField
              label="Button text"
              value={thankYou.ctaText}
              onChange={(val) => updateThankYou({ ctaText: val })}
              placeholder="Done"
              onFocus={syncToThankYou}
            />

            <SelectField
              label="Redirect action"
              value={thankYou.redirect.type}
              onChange={(type) =>
                updateThankYou({
                  redirect: { ...thankYou.redirect, type },
                })
              }
              options={REDIRECT_OPTIONS}
            />
          </div>

          {thankYou.redirect.type === 'url' && (
            <TextField
              label="Redirect URL"
              type="url"
              value={thankYou.redirect.url}
              onChange={(url) =>
                updateThankYou({
                  redirect: { ...thankYou.redirect, url },
                })
              }
              placeholder="https://example.com"
              error={urlInvalid ? 'Enter a valid http:// or https:// URL' : undefined}
              hint="Preview simulates redirecting to this address"
              onFocus={syncToThankYou}
            />
          )}
        </div>
      )}
    </Section>
  );
}
