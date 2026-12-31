import { dedupeOutputFilenames } from '../../../lib/batchNames';
import {
  clampFilenameBase,
  INVALID_FILENAME_CHARS_RE,
  MAX_OUTPUT_FILENAME_BASE_LENGTH,
} from '../../../lib/fileNames';
import {
  computeEan13CheckDigit,
  validateBarcodeInput,
  type BarcodeFormat,
} from '../barcode/barcodeLogic';

export const MAX_BULK_LINES = 200;

export interface ParsedBulkLine {
  lineNumber: number;
  value: string;
}

export interface ParsedBulkResult {
  lines: ParsedBulkLine[];
  totalNonEmpty: number;
  exceedsLimit: boolean;
}

export type BulkBarcodeErrorCode =
  | 'asciiOnly'
  | 'digitsOnly'
  | 'ean12Digits'
  | 'eanWrongLength'
  | 'eanInvalidCheck';

export interface BulkBarcodeLineValidation {
  lineNumber: number;
  value: string;
  valid: boolean;
  normalizedValue: string;
  errorCode: BulkBarcodeErrorCode | null;
  error: string | null;
  expectedCheckDigit: number | null;
  actualCheckDigit: number | null;
  digitCount: number | null;
  suggestedValue: string | null;
}

export interface BulkBarcodeValidationSummary {
  items: BulkBarcodeLineValidation[];
  validItems: BulkBarcodeLineValidation[];
  invalidItems: BulkBarcodeLineValidation[];
  totalNonEmpty: number;
  exceedsLimit: boolean;
}

export function parseBulkLines(raw: string, maxLines = MAX_BULK_LINES): ParsedBulkResult {
  const split = raw.split(/\r?\n/);
  const nonEmpty: ParsedBulkLine[] = [];
  for (let i = 0; i < split.length; i += 1) {
    const trimmed = split[i].trim();
    if (!trimmed) continue;
    nonEmpty.push({ lineNumber: i + 1, value: trimmed });
  }
  return {
    lines: nonEmpty.slice(0, maxLines),
    totalNonEmpty: nonEmpty.length,
    exceedsLimit: nonEmpty.length > maxLines,
  };
}

export function sanitizeBulkFilenameSlug(rawValue: string, fallback = 'item'): string {
  const withoutProtocol = rawValue
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '');
  const asciiSafe = withoutProtocol
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(INVALID_FILENAME_CHARS_RE, '-')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '');
  const clamped = clampFilenameBase(asciiSafe, MAX_OUTPUT_FILENAME_BASE_LENGTH).replace(/[-_]+$/g, '');
  return clamped || fallback;
}

export function buildBulkPngFilenames(
  lines: readonly ParsedBulkLine[],
  prefix: string
): string[] {
  const safePrefix = sanitizeBulkFilenameSlug(prefix, 'code').toLowerCase();
  return dedupeOutputFilenames(
    lines.map((line) => line.value),
    (value, idx) => {
      const lineNum = lines[idx]?.lineNumber ?? idx + 1;
      const slug = sanitizeBulkFilenameSlug(value, `line-${lineNum}`);
      return `${safePrefix}-${slug}.png`;
    }
  );
}

export function validateBulkBarcodeLines(
  raw: string,
  format: BarcodeFormat,
  maxLines = MAX_BULK_LINES
): BulkBarcodeValidationSummary {
  const parsed = parseBulkLines(raw, maxLines);
  const items: BulkBarcodeLineValidation[] = parsed.lines.map((line) => {
    const res = validateBarcodeInput(format, line.value);
    if (res.valid) {
      return {
        lineNumber: line.lineNumber,
        value: line.value,
        valid: true,
        normalizedValue: res.normalizedValue,
        errorCode: null,
        error: null,
        expectedCheckDigit: null,
        actualCheckDigit: null,
        digitCount: null,
        suggestedValue: null,
      };
    }

    if (format === 'CODE128') {
      return {
        lineNumber: line.lineNumber,
        value: line.value,
        valid: false,
        normalizedValue: '',
        errorCode: 'asciiOnly',
        error: res.error,
        expectedCheckDigit: null,
        actualCheckDigit: null,
        digitCount: null,
        suggestedValue: null,
      };
    }

    const compact = line.value.replace(/\s+/g, '');
    if (!/^\d+$/.test(compact)) {
      return {
        lineNumber: line.lineNumber,
        value: line.value,
        valid: false,
        normalizedValue: '',
        errorCode: 'digitsOnly',
        error: res.error,
        expectedCheckDigit: null,
        actualCheckDigit: null,
        digitCount: compact.length,
        suggestedValue: null,
      };
    }

    if (compact.length === 12) {
      return {
        lineNumber: line.lineNumber,
        value: line.value,
        valid: false,
        normalizedValue: '',
        errorCode: 'ean12Digits',
        error: res.error,
        expectedCheckDigit: computeEan13CheckDigit(compact),
        actualCheckDigit: null,
        digitCount: 12,
        suggestedValue: res.suggestedValue,
      };
    }

    if (compact.length !== 13) {
      return {
        lineNumber: line.lineNumber,
        value: line.value,
        valid: false,
        normalizedValue: '',
        errorCode: 'eanWrongLength',
        error: res.error,
        expectedCheckDigit: null,
        actualCheckDigit: null,
        digitCount: compact.length,
        suggestedValue: null,
      };
    }

    return {
      lineNumber: line.lineNumber,
      value: line.value,
      valid: false,
      normalizedValue: '',
      errorCode: 'eanInvalidCheck',
      error: res.error,
      expectedCheckDigit: computeEan13CheckDigit(compact.slice(0, 12)),
      actualCheckDigit: Number(compact[12]),
      digitCount: 13,
      suggestedValue: res.suggestedValue,
    };
  });

  return {
    items,
    validItems: items.filter((item) => item.valid),
    invalidItems: items.filter((item) => !item.valid),
    totalNonEmpty: parsed.totalNonEmpty,
    exceedsLimit: parsed.exceedsLimit,
  };
}

export function replaceBulkLineValue(
  raw: string,
  targetLineNumber: number,
  replacement: string
): string {
  const lines = raw.split(/\r?\n/);
  const idx = targetLineNumber - 1;
  if (idx < 0 || idx >= lines.length) return raw;
  lines[idx] = replacement;
  return lines.join('\n');
}
