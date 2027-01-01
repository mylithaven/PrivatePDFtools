import { buildSuffixedFilename, dedupeOutputFilenames } from '../../lib/batchNames';
import {
  clampFilenameBase,
  INVALID_FILENAME_CHARS_RE,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../lib/fileNames';

export type ImageQuickActionId =
  | 'compress-target'
  | 'convert'
  | 'resize'
  | 'strip-location'
  | 'combine-pdf';

export type PdfQuickActionId =
  | 'pdf-merge'
  | 'pdf-compress'
  | 'pdf-split'
  | 'pdf-to-images';

export type GeneralQuickActionId = 'create-zip';

export type QuickActionId =
  | ImageQuickActionId
  | PdfQuickActionId
  | GeneralQuickActionId;

export interface QuickActionOutputItemMeta {
  stem: string;
  ext: string;
  sourceName: string;
  pageNumber?: number;
  totalPages?: number;
}

const DEFAULT_ACTION_SUFFIXES: Record<QuickActionId, string> = {
  'compress-target': '-compressed',
  convert: '',
  resize: '-resized',
  'strip-location': '-clean',
  'combine-pdf': '-combined',
  'pdf-merge': '-merged',
  'pdf-compress': '-compressed',
  'pdf-split': '-page',
  'pdf-to-images': '-page',
  'create-zip': '',
};

export function getDefaultSuffixForAction(actionId: QuickActionId): string {
  return DEFAULT_ACTION_SUFFIXES[actionId];
}

/**
 * Normalizes a user-supplied filename suffix (sanitizing illegal path chars,
 * ensuring a leading separator when non-empty, and clamping to 60 characters).
 */
export function normalizeSuffix(rawSuffix: string): string {
  const cleaned = rawSuffix
    .replace(INVALID_FILENAME_CHARS_RE, '')
    .trim()
    .replace(/^\.+|\.+$/g, '');

  if (!cleaned) {
    return '';
  }

  const withSeparator = cleaned.startsWith('-') || cleaned.startsWith('_') ? cleaned : `-${cleaned}`;
  return clampFilenameBase(withSeparator, MAX_OUTPUT_FILENAME_BASE_LENGTH);
}

export function buildSingleOutputFilename(
  firstSourceName: string | undefined,
  fallbackBase: string,
  rawSuffix: string,
  ext: string
): string {
  const cleanExt = ext.replace(/^\./, '') || 'pdf';
  const suffix = normalizeSuffix(rawSuffix);
  return buildSuffixedFilename(
    firstSourceName ?? fallbackBase,
    suffix,
    `.${cleanExt}`,
    fallbackBase
  );
}

export function buildItemDisplayFilename(
  item: QuickActionOutputItemMeta,
  rawSuffix: string
): string {
  const suffix = normalizeSuffix(rawSuffix);
  const cleanExt = item.ext.replace(/^\./, '') || 'bin';

  if (typeof item.pageNumber === 'number') {
    const padWidth = Math.max(2, String(item.totalPages ?? item.pageNumber).length);
    const padded = String(item.pageNumber).padStart(padWidth, '0');
    const fullSuffix = `${suffix}-${padded}`;
    const maxStemLength = Math.max(
      0,
      MAX_OUTPUT_FILENAME_BASE_LENGTH - Array.from(fullSuffix).length
    );
    const safeStem =
      clampFilenameBase(item.stem, maxStemLength) || clampFilenameBase('file', maxStemLength);
    return `${safeStem}${fullSuffix}.${cleanExt}`;
  }

  const maxStemLength = Math.max(0, MAX_OUTPUT_FILENAME_BASE_LENGTH - Array.from(suffix).length);
  const safeStem =
    clampFilenameBase(item.stem, maxStemLength) || clampFilenameBase('file', maxStemLength);
  return `${safeStem}${suffix}.${cleanExt}`;
}

/**
 * Computes duplicate-free display filenames for every produced output item
 * using the current user filename suffix.
 */
export function resolveQuickActionOutputNames(
  items: readonly QuickActionOutputItemMeta[],
  rawSuffix: string
): string[] {
  return dedupeOutputFilenames(
    items.map((item) => item.sourceName),
    (_sourceName, idx) => buildItemDisplayFilename(items[idx], rawSuffix)
  );
}

export function buildQuickActionZipName(actionId: QuickActionId, rawSuffix: string): string {
  const suffix = normalizeSuffix(rawSuffix);
  const groupPrefix =
    actionId === 'pdf-to-images'
      ? 'quick-pdf-images'
      : actionId === 'create-zip'
        ? 'quick-bundle'
        : actionId.startsWith('pdf-')
          ? 'quick-pdfs'
          : 'quick-images';
  const effectiveSuffix = suffix || (actionId === 'convert' ? '-converted' : '');
  return buildSuffixedFilename(groupPrefix, effectiveSuffix, '.zip', groupPrefix);
}

export function mimeForOutputExtension(ext: string): string {
  switch (ext.toLowerCase().replace(/^\./, '')) {
    case 'pdf':
      return 'application/pdf';
    case 'zip':
      return 'application/zip';
    case 'png':
      return 'image/png';
    case 'webp':
      return 'image/webp';
    case 'jpg':
    case 'jpeg':
      return 'image/jpeg';
    default:
      return 'application/octet-stream';
  }
}

export function buildFilesFromQuickActionResults(
  items: ReadonlyArray<QuickActionOutputItemMeta & { blob: Blob }>,
  rawSuffix: string
): File[] {
  if (items.length === 0) return [];
  const names = resolveQuickActionOutputNames(items, rawSuffix);
  const now = Date.now();
  return items.map((item, idx) => {
    const filename = names[idx];
    const type = item.blob.type || mimeForOutputExtension(item.ext);
    return new File([item.blob], filename, { type, lastModified: now });
  });
}
