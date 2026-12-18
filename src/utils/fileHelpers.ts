import type { ThankYouMedia } from '../types/survey';

const MAX_MEDIA_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_ICON_BYTES = 2 * 1024 * 1024; // 2 MB

export interface FileValidationResult<T> {
  ok: true;
  data: T;
}

export interface FileValidationError {
  ok: false;
  error: string;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file contents.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.readAsDataURL(file);
  });
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file as text.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read text file.'));
    reader.readAsText(file);
  });
}

export async function validateAndReadThankYouMedia(
  file: File,
): Promise<FileValidationResult<ThankYouMedia> | FileValidationError> {
  if (file.size > MAX_MEDIA_BYTES) {
    return {
      ok: false,
      error: `File "${file.name}" exceeds the 5 MB size limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
    };
  }

  const lower = file.name.toLowerCase();
  const isJsonExt = lower.endsWith('.json');
  const isJsonMime = file.type === 'application/json' || file.type === 'text/json';

  if (isJsonExt || isJsonMime) {
    try {
      const text = await readFileAsText(file);
      const parsed: unknown = JSON.parse(text);
      if (
        typeof parsed !== 'object' ||
        parsed === null ||
        typeof (parsed as Record<string, unknown>).v !== 'string' ||
        !Array.isArray((parsed as Record<string, unknown>).layers) ||
        typeof (parsed as Record<string, unknown>).fr !== 'number'
      ) {
        return {
          ok: false,
          error:
            'Invalid Lottie JSON: missing required animation metadata ("v", "layers", and "fr").',
        };
      }
      const dataUrl = await readFileAsDataUrl(file);
      return {
        ok: true,
        data: {
          kind: 'lottie',
          src: dataUrl,
          name: file.name,
        },
      };
    } catch {
      return {
        ok: false,
        error: 'Could not parse Lottie file. Please upload a valid JSON animation.',
      };
    }
  }

  const isGif = lower.endsWith('.gif') || file.type === 'image/gif';
  const isImage =
    lower.endsWith('.png') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg') ||
    file.type === 'image/png' ||
    file.type === 'image/jpeg';

  if (!isGif && !isImage) {
    return {
      ok: false,
      error: 'Unsupported format. Please upload PNG, JPG, JPEG, GIF, or Lottie (.json).',
    };
  }

  try {
    const src = await readFileAsDataUrl(file);
    return {
      ok: true,
      data: {
        kind: isGif ? 'gif' : 'image',
        src,
        name: file.name,
      },
    };
  } catch {
    return {
      ok: false,
      error: 'Failed to read media file.',
    };
  }
}

export function decodeLottieFromSrc(src: string): Record<string, unknown> | null {
  try {
    if (src.startsWith('data:')) {
      const commaIdx = src.indexOf(',');
      if (commaIdx === -1) return null;
      const meta = src.slice(0, commaIdx);
      const payload = src.slice(commaIdx + 1);
      const jsonString = meta.includes(';base64')
        ? decodeURIComponent(escape(atob(payload)))
        : decodeURIComponent(payload);
      const parsed: unknown = JSON.parse(jsonString);
      return typeof parsed === 'object' && parsed !== null
        ? (parsed as Record<string, unknown>)
        : null;
    }
    const parsed: unknown = JSON.parse(src);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export async function validateAndReadCrossIcon(
  file: File,
): Promise<FileValidationResult<string> | FileValidationError> {
  if (file.size > MAX_ICON_BYTES) {
    return {
      ok: false,
      error: 'Custom icon must be 2 MB or smaller.',
    };
  }
  const lower = file.name.toLowerCase();
  const isValid =
    lower.endsWith('.svg') ||
    lower.endsWith('.png') ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/png';

  if (!isValid) {
    return {
      ok: false,
      error: 'Custom cross icon must be an SVG or PNG file.',
    };
  }

  try {
    const dataUrl = await readFileAsDataUrl(file);
    return { ok: true, data: dataUrl };
  } catch {
    return { ok: false, error: 'Failed to read icon file.' };
  }
}

export function isValidHttpUrl(value: string): boolean {
  if (!value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
