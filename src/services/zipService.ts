import type JSZipInstance from 'jszip';
import { normalizeError } from '../lib/errors.ts';

type JSZipCtor = new () => JSZipInstance;

let jsZipPromise: Promise<JSZipCtor> | null = null;

export function loadJSZip(): Promise<JSZipCtor> {
  if (!jsZipPromise) {
    jsZipPromise = import('jszip').then((mod) => {
      const wrapped = mod as unknown as { default?: JSZipCtor };
      return wrapped.default ?? (mod as unknown as JSZipCtor);
    });
  }
  return jsZipPromise;
}

export interface ZipEntry {
  name: string;
  blob: Blob;
}

export async function createZipBlob(
  entries: ZipEntry[],
  onProgress?: (progress: number, message: string) => void
): Promise<Blob> {
  try {
    const JSZip = await loadJSZip();
    const zip = new JSZip();

    for (const entry of entries) {
      zip.file(entry.name, entry.blob);
    }

    onProgress?.(90, 'Creating ZIP archive…');
    return await zip.generateAsync(
      { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
      (metadata: { percent: number }) => {
        const pct = 90 + Math.round((metadata.percent / 100) * 10);
        onProgress?.(Math.min(99, pct), 'Creating ZIP archive…');
      }
    );
  } catch (err) {
    throw normalizeError(err);
  }
}
