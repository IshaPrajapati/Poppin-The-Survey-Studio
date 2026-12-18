import { useMemo, useRef, useState } from 'react';
import { Lottie } from 'lottie-react';
import { CheckCircle2, FileWarning, Trash2, UploadCloud } from 'lucide-react';
import clsx from 'clsx';
import { decodeLottieFromSrc } from '../../utils/fileHelpers';

export interface UploadedFilePreview {
  kind: 'image' | 'gif' | 'lottie';
  src: string;
  name: string;
}

interface FileUploadProps {
  label: string;
  accept: string;
  helperText: string;
  value: UploadedFilePreview | null;
  error: string | null;
  onSelectFile: (file: File) => void;
  onRemove: () => void;
}

export function FileUpload({
  label,
  accept,
  helperText,
  value,
  error,
  onSelectFile,
  onRemove,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const lottieData = useMemo(() => {
    if (value?.kind !== 'lottie') return null;
    return decodeLottieFromSrc(value.src);
  }, [value]);

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file) {
      onSelectFile(file);
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium text-[#525252] dark:text-[#a1a1a6]">{label}</span>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {!value ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={clsx(
            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-5 text-center transition-colors duration-150',
            dragging
              ? 'border-[#2563eb] bg-[#2563eb]/5 dark:border-[#3b82f6]'
              : 'border-black/[0.14] bg-[#fafafa] hover:border-black/[0.28] dark:border-white/[0.12] dark:bg-[#141415] dark:hover:border-white/[0.24]',
          )}
        >
          <UploadCloud className="h-5 w-5 text-[#737373] dark:text-[#85858b]" strokeWidth={1.5} />
          <div>
            <p className="text-xs font-medium text-[#171717] dark:text-[#ededed]">
              Choose file or drop here
            </p>
            <p className="mt-1 text-xs text-[#737373] dark:text-[#85858b]">{helperText}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-black/[0.08] bg-[#fafafa] p-2 dark:border-white/[0.08] dark:bg-[#232325]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-black/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#141415]">
              {value.kind === 'lottie' && lottieData ? (
                <Lottie src={lottieData} autoplay loop className="h-10 w-10" />
              ) : (
                <img src={value.src} alt={value.name} className="h-full w-full object-contain" />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#16a34a] dark:text-[#4cc38a]"
                  strokeWidth={1.5}
                />
                <p className="truncate text-xs font-medium text-[#171717] dark:text-[#ededed]">
                  {value.name}
                </p>
              </div>
              <p className="font-mono-spec text-xs text-[#737373] dark:text-[#85858b]">
                {value.kind}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-md px-2 py-1 text-xs font-medium text-[#2563eb] transition-colors duration-150 hover:bg-black/[0.04] dark:text-[#60a5fa] dark:hover:bg-white/[0.06]"
            >
              Replace
            </button>
            <button
              type="button"
              aria-label="Remove uploaded media"
              onClick={onRemove}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[#737373] transition-colors duration-150 hover:text-[#dc2626] dark:text-[#85858b] dark:hover:text-[#e5484d]"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-[#dc2626]/30 bg-[#dc2626]/8 px-3 py-2 text-xs text-[#dc2626] dark:border-[#e5484d]/30 dark:text-[#e5484d]">
          <FileWarning className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
