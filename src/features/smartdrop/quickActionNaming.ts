import { getBaseName } from '../../lib/fileNames';

export type ImageQuickActionId =
  | 'compress-target'
  | 'convert'
  | 'resize'
  | 'strip-location'
  | 'combine-pdf';

export type PdfQuickActionId = 'pdf-merge' | 'pdf-compress' | 'pdf-split';

export type QuickActionId = ImageQuickActionId | PdfQuickActionId;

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
};

export function getDefaultSuffixForAction(actionId: QuickActionId): string {
  return DEFAULT_ACTION_SUFFIXES[actionId];
}

/**
 * Normalizes a user-supplied filename suffix (sanitizing illegal path chars
 * and ensuring a leading separator when non-empty).
 */
export function normalizeSuffix(rawSuffix: string): string {
  const cleaned = rawSuffix
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '')
    .trim()
    .replace(/^\.+|\.+$/g, '');

  if (!cleaned) {
    return '';
  }

  if (cleaned.startsWith('-') || cleaned.startsWith('_')) {
    return cleaned;
  }

  return `-${cleaned}`;
}

function splitNameParts(filename: string): { stem: string; extWithDot: string } {
  const dotIndex = filename.lastIndexOf('.');
  if (dotIndex > 0) {
    return {
      stem: filename.slice(0, dotIndex),
      extWithDot: filename.slice(dotIndex),
    };
  }
  return {
    stem: filename || 'file',
    extWithDot: '',
  };
}

/**
 * Guarantees every filename in the list is unique (case-insensitive)
 * by appending `-2`, `-3`, ... before the extension when needed.
 */
export function dedupeOutputNames(candidates: readonly string[]): string[] {
  const used = new Set<string>();

  return candidates.map((rawCandidate) => {
    const cleanCandidate = rawCandidate.trim() || 'file';
    const key = cleanCandidate.toLowerCase();

    if (!used.has(key)) {
      used.add(key);
      return cleanCandidate;
    }

    const { stem, extWithDot } = splitNameParts(cleanCandidate);
    let counter = 2;
    let next = `${stem}-${counter}${extWithDot}`;
    while (used.has(next.toLowerCase())) {
      counter += 1;
      next = `${stem}-${counter}${extWithDot}`;
    }
    used.add(next.toLowerCase());
    return next;
  });
}

export function buildSingleOutputFilename(
  firstSourceName: string | undefined,
  fallbackBase: string,
  rawSuffix: string,
  ext: string
): string {
  const cleanExt = ext.replace(/^\./, '') || 'pdf';
  const base = firstSourceName
    ? getBaseName(firstSourceName, { fallback: fallbackBase, sanitize: true })
    : fallbackBase;
  const suffix = normalizeSuffix(rawSuffix);
  return `${base}${suffix}.${cleanExt}`;
}

export function buildItemDisplayFilename(
  item: QuickActionOutputItemMeta,
  rawSuffix: string
): string {
  const suffix = normalizeSuffix(rawSuffix);
  const cleanExt = item.ext.replace(/^\./, '') || 'bin';
  const safeStem = item.stem.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').trim() || 'file';

  if (typeof item.pageNumber === 'number') {
    const padWidth = Math.max(2, String(item.totalPages ?? item.pageNumber).length);
    const padded = String(item.pageNumber).padStart(padWidth, '0');
    return `${safeStem}${suffix}-${padded}.${cleanExt}`;
  }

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
  const rawNames = items.map((item) => buildItemDisplayFilename(item, rawSuffix));
  return dedupeOutputNames(rawNames);
}

export function buildQuickActionZipName(actionId: QuickActionId, rawSuffix: string): string {
  const suffix = normalizeSuffix(rawSuffix);
  const groupPrefix = actionId.startsWith('pdf-') ? 'quick-pdfs' : 'quick-images';
  if (suffix) {
    return `${groupPrefix}${suffix}.zip`;
  }
  const fallbackTag = actionId === 'convert' ? '-converted' : '';
  return `${groupPrefix}${fallbackTag}.zip`;
}

export function mimeForOutputExtension(ext: string): string {
  switch (ext.toLowerCase().replace(/^\./, '')) {
    case 'pdf':
      return 'application/pdf';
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
