import { formatFileSize } from './format';

export const FILE_SIZE_WARNING_BYTES = 50 * 1024 * 1024; // 50 MB
export const TOTAL_SIZE_WARNING_BYTES = 200 * 1024 * 1024; // 200 MB
export const MEGAPIXEL_WARNING_THRESHOLD = 50; // 50 MP

export interface FileSizeWarning {
  oversizedFiles: File[];
  totalBytes: number;
  exceedsTotal: boolean;
  message: string;
}

export function checkFileSizeLimits(files: File[]): FileSizeWarning | null {
  if (files.length === 0) return null;

  const oversizedFiles = files.filter((f) => f.size > FILE_SIZE_WARNING_BYTES);
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  const exceedsTotal = totalBytes > TOTAL_SIZE_WARNING_BYTES;

  if (oversizedFiles.length === 0 && !exceedsTotal) {
    return null;
  }

  const parts: string[] = [];
  if (oversizedFiles.length === 1) {
    parts.push(
      `"${oversizedFiles[0].name}" is ${formatFileSize(oversizedFiles[0].size)} (over 50 MB).`
    );
  } else if (oversizedFiles.length > 1) {
    parts.push(`${oversizedFiles.length} files are over 50 MB each.`);
  }

  if (exceedsTotal) {
    parts.push(`Total size is ${formatFileSize(totalBytes)} (over 200 MB).`);
  }

  parts.push('Large files may be slow or run out of browser memory.');

  return {
    oversizedFiles,
    totalBytes,
    exceedsTotal,
    message: parts.join(' '),
  };
}

export interface MegapixelWarning {
  megapixels: number;
  message: string;
}

export function checkMegapixelLimit(
  width: number,
  height: number,
  label?: string
): MegapixelWarning | null {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }

  const megapixels = (width * height) / 1_000_000;
  if (megapixels <= MEGAPIXEL_WARNING_THRESHOLD) {
    return null;
  }

  const formatted = megapixels.toFixed(1);
  const prefix = label ? `"${label}" is ` : 'This image is ';
  return {
    megapixels,
    message: `${prefix}${formatted} MP (${width}×${height}). Images over ${MEGAPIXEL_WARNING_THRESHOLD} MP may be slow or use a lot of memory.`,
  };
}
