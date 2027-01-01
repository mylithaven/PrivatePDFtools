import type { FileLikeInput } from '../../lib/fileKinds';
import { parseCsv, stripBom } from '../../lib/csvJson';
import type { ImageDimensions } from '../../lib/imageDimensions';
import { analyzeEmailHeaders } from '../private/emailHeader/emailHeaderParser';
import { parseJsonError } from '../utilities/jsonFormatter/jsonFormatterUtils';

export type OcrHintLanguage = 'en' | 'hi' | 'mr';
export type OcrLanguagePaths = Record<OcrHintLanguage, string>;

export const PDF_OCR_LANGUAGE_PATHS: OcrLanguagePaths = {
  en: '/pdf/ocr',
  hi: '/pdf/hindi-ocr',
  mr: '/pdf/marathi-ocr',
};

export const IMAGE_OCR_LANGUAGE_PATHS: OcrLanguagePaths = {
  en: '/image/ocr',
  hi: '/image/hindi-ocr',
  mr: '/image/marathi-ocr',
};

/** Maximum byte size for small structured-text inspection (.json, .csv, .eml). */
export const SMALL_STRUCTURED_TEXT_MAX_BYTES = 2 * 1024 * 1024;
/** Maximum header slice read from .eml files before the first blank line. */
const MAX_EML_HEADER_BYTES = 256 * 1024;

export interface JsonValidationInfo {
  valid: boolean;
  line: number | null;
  column: number | null;
}

export interface CsvSummaryInfo {
  rowCount: number;
  columnCount: number;
}

export interface EmlAuthInfo {
  spf: string | null;
  dkim: string | null;
  dmarc: string | null;
  summary: string;
}

function getFileName<T extends FileLikeInput>(file: T): string {
  return 'name' in file && typeof file.name === 'string' ? file.name : '';
}

/**
 * Inspects local filenames solely in memory to spot OCR language cues
 * (`hindi`, `marathi`, `हिन्दी`, `हिंदी`, `मराठी`, `english`).
 * Never exposes filenames in UI copy (PRIV-7).
 */
export function detectOcrLanguageFromFilenames<T extends FileLikeInput>(
  files: ReadonlyArray<T>
): OcrHintLanguage | null {
  let seenEnglish = false;

  for (const file of files) {
    const raw = getFileName(file);
    if (!raw) continue;
    const dot = raw.lastIndexOf('.');
    const base = dot > 0 ? raw.slice(0, dot) : raw;

    if (/(?:^|[^a-z])marathi(?:[^a-z]|$)/i.test(base) || /मराठी/.test(base)) {
      return 'mr';
    }
    if (/(?:^|[^a-z])hindi(?:[^a-z]|$)/i.test(base) || /हिन्दी|हिंदी/.test(base)) {
      return 'hi';
    }
    if (/(?:^|[^a-z])english(?:[^a-z]|$)/i.test(base)) {
      seenEnglish = true;
    }
  }

  return seenEnglish ? 'en' : null;
}

const IMAGE_OCR_FILENAME_RE =
  /(?:^|[^a-z])(?:ocr|scan|scanned|screenshot|screen[\s_-]?shot|receipt|invoice|bill|marksheet|certificate|document|notice|letter|form|page|notes|hindi|marathi|english)(?:[^a-z]|$)|हिन्दी|हिंदी|मराठी/i;

/**
 * Avoids suggesting OCR on small icons or generic camera photos while reliably
 * catching scans, screenshots, documents, and language-named images.
 */
export function isImageOcrCandidate<T extends FileLikeInput>(
  file: T,
  dims: ImageDimensions | null
): boolean {
  const name = getFileName(file);
  if (name && IMAGE_OCR_FILENAME_RE.test(name)) {
    return true;
  }
  if (dims && dims.width > 0 && dims.height / dims.width >= 2.2) {
    return true;
  }
  return false;
}

async function readBlobUtf8Slice(file: FileLikeInput, maxBytes?: number): Promise<string> {
  const blob = file as Blob;
  const target =
    typeof maxBytes === 'number' && blob.size > maxBytes ? blob.slice(0, maxBytes) : blob;
  if (typeof target.text === 'function') {
    return target.text();
  }
  const buffer = await target.arrayBuffer();
  return new TextDecoder('utf-8', { fatal: false }).decode(buffer);
}

export async function inspectSmallJsonFile(
  file: FileLikeInput
): Promise<JsonValidationInfo> {
  const raw = stripBom(await readBlobUtf8Slice(file, SMALL_STRUCTURED_TEXT_MAX_BYTES));
  if (!raw.trim()) {
    return { valid: false, line: 1, column: 1 };
  }
  try {
    JSON.parse(raw);
    return { valid: true, line: null, column: null };
  } catch (err) {
    const info = parseJsonError(raw, err);
    return {
      valid: false,
      line: info.line,
      column: info.column,
    };
  }
}

export async function inspectSmallCsvFile(
  file: FileLikeInput
): Promise<CsvSummaryInfo | null> {
  const raw = stripBom(await readBlobUtf8Slice(file, SMALL_STRUCTURED_TEXT_MAX_BYTES));
  if (!raw.trim()) return null;
  const { rows } = parseCsv(raw, 'auto');
  if (rows.length === 0) return null;
  let columnCount = 0;
  for (const row of rows) {
    if (row.length > columnCount) columnCount = row.length;
  }
  return {
    rowCount: rows.length,
    columnCount,
  };
}

function pickAuthStatus(entries: ReadonlyArray<{ result: string }>): string | null {
  if (entries.length === 0) return null;
  const prioritized =
    entries.find((e) => e.result === 'fail' || e.result === 'softfail') ?? entries[0];
  const clean = prioritized.result.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 16);
  return clean || null;
}

export async function inspectSmallEmlAuth(
  file: FileLikeInput
): Promise<EmlAuthInfo | null> {
  const raw = await readBlobUtf8Slice(file, MAX_EML_HEADER_BYTES);
  if (!raw.trim()) return null;
  const analysis = analyzeEmailHeaders(raw);
  if (analysis.headers.length === 0) return null;

  const spf = pickAuthStatus(analysis.spfSummary);
  const dkim = pickAuthStatus(analysis.dkimSummary);
  const dmarc = pickAuthStatus(analysis.dmarcSummary);

  const parts: string[] = [];
  if (spf) parts.push(`SPF ${spf}`);
  if (dkim) parts.push(`DKIM ${dkim}`);
  if (dmarc) parts.push(`DMARC ${dmarc}`);
  if (parts.length === 0) return null;

  return {
    spf,
    dkim,
    dmarc,
    summary: parts.join(' · '),
  };
}
