import { useMemo, useRef, useState } from 'react';
import { Lottie } from 'lottie-react';
import { CheckCircle2, FileWarning, Trash2, UploadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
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
      <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>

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
            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-all',
            dragging
              ? 'border-violet-500 bg-violet-500/10'
              : 'border-slate-300/80 bg-slate-50/60 hover:border-violet-400 hover:bg-violet-500/5 dark:border-white/[0.12] dark:bg-white/[0.02] dark:hover:border-violet-500/50',
          )}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-300">
            <UploadCloud className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
              Click to upload or drag & drop
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{helperText}</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 p-2.5 dark:border-white/[0.1] dark:bg-white/[0.04]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.04]">
              {value.kind === 'lottie' && lottieData ? (
                <Lottie src={lottieData} autoplay loop className="h-11 w-11" />
              ) : (
                <img src={value.src} alt={value.name} className="h-full w-full object-contain" />
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <p className="truncate text-xs font-medium text-slate-800 dark:text-slate-100">
                  {value.name}
                </p>
              </div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">{value.kind}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg px-2 py-1 text-xs font-medium text-violet-600 transition hover:bg-violet-500/10 dark:text-violet-300"
            >
              Replace
            </button>
            <button
              type="button"
              aria-label="Remove uploaded media"
              onClick={onRemove}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-rose-500 transition hover:bg-rose-500/10 active:scale-95"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: [0, -5, 5, -3, 3, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300"
          >
            <FileWarning className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
