import { useState } from 'react';
import { Sparkles } from 'lucide-react';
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
      title="Thank You Page"
      subtitle={
        thankYou.enabled ? 'Shown after survey completion' : 'Disabled — survey ends directly'
      }
      icon={<Sparkles className="h-4 w-4" />}
      badge={thankYou.enabled ? 'Active' : 'Off'}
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
        <div className="rounded-xl border border-dashed border-slate-200 px-4 py-5 text-center text-xs text-slate-500 dark:border-white/[0.1] dark:text-slate-400">
          Thank You page is disabled. Enable the toggle in the header to customize completion media
          and redirects.
        </div>
      ) : (
        <div className="space-y-4" onFocus={syncToThankYou}>
          <FileUpload
            label="Media (Image, GIF, or Lottie JSON)"
            accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
            helperText="PNG, JPG, JPEG, GIF, or Lottie .json up to 5 MB"
            value={thankYou.media}
            error={uploadError}
            onSelectFile={handleFile}
            onRemove={() => {
              setUploadError(null);
              updateThankYou({ media: null });
            }}
          />

          <TextField
            label="Thank You Title"
            value={thankYou.title}
            onChange={(val) => updateThankYou({ title: val })}
            placeholder="Thank you!"
            onFocus={syncToThankYou}
          />

          <TextAreaField
            label="Thank You Subtitle"
            value={thankYou.description}
            onChange={(val) => updateThankYou({ description: val })}
            placeholder="We appreciate your feedback."
            rows={2}
            onFocus={syncToThankYou}
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextField
              label="CTA Button Text"
              value={thankYou.ctaText}
              onChange={(val) => updateThankYou({ ctaText: val })}
              placeholder="Done"
              onFocus={syncToThankYou}
            />

            <SelectField
              label="Redirect Action"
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
              error={urlInvalid ? 'Please enter a valid http:// or https:// URL' : undefined}
              hint="Clicking the CTA in the preview simulates navigating to this URL."
              onFocus={syncToThankYou}
            />
          )}
        </div>
      )}
    </Section>
  );
}
